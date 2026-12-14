import { PublishForm } from "@/components/listings/publish-form";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Publicar" };

export default function PublishPage() {
  return <PublishForm />;
}
