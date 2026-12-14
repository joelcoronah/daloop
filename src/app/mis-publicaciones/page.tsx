import { MyListings } from "@/components/listings/my-listings";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Mis publicaciones" };

export default function MyListingsPage() {
  return <MyListings />;
}
