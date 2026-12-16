import { formatTime } from "@/lib/format";
import type { AppChat } from "@/lib/types";
import { cn } from "@/lib/utils";

export function MessageThread({ chat }: { chat: AppChat }) {
  const unreadIndex = chat.lastSeenAt
    ? chat.messages.findIndex(
        (message) => +new Date(message.sentAt) > +new Date(chat.lastSeenAt!)
      )
    : -1;

  return (
    <section className="rounded-[32px] border border-line bg-bg2 shadow-soft">
      
      {/* 🔹 HEADER */}
      <div className="flex items-center justify-between border-b border-line bg-surface/80 px-6 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink/50">
            High-activity group context
          </p>

          <h2 className="mt-1 font-display text-2xl font-bold text-ink">
            {chat.title}
          </h2>

          <p className="mt-1 text-sm text-ink/70">{chat.description}</p>

          {/* 🔥 PM ADDITION */}
          <div className="mt-2 flex items-center gap-2 text-xs text-ink/60">
            {chat.isHighActivity && (
              <span className="rounded-full bg-odd/10 px-2 py-1 font-semibold text-odd">
                High Activity
              </span>
            )}
            <span>{chat.unreadCount} unread → summarization candidate</span>
          </div>
        </div>

        {/* 🔹 STATS BOX */}
        <div className="rounded-2xl bg-surface px-4 py-3 text-right text-xs text-ink/70 shadow-sm">
          <div>{chat.participantCount} participants</div>
          <div>{chat.unreadCount} unread messages</div>
        </div>
      </div>

      {/* 🔹 MESSAGE AREA */}
      <div
        className="h-[560px] overflow-y-auto bg-grid bg-[length:22px_22px] px-4 py-5"
        style={{ backgroundColor: "transparent" }}
      >
        <div className="space-y-3">
          {chat.messages.map((message, index) => {
            const isMine = message.sender === "You";
            const showDivider = unreadIndex === index && chat.unreadCount > 0;

            return (
              <div key={message.id}>
                
                {/* 🔥 UNREAD DIVIDER */}
                {showDivider && (
                  <div className="my-4 flex items-center gap-3">
                    <div className="h-px flex-1 bg-p1/15" />
                    <span className="rounded-full bg-odd px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-onp1">
                      Unread messages
                    </span>
                    <div className="h-px flex-1 bg-p1/15" />
                  </div>
                )}

                {/* 🔹 MESSAGE BUBBLE */}
                <div className={cn("flex", isMine ? "justify-end" : "justify-start")}>
                  <div
                    className={cn(
                      "max-w-[80%] rounded-[20px] px-4 py-3 shadow-sm",
                      isMine
                        ? "rounded-br-md bg-p1/30 text-ink"
                        : "rounded-bl-md bg-surface text-ink"
                    )}
                  >
                    {!isMine && (
                      <div className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-p2">
                        {message.sender}
                      </div>
                    )}

                    <p className="text-sm leading-6">{message.content}</p>

                    <div className="mt-2 text-right text-[11px] text-ink/50">
                      {formatTime(message.sentAt)}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 🔥 PM INSIGHT FOOTER */}
      <div className="border-t border-line bg-surface/70 px-6 py-3 text-xs text-ink/60">
        This chat qualifies for summarization due to high activity and unread message density.
      </div>
    </section>
  );
}