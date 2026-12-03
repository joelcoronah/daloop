import { APP_NAME } from "@/lib/constants";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <p className="text-sm font-bold text-primary">{APP_NAME}</p>
      <h1 className="mt-2 text-2xl font-extrabold">No encontramos esta página</h1>
      <p className="mt-2 text-muted">Puede que el enlace esté viejo o que la publicación ya no esté.</p>
      <Link
        href="/"
        className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-4 text-sm font-bold text-white"
      >
        Volver a explorar
      </Link>
    </div>
  );
}
