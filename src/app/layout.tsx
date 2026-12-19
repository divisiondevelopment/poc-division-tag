import type { Metadata, Viewport } from "next";
import { geist } from "@/fonts/geist";
import { profileUrl } from "@/lib/mock-profile";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(profileUrl),
  title: "Division Tag",
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${geist.variable} h-full`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
