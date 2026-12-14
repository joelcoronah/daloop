import { MessagesScreen } from "@/components/messages/messages-screen";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = { title: "Conversación" };

export default function ConversationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div role="status" className="mx-auto w-full max-w-6xl px-4 py-6">
          <span className="sr-only">Cargando la conversación</span>
          <div className="skeleton h-64 rounded-card" />
        </div>
      }
    >
      <ConversationBody params={params} />
    </Suspense>
  );
}

async function ConversationBody({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <MessagesScreen conversationId={id} />;
}
