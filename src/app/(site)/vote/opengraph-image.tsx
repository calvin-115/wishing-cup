import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { ImageResponse } from "next/og";
import { connection } from "next/server";
import type { Database } from "@/lib/supabase/database.types";
import { supabaseEnv } from "@/lib/supabase/env";

export const alt = "Vote for this month's wish at Wishing Cup";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The image generator can't read the site's woff2 web fonts, so it loads the TTF.
const playfair = readFile(join(process.cwd(), "src/assets/fonts/PlayfairDisplaySC-Regular.ttf"));

export default async function Image() {
  // Built per request so a shared link always shows the current finalists.
  await connection();
  const { url, key } = supabaseEnv();
  // No cookies here: share previews only ever need public poll data.
  const supabase = createClient<Database>(url, key, { auth: { persistSession: false } });

  const { data: poll, error } = await supabase
    .from("polls")
    .select("id, title")
    .neq("status", "draft")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) throw error;

  const finalists = poll
    ? await supabase.from("finalists").select("name").eq("poll_id", poll.id).order("position").order("created_at").limit(3)
    : null;
  if (finalists?.error) throw finalists.error;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 72px",
          background: "#f1e9de",
          color: "#1e1e1e",
          fontFamily: "Playfair",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, color: "#b48841", letterSpacing: 4 }}>Wishing Cup</div>
          <div style={{ fontSize: 64, lineHeight: 1.05, marginTop: 12 }}>Vote for This Month&apos;s Wish</div>
          {poll && <div style={{ fontSize: 30, color: "#626262", marginTop: 10 }}>{poll.title}</div>}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8, borderTop: "2px solid #daa54e", paddingTop: 24 }}>
          {finalists?.data && finalists.data.length > 0 ? (
            finalists.data.map((finalist, index) => (
              <div key={finalist.name} style={{ display: "flex", alignItems: "baseline", gap: 24 }}>
                <div style={{ fontSize: 34, color: "#daa54e", width: 56 }}>
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div style={{ fontSize: 30 }}>{finalist.name}</div>
              </div>
            ))
          ) : (
            <div style={{ fontSize: 30 }}>Every month our community picks the wish we grant.</div>
          )}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#b48841" }}>
          <div>45 Court St, Boston</div>
          <div>wishingcup.com/vote</div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Playfair", data: await playfair, style: "normal", weight: 400 }] },
  );
}
