import type { DashboardMetric } from "@/lib/types";

export function MetricCard({ metric }: { metric: DashboardMetric }) {
  return (
    <div className="rounded-[28px] border border-line bg-surface/80 p-5 shadow-soft backdrop-blur">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink/50">
        {metric.label}
      </p>
      <div className="mt-4 font-display text-4xl font-bold text-ink">
        {metric.value}
      </div>
      <p className="mt-3 text-sm leading-6 text-ink/70">{metric.detail}</p>
    </div>
  );
}
