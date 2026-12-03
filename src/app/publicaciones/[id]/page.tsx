import { ScreenIntro } from "@/components/layout/screen-intro";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = { title: "Publicación" };

export default function ListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <ScreenIntro
          eyebrow="Publicación"
          title="La ficha todavía no está armada"
          description="En el siguiente paso vas a ver las fotos, el tipo, la zona aproximada y el botón Me interesa."
        />
      }
    >
      <ListingBody params={params} />
    </Suspense>
  );
}

async function ListingBody({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <ScreenIntro
      eyebrow="Publicación"
      title="La ficha todavía no está armada"
      description={`En el siguiente paso vas a ver las fotos, el tipo, la zona aproximada y el botón Me interesa. Referencia: ${id}.`}
    />
  );
}
