import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CoversLab } from "./covers-lab";

export const metadata: Metadata = { title: "Capas · lab", robots: { index: false } };

/** Comparação de capas do perfil. Só existe com NEXT_PUBLIC_PALETTE_SWITCHER=true. */
export default function CapasPage() {
  if (process.env.NEXT_PUBLIC_PALETTE_SWITCHER !== "true") notFound();
  return <CoversLab />;
}
