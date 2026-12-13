import type { Metadata, Viewport } from "next";
import { profileUrl } from "@/lib/mock-profile";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(profileUrl),
  title: "Division Tag",
};

export const viewport: Viewport = {
  themeColor: "#174EBC",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
