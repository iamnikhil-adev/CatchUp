import Link from "next/link";
import { ArrowLeft, Shield, Timer } from "lucide-react";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import SplitText from "@/components/reactbits/SplitText";
import { SiteFooter } from "@/components/chrome/site-footer";
import { Logo } from "@/components/chrome/logo";
import { MetricCard } from "@/components/metric-card";
import { formatDateTime } from "@/lib/format";
import { getDashboardData } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const data = await getDashboardData();

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-5 pb-32 pt-8 lg:px-6 lg:pt-10">
      <div className="mb-8"><Logo /></div>
      <section className="rounded-[32px] border border-line bg-surface/70 p-6 shadow-soft backdrop-blur">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-ink/70">
              <ArrowLeft className="size-4" />
              Back to chat prototype
            </Link>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-ink/50">
              Product Dashboard
            </p>
            <SplitText text="Usage, trust, and speed at a glance" tag="h1" splitType="words" effect="rise" trigger="load" textAlign="left" className="mt-3 font-display text-4xl sm:text-6xl" />
            <p className="mt-4 text-lg leading-8 text-ink/70">
              Seeded demo metrics show how a privacy-first summary product can track adoption and
              trust without broadening scope to private 1-to-1 chats.
            </p>
          </div>
          <div className="rounded-2xl bg-bg2 px-4 py-3 text-sm text-ink/75">
            Storage mode: {data.storageMode === "database" ? "PostgreSQL + Prisma" : "seeded demo fallback"}
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {data.metrics.map((metric, i) => (
          <AnimatedContent key={metric.label} distance={40} delay={i * 0.08}><MetricCard metric={metric} /></AnimatedContent>
        ))}
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[28px] border border-line bg-surface/80 p-5 shadow-soft backdrop-blur">
          <div className="flex items-center gap-2 text-ink">
            <Timer className="size-4" />
            <h2 className="text-lg font-semibold">Recent summary runs</h2>
          </div>
          <div className="mt-4 space-y-4">
            {data.summariesThisWeek.map((summary) => (
              <div key={summary.id} className="rounded-2xl border border-line bg-bg2/40 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="font-medium text-ink">{summary.coverageLabel}</div>
                    <div className="text-sm text-ink/60">{summary.chatId}</div>
                  </div>
                  <div className="text-right text-xs text-ink/50">
                    <div>{summary.latencyMs} ms</div>
                    <div>{formatDateTime(summary.requestedAt)}</div>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-6 text-ink/70">{summary.summaryText}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] border border-line bg-surface/80 p-5 shadow-soft backdrop-blur">
          <div className="flex items-center gap-2 text-ink">
            <Shield className="size-4" />
            <h2 className="text-lg font-semibold">Privacy complaints</h2>
          </div>
          <div className="mt-4 space-y-4">
            {data.privacyComplaints.length > 0 ? (
              data.privacyComplaints.map((item) => (
                <div key={item.id} className="rounded-2xl border border-odd/20 bg-odd/10 p-4">
                  <div className="text-sm font-semibold text-odd">Privacy complaint recorded</div>
                  <p className="mt-2 text-sm leading-6 text-odd">
                    {item.note ?? "The user indicated the summary felt too invasive."}
                  </p>
                  <div className="mt-2 text-xs text-odd/80">{formatDateTime(item.createdAt)}</div>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-line bg-bg2/40 p-4 text-sm text-ink/70">
                No privacy complaints have been logged yet in the current prototype data.
              </div>
            )}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
