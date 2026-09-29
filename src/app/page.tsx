import { mockProfile } from "@/lib/mock-profile";
import { ProfileCard } from "@/components/profile/profile-card";
import { QrPanel } from "@/components/profile/qr-panel";
import { ProfileFooter } from "@/components/profile/profile-footer";
import { ContactExchangeModal } from "@/components/profile/contact-exchange-modal";
import { EventTracker } from "@/components/profile/event-tracker";

export default function ProfilePage() {
  const profile = mockProfile;

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <div className="md:flex md:min-h-screen">
        {/* Left — profile card */}
        <div className="flex flex-col items-center md:flex-1 md:justify-center px-5 pt-20 pb-8 md:py-16">
          <ProfileCard profile={profile} />
          <ProfileFooter />
        </div>

        {/* Right — QR code panel (desktop only) */}
        <div className="hidden md:flex md:flex-1 md:items-center md:justify-center bg-[var(--color-surface-elevated)] border-l border-[var(--color-border)] min-h-screen">
          <QrPanel />
        </div>
      </div>

      <ContactExchangeModal profileName={profile.name} />
      <EventTracker />
    </div>
  );
}
