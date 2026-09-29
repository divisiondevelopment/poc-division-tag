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
    <div className="relative min-h-screen bg-[var(--color-background)]">
      <img
        src="/brand/division.png"
        alt=""
        className="pointer-events-none absolute left-1/2 top-2 z-0 w-[min(560px,130vw)] -translate-x-1/2 opacity-60 select-none"
      />
      <div className="relative z-10 md:flex md:min-h-screen">
        <div className="flex flex-col items-center md:flex-1 md:justify-center px-5 pt-20 pb-8 md:py-16">
          <ProfileCard profile={profile} page={username} />
          <div className="mt-8 w-full max-w-[400px] md:hidden">
            <QrPanel url={qr} />
          </div>
          <ProfileFooter />
        </div>

        <div className="hidden md:flex md:flex-1 md:items-center md:justify-center border-l border-[var(--color-border)] min-h-screen">
          <QrPanel url={qr} />
        </div>
      </div>

      <ContactExchangeModal profileName={profile.name} page={username} />
      <EventTracker page={username} />
    </div>
  );
}
