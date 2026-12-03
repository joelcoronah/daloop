import { ScreenIntro } from "@/components/layout/screen-intro";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = { title: "Perfil" };

export default function PublicProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <ScreenIntro
          eyebrow="Perfil"
          title="La ficha de otra persona"
          description="Se verá el nombre, la zona, la reputación y las entregas. Nunca el teléfono ni el correo."
        />
      }
    >
      <PublicProfileBody params={params} />
    </Suspense>
  );
}

async function PublicProfileBody({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <ScreenIntro
      eyebrow="Perfil"
      title="La ficha de otra persona"
      description={`Se verá el nombre, la zona, la reputación y las entregas. Nunca el teléfono ni el correo. Referencia: ${id}.`}
    />
  );
}
