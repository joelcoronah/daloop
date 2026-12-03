import { ListingDetail } from "@/components/listings/listing-detail";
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
        <div role="status" className="mx-auto w-full max-w-5xl px-4 py-6">
          <span className="sr-only">Cargando la publicación</span>
          <div className="h-72 animate-pulse rounded-3xl bg-line motion-reduce:animate-none" />
        </div>
      }
    >
      <ListingBody params={params} />
    </Suspense>
  );
}

async function ListingBody({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ListingDetail id={id} />;
}
