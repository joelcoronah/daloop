import { ScreenIntro } from "@/components/layout/screen-intro";
import { REPUTATION_LINE } from "@/lib/constants";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Ranking" };

export default function RankingPage() {
  return (
    <ScreenIntro
      eyebrow="Ranking"
      title="Quienes mejor cumplen"
      description={`${REPUTATION_LINE} La tabla por ciudad se arma en el último bloque de pantallas.`}
    />
  );
}
