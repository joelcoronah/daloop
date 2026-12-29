"use client";

import { SignInRequired } from "@/components/auth/sign-in-required";
import { useCurrentUser } from "@/components/auth/use-current-user";
import { ChatIcon } from "@/components/layout/icons";
import { ConversationList } from "@/components/messages/conversation-list";
import { ConversationThread } from "@/components/messages/conversation-thread";
import { ErrorState } from "@/components/ui/empty-state";
import { errorMessage } from "@/lib/api";
import { cn } from "@/lib/cn";

/**
 * Lista de chats y conversación. En el teléfono se ve una u otra;
 * desde md, las dos lado a lado.
 */
export function MessagesScreen({ conversationId }: { conversationId?: string }) {
  const user = useCurrentUser();
  const returnTo = conversationId ? `/mensajes/${conversationId}` : "/mensajes";

  if (user.isPending) {
    return (
      <div role="status" className="mx-auto w-full max-w-6xl px-4 py-6">
        <span className="sr-only">Cargando tus mensajes</span>
        <div className="skeleton h-9 w-40 rounded-control" />
        <div className="skeleton mt-6 h-64 rounded-card" />
      </div>
    );
  }

  if (user.isError) {
    return (
      <div className="mx-auto w-full max-w-lg px-4 py-8">
        <ErrorState description={errorMessage(user.error)} onRetry={() => void user.refetch()} />
      </div>
    );
  }

  if (!user.data) {
    return (
      <SignInRequired
        title="Entra para ver tus mensajes"
        description="Aquí coordinas las entregas. Tu teléfono solo se comparte si tú lo decides."
        returnTo={returnTo}
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl md:grid md:h-[calc(100dvh-6.5rem)] md:grid-cols-[22rem_1fr] md:gap-4 md:px-6 md:pt-6">
      <section
        aria-labelledby="mensajes-titulo"
        className={cn(
          "md:frame md:flex md:min-h-0 md:flex-col md:overflow-hidden",
          conversationId && "hidden",
        )}
      >
        <h1
          id="mensajes-titulo"
          className="px-4 pt-6 pb-3 font-display text-[1.75rem] leading-[1.1] font-semibold md:border-b md:border-line md:py-4 md:text-xl"
        >
          Mensajes
        </h1>
        <div className="md:min-h-0 md:flex-1 md:overflow-y-auto">
          <ConversationList myId={user.data.id} activeId={conversationId} />
        </div>
      </section>

      <section
        aria-label="Conversación"
        className={cn(
          "md:frame md:flex md:min-h-0 md:flex-col md:overflow-hidden",
          !conversationId && "hidden",
        )}
      >
        {conversationId ? (
          <ConversationThread key={conversationId} id={conversationId} me={user.data} />
        ) : (
          <div className="m-auto max-w-xs px-6 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-control bg-primary-soft text-primary">
              <ChatIcon className="h-6 w-6" />
            </span>
            <p className="mt-3 font-semibold">Elige una conversación</p>
            <p className="mt-1 text-sm text-muted">Ahí acuerdas cuándo y dónde se hace la entrega.</p>
          </div>
        )}
      </section>
    </div>
  );
}
