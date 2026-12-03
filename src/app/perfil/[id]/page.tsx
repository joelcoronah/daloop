import { ScreenIntro } from "@/components/layout/screen-intro";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Perfil" };

export default async function PublicProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <ScreenIntro
      eyebrow="Perfil"
      title="La ficha de otra persona"
      description={`Se verá el nombre, la zona, la reputación y las entregas. Nunca el teléfono ni el correo. Referencia: ${id}.`}
    />
  );
}
