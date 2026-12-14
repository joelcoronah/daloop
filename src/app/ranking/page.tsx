import { RankingScreen } from "@/components/ranking/ranking-screen";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Ranking" };

export default function RankingPage() {
  return <RankingScreen />;
}
