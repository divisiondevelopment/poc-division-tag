import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { profiles, profileUrl, visitorUrl } from "@/lib/mock-profile";
import { ProfileCard } from "@/components/profile/profile-card";
import { ContactExchangeModal } from "@/components/profile/contact-exchange-modal";
import { EventTracker } from "@/components/profile/event-tracker";
import { generalSans } from "@/fonts/general-sans";

type Props = { params: Promise<{ username: string }> };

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
  const qr = visitorUrl(username);

  return (
    <div
      className={`${generalSans.variable} profile-root profile-bg relative min-h-screen overflow-x-clip`}
    >
      <ProfileCard profile={profile} page={username} qrUrl={qr} />
      <ContactExchangeModal profileName={profile.name} page={username} />
      <EventTracker page={username} />
    </div>
  );
}
