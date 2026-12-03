import { RegisterForm } from "@/components/auth/register-form";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = { title: "Registro" };

export default function RegisterPage() {
  return (
    <Suspense fallback={<p className="px-4 py-6 text-sm font-semibold text-muted">Cargando el formulario…</p>}>
      <RegisterForm />
    </Suspense>
  );
}
