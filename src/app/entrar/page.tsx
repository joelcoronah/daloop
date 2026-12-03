import { ScreenIntro } from "@/components/layout/screen-intro";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Entrar" };

export default function LoginPage() {
  return (
    <ScreenIntro
      eyebrow="Cuenta"
      title="Entra con tu correo o tu teléfono"
      description="El formulario de inicio de sesión llega junto con el registro. La sesión va a ser simulada hasta que exista el backend."
    />
  );
}
