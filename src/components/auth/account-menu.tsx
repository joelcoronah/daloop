"use client";

import { LogoutButton } from "@/components/auth/logout-button";
import { useCurrentUser } from "@/components/auth/use-current-user";
import { ButtonLink } from "@/components/ui/button";
import { formatReputation } from "@/lib/format";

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
        <h1 className="mt-3 font-display text-[1.75rem] leading-[1.1] font-extrabold tracking-tight md:text-4xl">Entra para ver tu cuenta</h1>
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
      <h1 className="mt-3 font-display text-[1.75rem] leading-[1.1] font-extrabold tracking-tight md:text-4xl">{user.data.name}</h1>
      <div className="frame mt-5 flex items-center gap-3 p-3">
        <span
          aria-hidden="true"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent font-display text-base font-extrabold text-ink shadow-[0_0_0_2px_var(--color-ink)]"
        >
          {user.data.name.charAt(0)}
        </span>
        <p className="min-w-0 text-sm font-semibold text-muted">
          {user.data.zone}, {user.data.city} · {formatReputation(user.data.reputation)} de reputación
        </p>
      </div>
      <LogoutButton className="mt-6 w-full" />
    </div>
  );
}
