import { ButtonLink } from "@/components/ui/button";
import { APP_NAME } from "@/lib/constants";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <p className="eyebrow">{APP_NAME}</p>
      <h1 className="mt-3 font-display text-[1.75rem] leading-[1.1] font-extrabold tracking-tight">No encontramos esta página</h1>
      <p className="mt-2 text-muted">Puede que el enlace esté viejo o que la publicación ya no esté.</p>
      <ButtonLink href="/" className="mt-6">
        Volver a explorar
      </ButtonLink>
    </div>
  );
}
