import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl items-center justify-center px-6 py-12">
      <div className="rounded-[32px] border border-line bg-surface/80 p-10 text-center shadow-soft backdrop-blur">
        <h1 className="font-display text-4xl font-bold text-ink">Page not found</h1>
        <p className="mt-4 text-ink/70">
          The prototype route you requested is not part of this demo.
        </p>
        <Link href="/" className="mt-6 inline-block rounded-full bg-p1 px-5 py-3 font-semibold text-onp1">
          Return to the main app
        </Link>
      </div>
    </main>
  );
}
