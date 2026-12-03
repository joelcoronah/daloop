import { ScreenIntro } from "@/components/layout/screen-intro";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Mensajes" };

export default function MessagesPage() {
  return (
    <ScreenIntro
      eyebrow="Mensajes"
      title="Aquí vas a coordinar la entrega"
      description="La lista de conversaciones y el chat, incluido compartir el teléfono con confirmación, se construyen después del registro."
    />
  );
}
