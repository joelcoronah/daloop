import { ScreenIntro } from "@/components/layout/screen-intro";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Mis publicaciones" };

export default function MyListingsPage() {
  return (
    <ScreenIntro
      eyebrow="Mis publicaciones"
      title="Lo que tú ofreciste"
      description="Después vas a poder filtrar por estado, marcar como reservada o completada, cerrar y calificar a la otra persona."
    />
  );
}
