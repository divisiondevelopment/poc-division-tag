import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { profiles, profileUrl, visitorUrl } from "@/lib/mock-profile";
import { aboutDescription, profileTitle } from "@/lib/profile-meta";
import { PRODUCT_NAME } from "@/lib/product";
import { ProfileSections } from "@/components/profile/profile-sections";
import { ProfileShell } from "@/components/profile/profile-shell";

type Props = {
  params: Promise<{ username: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params;
  const profile = profiles[username];
  if (!profile) return {};
  const title = profileTitle(profile);
  const description = aboutDescription(profile.bio);
  // a imagem vem de opengraph-image.tsx (gerada com next/og)
  return {
    metadataBase: new URL(profileUrl),
    title,
    description,
    openGraph: { type: "profile", title, description, url: `/${username}`, siteName: PRODUCT_NAME },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function UsernamePage({ params }: Props) {
  const { username } = await params;
  const profile = profiles[username];
  if (!profile) notFound();

  return (
    <ProfileShell profile={profile} page={username} qrUrl={visitorUrl(username)} shareUrl={`${profileUrl}/${username}`}>
      <ProfileSections profile={profile} top={{ priorityImage: true, interactive: true }} />
    </ProfileShell>
  );
}
