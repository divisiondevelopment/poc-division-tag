import { Geist } from "next/font/google";

// Geist (Vercel), SIL OFL. Perfil e lab do crachá; a variável é resolvida em .profile-root / .root.
export const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "800"],
  variable: "--font-geist",
  display: "swap",
});
