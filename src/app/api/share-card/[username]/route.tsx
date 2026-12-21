import { ImageResponse } from "next/og";
import { displayUrl } from "@/components/profile/format";
import { resolveCover } from "@/lib/cover";
import { profiles, profileUrl } from "@/lib/mock-profile";
import { initialsOf, OG, ogBrand, ogCover, ogFonts, ogLogo, ogPalette, ogPhoto, PRODUCT_NAME } from "@/lib/og";
import { SHARE_CARD, SHARE_CARD_PNG, wavePath } from "@/lib/share-card";
import { shareCardText } from "@/lib/share-card-text";

/** px da prévia (base 360x360) para px do PNG (1080x1080). */
const s = (px: number) => px * SHARE_CARD.scale;
const dataSvg = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
// texto sem letterSpacing: com valor negativo o satori abre espaços largos entre as palavras
/**
 * Linha já quebrada e encurtada no servidor (shareCardText): espaços viram NBSP para o satori desenhar a linha de uma vez
 * (palavra a palavra, ele abre espaços largos). Sem letterSpacing.
 */
const line = (t: string) => t.replace(/ /g, "\u00A0");
const text = { letterSpacing: 0, whiteSpace: "nowrap" } as const;

/**
 * PNG 1080x1080 do card de compartilhar: a mesma composição da prévia do sheet (share-card.tsx), em 3x.
 * Capa do perfil, foto e placa do logo sobre a borda da capa, nome, cargo, empresa, divisor ondulado e rodapé.
 */
export async function GET(req: Request, { params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  const profile = profiles[username];
  if (!profile) return new Response("Perfil não encontrado", { status: 404 });

  // ?palette=: a paleta ativa da prévia (capa e placa sem brandColor); sem ela, a padrão
  const pal = await ogPalette(new URL(req.url).searchParams.get("palette"));
  const { brand } = ogBrand(profile.brandColor ?? pal["--pal-accent"]);
  const copy = shareCardText(profile);
  const W = SHARE_CARD_PNG.width;
  const coverH = s(SHARE_CARD.cover);
  const avatar = s(SHARE_CARD.avatar);
  const border = s(4);
  const plate = { h: s(SHARE_CARD.logoH), w: s(SHARE_CARD.logoW), px: s(12), py: s(8) };
  const logoBox = { w: plate.w - 2 * border - 2 * plate.px, h: plate.h - 2 * border - 2 * plate.py };

  const [cover, photo, logo, fonts] = await Promise.all([
    ogCover(resolveCover(profile.coverStyle, profile.brandColor), W, coverH, SHARE_CARD.scale, pal),
    ogPhoto(profile.avatar, avatar),
    ogLogo(profile.companyLogo, logoBox.h * 2),
    ogFonts(),
  ]);
  // logo com object-contain dentro da área útil da placa
  const logoSize = logo && (() => {
    const k = Math.min(logoBox.w / logo.width, logoBox.h / logo.height);
    return { w: logo.width * k, h: logo.height * k };
  })();

  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", background: OG.bg, fontFamily: "Geist" }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse (satori) */}
        <img src={cover} width={W} height={coverH} alt="" style={{ width: W, height: coverH }} />

        <div style={{ display: "flex", flexDirection: "column", position: "relative", padding: `0 ${s(20)}px` }}>
          {/* foto: contorno de 4 em bg, raio card, metade sobre a capa */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: avatar,
              height: avatar,
              marginTop: -avatar / 2,
              padding: border,
              borderRadius: s(24),
              background: OG.bg,
            }}
          >
            {photo ? (
              // eslint-disable-next-line @next/next/no-img-element -- ImageResponse (satori)
              <img src={photo} alt="" style={{ width: avatar - 2 * border, height: avatar - 2 * border, borderRadius: s(20), objectFit: "cover" }} />
            ) : (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: avatar - 2 * border, height: avatar - 2 * border, borderRadius: s(20), background: OG.surfaceTint, color: OG.accentText, fontSize: s(28), fontWeight: 600, letterSpacing: 0 }}>
                {initialsOf(profile.name)}
              </div>
            )}
          </div>

          {logo && logoSize && (
            <div
              style={{
                position: "absolute",
                right: s(20),
                top: -plate.h / 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: plate.w,
                height: plate.h,
                border: `${border}px solid ${OG.bg}`,
                borderRadius: s(12),
                background: profile.companyLogoBackground === "light" ? OG.bg : brand,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse (satori) */}
              <img src={logo.src} alt="" style={{ width: logoSize.w, height: logoSize.h }} />
            </div>
          )}

          <div style={{ display: "flex", flexDirection: "column", marginTop: s(12), fontSize: s(copy.name.size), lineHeight: `${s(copy.name.lineHeight)}px`, fontWeight: 600, color: OG.primary }}>
            {copy.name.lines.map((l) => (
              <div key={l} style={{ ...text, display: "flex" }}>
                {line(l)}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: s(4), fontSize: s(14), lineHeight: `${s(20)}px`, color: OG.text2 }}>
            {copy.role && <div style={{ ...text, display: "flex" }}>{line(copy.role)}</div>}
            <div style={{ ...text, display: "flex" }}>{line(copy.company)}</div>
          </div>
        </div>

        <div style={{ display: "flex", flex: 1 }} />
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse (satori) */}
        <img
          src={dataSvg(
            `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${s(12)}" viewBox="0 0 ${SHARE_CARD.width} 12" preserveAspectRatio="none"><path d="${wavePath(SHARE_CARD.width)}" fill="none" stroke="${OG.border}" stroke-width="1"/></svg>`,
          )}
          width={W}
          height={s(12)}
          alt=""
        />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: s(SHARE_CARD.footer), padding: `0 ${s(20)}px`, fontSize: s(14), color: OG.text2, letterSpacing: 0 }}>
          <div style={{ ...text, display: "flex" }}>{displayUrl(`${profileUrl}/${username}`)}</div>
          <div style={{ display: "flex", fontWeight: 600, letterSpacing: 0 }}>{PRODUCT_NAME}</div>
        </div>
      </div>
    ),
    { ...SHARE_CARD_PNG, fonts, headers: { "Cache-Control": "public, max-age=300" } },
  );
}
