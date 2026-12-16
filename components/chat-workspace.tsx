import Link from "next/link";
import { ArrowRight, Ban, ShieldCheck, Sparkles } from "lucide-react";
import { Hero } from "@/components/chrome/hero";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import SplitText from "@/components/reactbits/SplitText";
import { GroupSidebar } from "@/components/group-sidebar";
import { MessageThread } from "@/components/message-thread";
import { PrivacyBanner } from "@/components/privacy-banner";
import { SummaryPanel } from "@/components/summary-panel";
import type { HomePageData } from "@/lib/types";

export function ChatWorkspace({ data }: { data: HomePageData }) {
  if (!data.selectedChat) {
    return (
      <main className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 py-12">
        <div className="rounded-[32px] border border-line bg-surface/80 p-10 text-center shadow-soft backdrop-blur">
          <h1 className="font-display text-4xl font-bold text-ink">
            CatchUp: AI Group Chat Summarizer
          </h1>
          <p className="mt-4 text-ink/70">
            No eligible high-activity groups or communities are available in the current dataset.
          </p>
        </div>
      </main>
    );
  }

  const card = "rounded-[28px] border border-line bg-surface/80 p-5 shadow-soft backdrop-blur";
  return (
    <main>
      <Hero excluded={data.excludedDirectChats} />

      <div id="workspace" className="mx-auto max-w-7xl scroll-mt-4 px-5 pb-32 pt-24 lg:px-6">
        <SplitText text="Pick a chat. Choose a slice. Catch up." tag="h2" splitType="words" effect="rise" trigger="view" textAlign="left"
          className="max-w-3xl font-display text-4xl sm:text-6xl" />

        <AnimatedContent distance={40} blur={4} className="mt-10">
          <PrivacyBanner storageMode={data.storageMode} />
        </AnimatedContent>

        <section className="mt-6 grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)_420px]">
          <AnimatedContent distance={50} delay={0.05} className="space-y-6">
            <GroupSidebar chats={data.chats} selectedChatId={data.selectedChat.id} />

            <SpotlightCard className={card} spotlightColor="rgb(255 91 54)" intensity={0.25}>
              <div className="inline-flex items-center gap-2 rounded-full bg-odd/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-odd">
                <Ban className="size-3.5" /> v1 exclusion
              </div>
              <p className="mt-3 text-sm leading-6 text-ink/70">
                Direct messages are intentionally excluded so the feature stays focused on crowded, high-activity group contexts where summarization creates the most value and the least privacy friction.
              </p>
              <Link href="/dashboard" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ink">
                See how usage and privacy signals are tracked <ArrowRight className="size-4" />
              </Link>
            </SpotlightCard>

            <SpotlightCard className={card} intensity={0.25}>
              <div className="inline-flex items-center gap-2 rounded-full bg-ink/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]">
                <Sparkles className="size-3.5" /> Product logic
              </div>
              <div className="mt-4 space-y-3 text-sm leading-6 text-ink/70">
                <p><span className="font-semibold text-ink">Scope:</span> high-activity groups and communities only</p>
                <p><span className="font-semibold text-ink">Trigger:</span> user-initiated summaries, never background analysis</p>
                <p><span className="font-semibold text-ink">Output:</span> key updates, decisions, action items, and important contributors</p>
              </div>
            </SpotlightCard>

            <SpotlightCard className={card} intensity={0.25}>
              <div className="inline-flex items-center gap-2 rounded-full bg-p2/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-p2">
                <ShieldCheck className="size-3.5" /> Trust principle
              </div>
              <p className="mt-3 text-sm leading-6 text-ink/70">
                Summaries are framed as explicit user actions, not silent system behavior. That keeps trust central to the experience.
              </p>
            </SpotlightCard>
          </AnimatedContent>

          <AnimatedContent distance={50} delay={0.15}><MessageThread chat={data.selectedChat} /></AnimatedContent>
          <AnimatedContent distance={50} delay={0.25}><SummaryPanel chat={data.selectedChat} /></AnimatedContent>
        </section>

        <footer className="mt-24 flex flex-col items-center gap-3 border-t border-line pt-10 text-center">
          <p className="font-display text-3xl">Read less. Miss nothing.</p>
          <p className="text-xs uppercase tracking-[0.3em] text-ink/50">CatchUp · portfolio prototype</p>
        </footer>
      </div>
    </main>
  );
}
