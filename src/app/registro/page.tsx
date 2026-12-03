import { ScreenIntro } from "@/components/layout/screen-intro";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Registro" };

export default function RegisterPage() {
  return (
    <ScreenIntro
      eyebrow="Cuenta"
      title="Crea tu cuenta"
      description="Nombre, teléfono, correo, ciudad o zona y contraseña. Sin foto de perfil. El formulario es el siguiente paso de cuentas."
    />
  );
}
