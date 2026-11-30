export function WishlistForm() {
  return (
    // Submission is not wired up yet: the live site posts to GoHighLevel.
    <form className="space-y-3">
      <input
        name="first_name"
        placeholder="First Name"
        className="w-full bg-white p-3 text-ink"
      />
      <input
        name="email"
        type="email"
        required
        placeholder="Email*"
        className="w-full bg-white p-3 text-ink"
      />
      <button
        type="submit"
        disabled
        className="w-full bg-ink p-3 text-sm font-semibold tracking-widest text-white uppercase disabled:opacity-60"
      >
        Join Wish List
      </button>
    </form>
  );
}
