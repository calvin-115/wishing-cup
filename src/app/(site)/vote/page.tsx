import { connection } from "next/server";
import { Suspense } from "react";
import { signOut } from "@/app/auth/actions";
import { ButtonLink } from "@/components/button-link";
import { EmailLinkForm } from "@/components/email-link-form";
import { FinalistRow } from "@/components/finalist-row";
import { PageHero } from "@/components/page-hero";
import { daysLeft, formatCloseDate, isVotingOpen, showsResults, tally } from "@/lib/polls";
import { createClient, finalistPhotoUrl } from "@/lib/supabase/server";
import { pageMetadata } from "@/lib/seo";
import { castVote } from "./actions";

export const metadata = pageMetadata({
  title: "Vote for This Month's Wish | Wishing Cup Boston",
  description:
    "Every month the Wishing Cup community picks which wish we grant. Read this month's finalists' stories and cast your vote.",
  path: "/vote",
});

export default function VotePage() {
  return (
    <>
      <PageHero
        image="/images/68fa4f9037fe434ea4b99342.jpeg"
        title="Vote for This Month's Wish"
      >
        <p className="text-lg">
          Every month our community picks which wish we grant. Read the
          finalists&apos; stories and cast your vote.
        </p>
      </PageHero>
      <Suspense fallback={<p className="px-[5%] py-20 text-center">Loading finalists…</p>}>
        <Ballot />
      </Suspense>
    </>
  );
}

async function Ballot() {
  // Supabase reads the clock to check session expiry, which Next rejects
  // during runtime prefetching; this keeps the ballot to real requests.
  await connection();
  const supabase = await createClient();

  const { data: auth, error: authError } = await supabase.auth.getClaims();
  if (authError) throw authError;
  const email = auth?.claims.email;

  const { data: poll, error: pollError } = await supabase
    .from("polls")
    .select()
    .neq("status", "draft")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (pollError) throw pollError;

  if (!poll) {
    return (
      <section className="mx-auto max-w-xl space-y-6 px-[5%] py-20 text-center">
        <h2 className="text-3xl">No vote is open right now</h2>
        <p>Check back soon, or send us a wish of your own.</p>
        <ButtonLink href="/make-a-wish">Make a Wish</ButtonLink>
      </section>
    );
  }

  const [finalists, results, myVote] = await Promise.all([
    supabase.from("finalists").select().eq("poll_id", poll.id).order("position").order("created_at"),
    supabase.rpc("poll_results", { target_poll: poll.id }),
    email
      ? supabase.from("votes").select("finalist_id").eq("poll_id", poll.id).maybeSingle()
      : null,
  ]);
  if (finalists.error) throw finalists.error;
  if (results.error) throw results.error;
  if (myVote?.error) throw myVote.error;

  const isOpen = isVotingOpen(poll);
  const votedFor = myVote?.data?.finalist_id;
  const votes = tally(results.data);
  const showResults = showsResults(poll, votedFor !== undefined);
  const canVote = isOpen && email !== undefined && votedFor === undefined;
  const remaining = daysLeft(poll);

  const chips = [
    remaining !== null && poll.closes_on
      ? `${remaining} ${remaining === 1 ? "day" : "days"} left · closes ${formatCloseDate(poll.closes_on)}`
      : null,
    `${finalists.data.length} finalists`,
    showResults ? `${votes.total} ${votes.total === 1 ? "vote" : "votes"} so far` : null,
  ].filter((chip) => chip !== null);

  return (
    <section className="px-[5%] py-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold tracking-widest text-gold uppercase">
          {isOpen ? "Voting is open" : "Voting has closed"}
        </p>
        <h2 className="mt-2 text-4xl md:text-5xl">{poll.title}</h2>
        {poll.intro && <p className="mt-4 text-lg">{poll.intro}</p>}
        <ul className="mt-6 flex flex-wrap justify-center gap-2.5">
          {chips.map((chip) => (
            <li key={chip} className="rounded-full border border-latte bg-cream/40 px-4 py-1.5 text-sm text-ink">
              {chip}
            </li>
          ))}
        </ul>

        {isOpen && votedFor === undefined && (
          <ol className="mt-8 grid gap-px border border-latte bg-latte text-left text-sm sm:grid-cols-3">
            {votingSteps.map((step, i) => (
              <li key={step.title} className="bg-white px-5 py-4">
                <span className="block font-headline text-lg text-ink">
                  {i + 1}. {step.title}
                </span>
                {step.text}
              </li>
            ))}
          </ol>
        )}

        {isOpen && !email && (
          <div className="mt-6 space-y-4 bg-cream p-6 text-left">
            <p>
              To keep it fair, it&apos;s one vote per person. Enter your email
              and we&apos;ll send you a link to sign in and vote.
            </p>
            <EmailLinkForm next="/vote" />
          </div>
        )}
        {canVote && <p className="mt-6">Signed in as {email}. Your vote is final once cast.</p>}
        {votedFor !== undefined && (
          <p className="mt-6 text-ink">
            Thanks for voting! Share the vote with a friend so their voice counts too.
          </p>
        )}
        {email && (
          <form action={signOut} className="mt-3">
            <button type="submit" className="text-sm underline">
              Not {email}? Sign out
            </button>
          </form>
        )}
      </div>

      <ol className="mx-auto mt-16 max-w-6xl divide-y divide-latte">
        {finalists.data.map((finalist, index) => {
          const result = votes.for(finalist.id);
          const badges = [
            ...(!isOpen && result.leading ? ["Winning wish"] : []),
            ...(votedFor === finalist.id ? ["Your vote"] : []),
          ];
          return (
            <li key={finalist.id} className="py-12 first:pt-0 last:pb-0">
              <FinalistRow
                number={index + 1}
                name={finalist.name}
                story={finalist.story}
                photoUrl={finalist.image_path && finalistPhotoUrl(supabase, finalist.image_path)}
                sizes="(min-width: 768px) 50vw, 100vw"
                reverse={index % 2 === 1}
                result={showResults ? result : undefined}
                badges={badges}
              >
                {canVote && (
                  <form action={castVote}>
                    <input type="hidden" name="poll_id" value={poll.id} />
                    <input type="hidden" name="finalist_id" value={finalist.id} />
                    <button
                      type="submit"
                      className="bg-gold px-8 py-3.5 text-xs font-bold tracking-widest text-white uppercase hover:bg-gold-dark"
                    >
                      Vote for this wish
                    </button>
                  </form>
                )}
              </FinalistRow>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

const votingSteps = [
  { title: "Read", text: "Real stories from people in our community." },
  { title: "Sign in", text: "We email you a link: one vote per person." },
  { title: "Vote", text: "The winning wish is granted this month." },
];
