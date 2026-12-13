import { Geist } from "next/font/google";

// Geist 400/500/800: pesos do estilo Cartão (o Crachá usa ./geist.ts, com 600).
export const geistCartao = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "800"],
  variable: "--font-geist-cartao",
  display: "swap",
});
