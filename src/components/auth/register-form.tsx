"use client";

import { Field, safeReturn } from "@/components/auth/auth-fields";
import { Button } from "@/components/ui/button";
import { errorMessage, register } from "@/lib/api";
import { queryKeys } from "@/lib/query-keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";

export function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Valencia");
  const [zone, setZone] = useState("");
  const [password, setPassword] = useState("");

  const account = useMutation({
    mutationFn: register,
    onSuccess: (user) => {
      queryClient.setQueryData(queryKeys.currentUser(), user);
      router.push(safeReturn(searchParams.get("volver")));
    },
  });

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    account.mutate({ name, phone, email, city, zone, password });
  }

  return (
    <div className="mx-auto w-full max-w-md px-4 py-6 md:py-10">
      <p className="text-sm font-bold text-primary">Cuenta</p>
      <h1 className="mt-1 text-2xl font-extrabold tracking-tight md:text-3xl">Crea tu cuenta</h1>
      <p className="mt-3 text-muted">
        Nombre, teléfono, correo, ciudad y zona. La sesión queda en este navegador.
      </p>
      <form className="mt-6 space-y-4" onSubmit={onSubmit} noValidate>
        <Field label="Nombre" name="name" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} required />
        <Field label="Teléfono" name="phone" type="tel" autoComplete="tel" inputMode="tel" value={phone} onChange={(event) => setPhone(event.target.value)} required />
        <Field label="Correo" name="email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        <Field label="Ciudad" name="city" autoComplete="address-level2" value={city} onChange={(event) => setCity(event.target.value)} required />
        <Field label="Zona" name="zone" autoComplete="address-level3" placeholder="El Trigal" value={zone} onChange={(event) => setZone(event.target.value)} required />
        <Field label="Contraseña" name="password" type="password" autoComplete="new-password" minLength={6} value={password} onChange={(event) => setPassword(event.target.value)} required />
        {account.isError ? <p className="text-sm font-semibold text-danger">{errorMessage(account.error)}</p> : null}
        <Button type="submit" disabled={account.isPending} className="w-full">
          {account.isPending ? "Creando la cuenta…" : "Crear cuenta"}
        </Button>
      </form>
      <p className="mt-4 text-sm">
        ¿Ya tienes cuenta?{" "}
        <Link href={`/entrar${searchParams.get("volver") ? `?volver=${encodeURIComponent(searchParams.get("volver") ?? "")}` : ""}`} className="font-bold text-primary">
          Entrar
        </Link>
      </p>
    </div>
  );
}
