import { ScreenIntro } from "@/components/layout/screen-intro";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Conversación" };

export default async function ConversationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <ScreenIntro
      eyebrow="Conversación"
      title="El hilo todavía no está en pantalla"
      description={`Desde aquí se va a escribir, ver la publicación y compartir el teléfono. Referencia: ${id}.`}
    />
  );
}
