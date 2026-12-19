"use client";

import type { CSSProperties } from "react";
import { ProfileTop } from "@/components/profile/profile-top";
import { brandVars } from "@/lib/brand";
import { COVER_PRESETS } from "@/lib/cover-presets";
import { profiles } from "@/lib/mock-profile";
import type { CoverStyle } from "@/types";

const profile = profiles.bernardo;

// As cores do @theme são resolvidas no :root; para ver outra paleta ao lado, o escopo precisa
// reapontar os tokens para as --pal-* dela.
const SCOPED = [
  "surface",
  "surface-tint",
  "primary",
  "accent",
  "accent-deep",
  "accent-text",
  "accent-on-dark",
  "on-accent",
  "text-2",
  "text-3",
  "border",
  "success",
];
const scope = {
  ...Object.fromEntries(SCOPED.map((t) => [`--color-${t}`, `var(--pal-${t})`])),
  "--color-brand": "var(--pal-accent)",
  "--color-brand-deep": "var(--pal-accent-deep)",
  "--color-on-brand": "var(--pal-on-accent)",
} as CSSProperties;

type Option = { label: string; palette: string; cover: CoverStyle; brandColor?: string; photo?: boolean };

const options: Option[] = [
  { label: "Foto desfocada (acido)", palette: "acido", cover: "photo" },
  { label: "brand-mesh · acido", palette: "acido", cover: "brand-mesh" },
  { label: "brand-mesh · azul", palette: "azul", cover: "brand-mesh" },
  { label: "brand-mesh · brandColor #174EBC", palette: "acido", cover: "brand-mesh", brandColor: "#174EBC" },
  ...Object.entries(COVER_PRESETS).map(([key, p]): Option => ({ label: `Preset ${p.name}`, palette: "acido", cover: { preset: key } })),
];

export function CoversLab() {
  return (
    <main className="mx-auto flex max-w-[1240px] flex-col gap-8 px-screen py-10 font-sans text-primary">
      <header className="flex flex-col gap-2">
        <h1 className="text-title">Capas do perfil</h1>
        <p className="text-body text-text-2">Topo do perfil com cada opção de capa. Visível só com NEXT_PUBLIC_PALETTE_SWITCHER=true.</p>
      </header>
      <ul className="flex flex-wrap gap-8">
        {options.map((o) => (
          <li key={o.label} className="flex w-[390px] flex-col gap-3">
            <span className="text-secondary text-text-2">{o.label}</span>
            <div
              data-palette={o.palette}
              style={{ ...scope, ...(o.brandColor ? brandVars(o.brandColor) : {}) } as CSSProperties}
              className="rounded-hero bg-bg px-screen py-5 text-primary"
            >
              <ProfileTop profile={profile} coverStyle={o.cover} onShare={() => {}} />
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
