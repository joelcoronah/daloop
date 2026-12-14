import { ButtonLink } from "@/components/ui/button";

/** Pantalla para quien llega sin sesión a una ruta que la necesita. */
export function SignInRequired({
  title,
  description,
  returnTo,
}: {
  title: string;
  description: string;
  returnTo: string;
}) {
  const next = encodeURIComponent(returnTo);
  return (
    <div className="mx-auto w-full max-w-md px-4 py-8 md:py-12">
      <h1 className="font-display text-[1.75rem] leading-[1.1] font-semibold md:text-4xl">{title}</h1>
      <p className="mt-3 text-muted">{description}</p>
      <div className="mt-6 flex flex-col gap-2 sm:flex-row">
        <ButtonLink href={`/entrar?volver=${next}`} variant="secondary">
          Entrar
        </ButtonLink>
        <ButtonLink href={`/registro?volver=${next}`} variant="ghost">
          Crear cuenta
        </ButtonLink>
      </div>
    </div>
  );
}
