"use client";

import { Field, safeReturn } from "@/components/auth/auth-fields";
import { Button } from "@/components/ui/button";
import { errorMessage, login } from "@/lib/api";
import { DEMO_LOGIN, DEMO_PASSWORD } from "@/lib/constants";
import { queryKeys } from "@/lib/query-keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  const session = useMutation({
    mutationFn: login,
    onSuccess: (user) => {
      queryClient.setQueryData(queryKeys.currentUser(), user);
      router.push(safeReturn(searchParams.get("volver")));
    },
  });

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (session.isPending) return;
    session.mutate({ identifier, password });
  }

  const volver = searchParams.get("volver");
  const registerHref = volver ? `/registro?volver=${encodeURIComponent(volver)}` : "/registro";

  return (
    <div className="mx-auto w-full max-w-md px-4 py-6 md:py-10">
      <p className="eyebrow">Cuenta</p>
      <h1 className="mt-3 font-display text-[1.75rem] leading-[1.1] font-semibold tracking-tight md:text-4xl">Entra</h1>
      <p className="mt-3 text-muted">Con tu correo o tu teléfono. La sesión queda en este navegador.</p>
      <form className="frame mt-6 space-y-4 p-4 md:p-5" onSubmit={onSubmit} noValidate>
        <Field
          label="Correo o teléfono"
          name="identifier"
          autoComplete="username"
          value={identifier}
          onChange={(event) => setIdentifier(event.target.value)}
          required
        />
        <Field
          label="Contraseña"
          name="password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
        {session.isError ? <p role="alert" className="text-sm font-semibold text-danger">{errorMessage(session.error)}</p> : null}
        <Button type="submit" loading={session.isPending} className="w-full">
          {session.isPending ? "Entrando…" : "Entrar"}
        </Button>
      </form>
      <p className="mt-4 text-sm text-muted">
        Para probar, entra con {DEMO_LOGIN} y la clave {DEMO_PASSWORD}.
      </p>
      <p className="mt-2 text-sm">
        ¿No tienes cuenta?{" "}
        <Link href={registerHref} className="font-semibold text-primary underline-offset-2 hover:underline">
          Crear cuenta
        </Link>
      </p>
    </div>
  );
}
