import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { events } from "@/lib/mock-event";
import { initialsOf, OG, OG_SIZE, ogBrand, ogFonts, ogPhoto, PRODUCT_NAME, shortUrl } from "@/lib/og";

export const alt = "Equipe no evento";
export const size = OG_SIZE;
export const contentType = "image/png";

/** Prévia de link do Modo Evento: "Equipe {empresa} · {evento}" e até 5 avatares em fileira (DESIGN.md "Prévia de link"). */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = events[slug];
  if (!event) notFound();

  const { brand, on } = ogBrand(event.brandColor);
  const fonts = await ogFonts();
  const people = await Promise.all(event.team.slice(0, 5).map(async (m) => ({ name: m.profile.name, photo: await ogPhoto(m.profile.avatar, 256) })));
  const AVATAR = 128;

  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", background: OG.bg, fontFamily: "Geist" }}>
        <div style={{ display: "flex", alignItems: "center", width: "100%", height: 112, background: brand, padding: "0 72px", fontSize: 32, fontWeight: 600, color: on, letterSpacing: -0.6 }}>
          {PRODUCT_NAME}
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, padding: "48px 72px 40px 72px" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 72, fontWeight: 600, color: OG.primary, lineHeight: 1.05, letterSpacing: -2.2 }}>
              Equipe {event.company} · {event.name}
            </div>
            <div style={{ display: "flex", marginTop: 20, fontSize: 32, fontWeight: 400, color: OG.text2 }}>{event.team.length} pessoas para conversar</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex" }}>
              {people.map((p, i) =>
                p.photo ? (
                  <img key={i} src={p.photo} width={AVATAR} height={AVATAR} alt="" style={{ width: AVATAR, height: AVATAR, borderRadius: 24, objectFit: "cover", objectPosition: "50% 0%", marginRight: i < people.length - 1 ? 20 : 0 }} />
                ) : (
                  <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: AVATAR, height: AVATAR, borderRadius: 24, background: OG.surfaceTint, color: OG.accentText, fontSize: 44, fontWeight: 600, marginRight: i < people.length - 1 ? 20 : 0 }}>
                    {initialsOf(p.name)}
                  </div>
                ),
              )}
            </div>
            <div style={{ display: "flex", marginTop: 32, fontSize: 24, fontWeight: 400, color: OG.text2 }}>{shortUrl(`/evento/${slug}`)}</div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
