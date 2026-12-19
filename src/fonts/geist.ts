import { Geist } from "next/font/google";

// Geist (Vercel), SIL OFL. Pesos do design system: 400, 500 e 600.
export const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist",
  display: "swap",
});
