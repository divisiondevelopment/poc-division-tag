import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { mockProfile, profileUrl } from "@/lib/mock-profile";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const title = "Tiago Roglio · Division Development";
const description = mockProfile.bio ?? "";

export const metadata: Metadata = {
  metadataBase: new URL(profileUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    images: [`${profileUrl}/avatars/avatar.jpg`],
  },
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
    <html lang="pt-BR" className={`${bricolage.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
