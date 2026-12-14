"use client";

import { LogoutButton } from "@/components/auth/logout-button";
import { useCurrentUser } from "@/components/auth/use-current-user";
import { ButtonLink } from "@/components/ui/button";
import { formatReputation } from "@/lib/format";
import Link from "next/link";

/** En el teléfono la barra inferior no incluye estas pantallas: se llega desde aquí. */
const ACCOUNT_LINKS = [
  { href: "/mis-publicaciones", label: "Mis publicaciones" },
  { href: "/ranking", label: "Ranking" },
];

export function AccountMenu() {
  const user = useCurrentUser();

  if (user.isPending) {
    return (
      <div role="status" className="mx-auto w-full max-w-md px-4 py-6">
        <span className="sr-only">Cargando la cuenta</span>
        <div className="skeleton h-24 rounded-card" />
      </div>
    );
  }

  if (!user.data) {
    return (
      <div className="mx-auto w-full max-w-md px-4 py-6 md:py-10">
        <p className="eyebrow">Perfil</p>
        <h1 className="mt-3 font-display text-[1.75rem] leading-[1.1] font-semibold tracking-tight md:text-4xl">Entra para ver tu cuenta</h1>
        <p className="mt-3 text-muted">Desde aquí vas a poder salir de la sesión.</p>
        <div className="mt-6 flex flex-col gap-2">
          <ButtonLink href="/entrar">Entrar</ButtonLink>
          <ButtonLink href="/registro" variant="secondary">
            Crear cuenta
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-md px-4 py-6 md:py-10">
      <p className="eyebrow">Perfil</p>
      <h1 className="mt-3 font-display text-[1.75rem] leading-[1.1] font-semibold tracking-tight md:text-4xl">{user.data.name}</h1>
      <div className="frame mt-5 flex items-center gap-3 p-3">
        <span
          aria-hidden="true"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary-soft font-display text-base font-semibold text-primary ring-1 ring-line"
        >
          {user.data.name.charAt(0)}
        </span>
        <p className="min-w-0 text-sm font-medium text-muted">
          {user.data.zone}, {user.data.city} · {formatReputation(user.data.reputation)} de reputación
        </p>
      </div>
      <nav aria-label="Tu cuenta" className="frame mt-4 divide-y divide-line overflow-hidden">
        {ACCOUNT_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="flex min-h-12 items-center justify-between px-4 font-medium hover:bg-accent-soft focus-visible:-outline-offset-2"
          >
            {link.label}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5 text-muted">
              <path d="m9 5 7 7-7 7" />
            </svg>
          </Link>
        ))}
      </nav>
      <LogoutButton className="mt-6 w-full" />
    </div>
  );
}
