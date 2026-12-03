import { ListingFeed } from "@/components/listings/listing-feed";
import { APP_NAME, APP_TAGLINE } from "@/lib/constants";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-6 md:px-8 md:py-10">
      <p className="text-sm font-bold text-primary">{APP_NAME}</p>
      <p className="mt-1 text-sm text-muted">Quédate con esto</p>
      <h1 className="mt-1 text-3xl font-extrabold tracking-tight">¿Qué hay en tu zona?</h1>
      <p className="mt-2 max-w-xl text-muted">{APP_TAGLINE}</p>
      <p className="mt-3 max-w-xl text-sm text-muted">
        El mapa a pantalla completa es el siguiente paso. Mientras tanto, estas son las
        publicaciones de ejemplo. Solo se muestra la zona, nunca la dirección.
      </p>
      <div className="mt-6">
        <ListingFeed />
      </div>
      <p className="mt-8 text-sm">
        <Link
          href="/ranking"
          className="font-bold text-primary underline-offset-4 hover:underline"
        >
          Ver el ranking de reputación
        </Link>
      </p>
    </div>
  );
}
