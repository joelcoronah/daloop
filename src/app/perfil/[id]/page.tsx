import { PublicProfile, PublicProfileSkeleton } from "@/components/profile/public-profile";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = { title: "Perfil" };

export default function PublicProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<PublicProfileSkeleton />}>
      <PublicProfileBody params={params} />
    </Suspense>
  );
}

async function PublicProfileBody({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  // `key`: al pasar de un perfil a otro, la lista de calificaciones vuelve a empezar plegada.
  return <PublicProfile key={id} id={id} />;
}
