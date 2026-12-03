import { ScreenIntro } from "@/components/layout/screen-intro";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Perfil" };

export default function ProfilePage() {
  return (
    <ScreenIntro
      eyebrow="Perfil"
      title="Tu nombre, tu zona y tu reputación"
      description="Cuando la sesión esté en pantalla vas a poder editar nombre, teléfono, correo y zona. El teléfono no se muestra a las demás personas."
    />
  );
}
