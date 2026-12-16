import Link from "next/link";
import { MessageSquareText, Users, Volume2 } from "lucide-react";
import type { AppChat } from "@/lib/types";
import { cn, formatCompactNumber } from "@/lib/utils";

export function GroupSidebar({
  chats,
  selectedChatId
}: {
  chats: AppChat[];
  selectedChatId?: string;
}) {
  return (
    <aside className="rounded-[28px] border border-line bg-surface/80 p-4 shadow-soft backdrop-blur">
      <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink/50">Supported in v1</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-ink">
            Group overload, not DMs
          </h2>
        </div>
        <div className="rounded-2xl bg-bg2 px-3 py-2 text-right text-xs text-ink/70">
          <div>Large groups</div>
          <div>Communities</div>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        {chats.map((chat) => (
          <Link
            key={chat.id}
            href={`/?chat=${chat.id}`}
            className={cn(
              "block rounded-[24px] border p-4 transition hover:-translate-y-0.5 hover:border-line hover:bg-bg2/70",
              selectedChatId === chat.id
                ? "border-ink bg-bg2 shadow-md"
                : "border-line bg-surface"
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-ink">{chat.title}</h3>
                <p className="mt-1 text-sm text-ink/70">{chat.description}</p>
              </div>
              <span className="rounded-full bg-p2 px-2.5 py-1 text-xs font-semibold text-onp1">
                {chat.unreadCount} unread
              </span>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-ink/60">
              <span className="inline-flex items-center gap-1 rounded-full bg-bg2 px-2.5 py-1">
                <Users className="size-3.5" />
                {formatCompactNumber(chat.participantCount)} members
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-bg2 px-2.5 py-1">
                <Volume2 className="size-3.5" />
                High activity
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-bg2 px-2.5 py-1">
                <MessageSquareText className="size-3.5" />
                {chat.type === "COMMUNITY" ? "Community" : "Group"}
              </span>
              {chat.summaryOptOut ? (
                <span className="inline-flex rounded-full bg-odd/15 px-2.5 py-1 font-medium text-odd">
                  Summaries paused
                </span>
              ) : null}
            </div>
          </Link>
        ))}
      </div>
    </aside>
  );
}
