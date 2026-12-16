import { Logo } from "@/components/chrome/logo";

export default function Loading() {
  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-8 px-6 py-10">
      <div className="flex items-center gap-3 animate-pulse"><Logo /></div>
      <div className="skeleton h-16 w-3/4 max-w-3xl" />
      <div className="skeleton h-6 w-1/2 max-w-xl" />
      <div className="mt-6 grid gap-6 xl:grid-cols-[320px_1fr_420px]">
        <div className="skeleton h-[480px]" /><div className="skeleton h-[480px]" /><div className="skeleton h-[480px]" />
      </div>
    </main>
  );
}
