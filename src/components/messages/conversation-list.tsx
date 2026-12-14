"use client";

import { Avatar } from "@/components/ui/avatar";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState, ErrorState } from "@/components/ui/empty-state";
import { errorMessage, getConversations } from "@/lib/api";
import { cn } from "@/lib/cn";
import { formatChatTime } from "@/lib/format";
import { queryKeys } from "@/lib/query-keys";
import type { ConversationSummary } from "@/lib/types";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";

function preview(summary: ConversationSummary, myId: string): string {
  const last = summary.lastMessage;
  if (!last) return "Todavía no hay mensajes.";
  const mine = last.senderId === myId;
  if (last.type === "telefono") {
    return mine ? "Compartiste tu teléfono." : `${summary.otherUser.name} compartió su teléfono.`;
  }
  return mine ? `Tú: ${last.text}` : last.text;
}

export function ConversationList({ myId, activeId }: { myId: string; activeId?: string }) {
  const conversations = useQuery({
    queryKey: queryKeys.conversations(),
    queryFn: getConversations,
  });

  if (conversations.isPending) {
    return (
      <div role="status" className="space-y-2 p-2">
        <span className="sr-only">Cargando tus conversaciones</span>
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="flex items-center gap-3 px-2 py-3">
            <div className="skeleton h-11 w-11 shrink-0 rounded-full" />
            <div className="flex-1 space-y-2">
              <div className="skeleton h-4 w-1/2 rounded-full" />
              <div className="skeleton h-3.5 w-4/5 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (conversations.isError) {
    return (
      <div className="p-3">
        <ErrorState
          description={errorMessage(conversations.error)}
          onRetry={() => void conversations.refetch()}
        />
      </div>
    );
  }

  if (conversations.data.length === 0) {
    return (
      <div className="p-3">
        <EmptyState
          title="Todavía no tienes conversaciones"
          description="Cuando toques “Me interesa” en una publicación, o alguien escriba por algo tuyo, el chat aparece aquí."
          action={
            <ButtonLink href="/" variant="secondary">
              Explorar publicaciones
            </ButtonLink>
          }
        />
      </div>
    );
  }

  return (
    <ul className="divide-y divide-line">
      {conversations.data.map((summary) => {
        const active = summary.id === activeId;
        return (
          <li key={summary.id}>
            <Link
              href={`/mensajes/${summary.id}`}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 px-4 py-3.5 transition-colors duration-150 focus-visible:-outline-offset-2",
                active ? "bg-primary-soft" : "hover:bg-accent-soft",
              )}
            >
              <Avatar name={summary.otherUser.name} />
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-2">
                  <span className="truncate font-semibold">{summary.otherUser.name}</span>
                  {summary.lastMessage ? (
                    <span className="shrink-0 text-xs text-muted tabular-nums">
                      {formatChatTime(summary.lastMessage.sentAt)}
                    </span>
                  ) : null}
                </span>
                <span className="block truncate text-sm font-medium text-ink">{summary.listingTitle}</span>
                <span className="block truncate text-sm text-muted">{preview(summary, myId)}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
