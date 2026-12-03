import { LoginForm } from "@/components/auth/login-form";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = { title: "Entrar" };

export default function LoginPage() {
  return (
    <Suspense fallback={<p className="px-4 py-6 text-sm font-semibold text-muted">Cargando el formulario…</p>}>
      <LoginForm />
    </Suspense>
  );
}
