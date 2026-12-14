import { MessagesScreen } from "@/components/messages/messages-screen";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Mensajes" };

export default function MessagesPage() {
  return <MessagesScreen />;
}
