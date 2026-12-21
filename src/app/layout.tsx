import type { Metadata, Viewport } from "next";
import { geist } from "@/fonts/geist";
import { PaletteSwitcher } from "@/components/layout/palette-switcher";
import { introScript } from "@/lib/intro";
import { paletteScript } from "@/lib/palette";
import { PRODUCT_NAME } from "@/lib/product";
import { listPalettes } from "@/lib/palette-list";
import { profileUrl } from "@/lib/mock-profile";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(profileUrl),
  title: PRODUCT_NAME,
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const switcher = process.env.NEXT_PUBLIC_PALETTE_SWITCHER === "true";
  return (
    // data-palette é definido pelo script do <head> antes da hidratação
    <html lang="pt-BR" className={`${geist.variable} h-full`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: paletteScript }} />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        {switcher && (
          <>
            {/* reserva o fim da página para o seletor não cobrir o rodapé */}
            <div aria-hidden="true" className="h-14 shrink-0" />
            <PaletteSwitcher palettes={listPalettes()} />
          </>
        )}
      </body>
    </html>
  );
}
