import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EventView } from "@/components/event/event-view";
import { ProfileSections } from "@/components/profile/profile-sections";
import { EVENT_CARD_SECTIONS } from "@/lib/profile-sections";
import { events } from "@/lib/mock-event";
import { profileUrl } from "@/lib/mock-profile";
import { PRODUCT_NAME } from "@/lib/product";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ p?: string | string[] }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = events[slug];
  if (!event) return {};
  const title = `Equipe ${event.company} · ${event.name}`;
  const description = `${event.team.length} pessoas da ${event.company} no ${event.name}. Salve o contato de quem você conheceu.`;
  // a imagem vem de opengraph-image.tsx (gerada com next/og)
  return {
    metadataBase: new URL(profileUrl),
    title,
    description,
    openGraph: {
      type: "website",
      title,
      description,
      url: `/evento/${slug}`,
      siteName: PRODUCT_NAME,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function EventPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { p } = await searchParams;
  const event = events[slug];
  if (!event) notFound();

  // a pessoa escaneada (?p=) abre primeiro; as demais seguem a ordem do mock
  const scanned = typeof p === "string" ? p : undefined;
  const team = [...event.team].sort(
    (a, b) => Number(b.username === scanned) - Number(a.username === scanned),
  );

  return (
    <EventView
      eventName={event.name}
      company={event.company}
      team={team.map((m) => m.profile)}
      usernames={team.map((m) => m.username)}
      eventSlug={event.slug}
      // o conteúdo dos cartões (identidade, contatos, links) fica no servidor
      cards={team.map((m) => (
        <ProfileSections
          key={m.username}
          profile={m.profile}
          sections={EVENT_CARD_SECTIONS}
        />
      ))}
    />
  );
}
