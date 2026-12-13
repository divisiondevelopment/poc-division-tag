import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { profiles, profileUrl, visitorUrl } from "@/lib/mock-profile";
import { ProfileCard } from "@/components/profile/profile-card";
import { QrPanel } from "@/components/profile/qr-panel";
import { ProfileFooter } from "@/components/profile/profile-footer";
import { ContactExchangeModal } from "@/components/profile/contact-exchange-modal";
import { EventTracker } from "@/components/profile/event-tracker";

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
    <div className="profile-root relative min-h-screen overflow-clip bg-navy">
      <div className="glow-footer" aria-hidden="true" />
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[900px] flex-col items-center justify-center gap-8 px-4 py-12">
        <div className="flex w-full flex-col items-center gap-6 lg:flex-row lg:items-stretch lg:gap-8">
          <ProfileCard profile={profile} page={username} />
          <div className="w-full max-w-[420px] lg:hidden">
            <QrPanel url={qr} />
          </div>
          <div className="hidden lg:block lg:flex-1">
            <QrPanel url={qr} />
          </div>
        </div>
        <ProfileFooter />
      </div>

      <ContactExchangeModal profileName={profile.name} page={username} />
      <EventTracker page={username} />
    </div>
  );
}
