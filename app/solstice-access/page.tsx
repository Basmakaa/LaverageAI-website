import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Private page",
  robots: { index: false, follow: false, nocache: true },
};

export default async function SolsticeAccess({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <section className="shell flex min-h-[70vh] flex-col justify-center pt-32 pb-24">
      <p className="text-sm text-faint">Private page</p>
      <h1 className="mt-4 max-w-xl text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
        Enter the password to view this page.
      </h1>
      <form method="post" action="/api/solstice-access" className="mt-8 flex max-w-md flex-col gap-3">
        <label htmlFor="password" className="text-sm text-muted">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="rounded-xl border border-line-strong bg-card px-4 py-3 text-base text-fg outline-none focus:border-fg"
        />
        {error ? (
          <p role="alert" className="text-sm text-claude">
            That password didn&apos;t match. Please try again.
          </p>
        ) : null}
        <button
          type="submit"
          className="mt-2 rounded-full bg-fg px-6 py-3 text-sm font-semibold text-ink transition hover:opacity-90"
        >
          View page
        </button>
      </form>
    </section>
  );
}
