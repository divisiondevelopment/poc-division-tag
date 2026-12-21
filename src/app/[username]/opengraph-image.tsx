import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { profiles } from "@/lib/mock-profile";
import { initialsOf, OG, OG_SIZE, ogBrand, ogFonts, ogPhoto, PRODUCT_NAME, shortUrl } from "@/lib/og";

export const alt = "Cartão digital";
export const size = OG_SIZE;
export const contentType = "image/png";

/** Prévia de link do perfil: foto sobre a faixa da cor da empresa, nome, cargo e empresa, domínio (DESIGN.md "Prévia de link"). */
export default async function Image({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  const profile = profiles[username];
  if (!profile) notFound();

  const { brand, on } = ogBrand(profile.brandColor);
  const photo = await ogPhoto(profile.avatar);
  const fonts = await ogFonts();

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: OG.bg, fontFamily: "Geist" }}>
        {/* faixa da cor da empresa, com a foto no centro */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 440, height: "100%", background: brand, padding: 56 }}>
          <div style={{ display: "flex", fontSize: 32, fontWeight: 600, color: on, letterSpacing: -0.6 }}>{PRODUCT_NAME}</div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%" }}>
            {photo ? (
              <img src={photo} width={280} height={280} alt="" style={{ width: 280, height: 280, borderRadius: 24, objectFit: "cover", objectPosition: "50% 0%" }} />
            ) : (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 280, height: 280, borderRadius: 24, background: OG.surfaceTint, color: OG.accentText, fontSize: 104, fontWeight: 600 }}>
                {initialsOf(profile.name)}
              </div>
            )}
          </div>
          <div style={{ display: "flex", height: 32 }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, padding: "72px 72px 56px 72px" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 64, fontWeight: 600, color: OG.primary, lineHeight: 1.05, letterSpacing: -1.9, maxHeight: 140, overflow: "hidden" }}>{profile.name}</div>
            <div style={{ display: "flex", flexDirection: "column", marginTop: 28, fontSize: 32, fontWeight: 400, color: OG.text2, lineHeight: 1.3 }}>
              {profile.role && <div style={{ display: "flex" }}>{profile.role}</div>}
              <div style={{ display: "flex" }}>{profile.company}</div>
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 24, fontWeight: 400, color: OG.text2 }}>{shortUrl(`/${username}`)}</div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
