export function Logo({ size = 28, word = true }: { size?: number; word?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
        <rect width="64" height="64" rx="18" className="fill-p1" />
        <path d="M40 22a13 13 0 1 0 0 20" fill="none" strokeWidth="7" strokeLinecap="round" className="stroke-onp1" />
        <circle cx="46" cy="32" r="5" className="fill-odd" />
      </svg>
      {word && <span className="font-display text-xl font-semibold tracking-tight">CatchUp</span>}
    </span>
  );
}
