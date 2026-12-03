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
        <div className="h-24 animate-pulse rounded-2xl bg-line motion-reduce:animate-none" />
      </div>
    );
  }

  if (!user.data) {
    return (
      <div className="mx-auto w-full max-w-md px-4 py-6 md:py-10">
        <p className="text-sm font-bold text-primary">Perfil</p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight">Entra para ver tu cuenta</h1>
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
      <p className="text-sm font-bold text-primary">Perfil</p>
      <h1 className="mt-1 text-2xl font-extrabold tracking-tight">{user.data.name}</h1>
      <p className="mt-2 text-sm text-muted">
        {user.data.zone}, {user.data.city} · {formatReputation(user.data.reputation)} de reputación
      </p>
      <LogoutButton className="mt-6 w-full" />
    </div>
  );
}
