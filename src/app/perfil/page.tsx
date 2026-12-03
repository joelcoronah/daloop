import { AccountMenu } from "@/components/auth/account-menu";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Perfil" };

export default function ProfilePage() {
  return <AccountMenu />;
}
