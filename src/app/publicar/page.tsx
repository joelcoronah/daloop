import { ScreenIntro } from "@/components/layout/screen-intro";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Publicar" };

export default function PublishPage() {
  return (
    <ScreenIntro
      eyebrow="Publicar"
      title="Ofrece algo de tu zona"
      description="El formulario —fotos, tipo, qué buscas a cambio o por cuánto tiempo, y un punto aproximado en el mapa— llega en el siguiente bloque."
    />
  );
}
