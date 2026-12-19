import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { profiles, profileUrl, visitorUrl } from "@/lib/mock-profile";
import { ProfileView } from "@/components/profile/profile-view";

type Props = {
  params: Promise<{ username: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params;
  const profile = profiles[username];
  if (!profile) return {};
  const title = `${profile.name} · ${profile.company}`;
  return {
    title,
    description: profile.bio,
    openGraph: {
      title,
      description: profile.bio,
      images: profile.avatar ? [`${profileUrl}${profile.avatar}`] : undefined,
    },
  };
}

export default async function UsernamePage({ params }: Props) {
  const { username } = await params;
  const profile = profiles[username];
  if (!profile) notFound();

  return (
    <ProfileView
      profile={profile}
      page={username}
      qrUrl={visitorUrl(username)}
      shareUrl={`${profileUrl}/${username}`}
    />
  );
}
