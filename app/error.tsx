"use client";

export default function Error({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl items-center justify-center px-6 py-12">
      <div className="rounded-[32px] border border-odd/20 bg-surface/80 p-10 text-center shadow-soft backdrop-blur">
        <h1 className="font-display text-4xl font-bold text-ink">
          Something interrupted the prototype
        </h1>
        <p className="mt-4 text-ink/70">{error.message || "Please try the request again."}</p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-full bg-p1 px-5 py-3 font-semibold text-onp1"
        >
          Retry
        </button>
      </div>
    </main>
  );
}
