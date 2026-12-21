// Geist local, do pacote oficial `geist` (Vercel, SIL OFL): sem acesso à rede no build. Fonte variável (100–900), então
// 400, 500 e 600 do design system saem do mesmo arquivo. A classe define --font-geist-sans; globals.css espelha em --font-geist.
import { GeistSans } from "geist/font/sans";

export const geist = GeistSans;
