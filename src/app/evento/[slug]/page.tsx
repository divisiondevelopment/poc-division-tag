import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EventView } from "@/components/event/event-view";
import { events } from "@/lib/mock-event";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ p?: string | string[] }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = events[slug];
  return event ? { title: `Equipe ${event.company} · ${event.name}` } : {};
}

export default async function EventPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { p } = await searchParams;
  const event = events[slug];
  if (!event) notFound();

  // a pessoa escaneada (?p=) abre primeiro; as demais seguem a ordem do mock
  const scanned = typeof p === "string" ? p : undefined;
  const team = [...event.team].sort((a, b) => Number(b.username === scanned) - Number(a.username === scanned));

  return <EventView eventName={event.name} company={event.company} team={team.map((m) => m.profile)} usernames={team.map((m) => m.username)} eventSlug={event.slug} />;
}
