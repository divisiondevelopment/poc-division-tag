"use client";

import { useState, type CSSProperties } from "react";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { Cover } from "@/components/profile/cover";
import { ProfileTop } from "@/components/profile/profile-top";
import { resolveCover } from "@/lib/cover";
import { COVER_GROUPS, COVER_PRESETS } from "@/lib/cover-presets";
import { profiles } from "@/lib/mock-profile";
import type { CoverStyle } from "@/types";

const profile = profiles.bernardo;

// As cores do @theme são resolvidas no :root; para ver outra paleta no escopo, ele precisa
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

type Option = { id: string; label: string; palette: string; cover: CoverStyle; brandColor?: string };

const brandOptions: Option[] = [
  { id: "brand-acido", label: "Marca · acido", palette: "acido", cover: "brand-mesh" },
  { id: "brand-azul", label: "Marca · azul", palette: "azul", cover: "brand-mesh" },
  { id: "brand-174ebc", label: "Marca · #174EBC", palette: "acido", cover: "brand-mesh", brandColor: "#174EBC" },
];

const groups: { id: string; name: string; options: Option[] }[] = [
  { id: "marca", name: "Marca (padrão)", options: brandOptions },
  ...COVER_GROUPS.map((g) => ({
    id: g.id,
    name: g.name,
    options: Object.entries(COVER_PRESETS)
      .filter(([, p]) => p.group === g.id)
      .map(([key, p]): Option => ({ id: key, label: p.name, palette: "acido", cover: { preset: key } })),
  })),
];

export function CoversLab() {
  const [selected, setSelected] = useState<Option>(brandOptions[0]);

  return (
    <main className="mx-auto flex max-w-[960px] flex-col gap-8 px-screen py-10 font-sans text-primary">
      <header className="flex flex-col gap-2">
        <h1 className="text-title">Capas do perfil</h1>
        <p className="text-body text-text-2">Escolha uma capa: a prévia do topo do perfil troca para ela. Visível só com NEXT_PUBLIC_PALETTE_SWITCHER=true.</p>
      </header>

      <div className="flex flex-col gap-2">
        <span className="text-secondary text-text-2">Prévia · {selected.label}</span>
        <div
          data-palette={selected.palette}
          style={scope}
          className="w-full max-w-[440px] overflow-hidden rounded-hero bg-bg pb-5 text-primary"
        >
          <ProfileTop profile={{ ...profile, brandColor: selected.brandColor }} coverStyle={selected.cover} onShare={() => {}} />
        </div>
      </div>

      {groups.map((g) => (
        <section key={g.id} className="flex flex-col gap-4">
          <h2 className="text-section">{g.name}</h2>
          <ul className="grid grid-cols-4 gap-3">
            {g.options.map((o) => {
              const active = o.id === selected.id;
              return (
                <li key={o.id} className="min-w-0">
                  <button type="button" aria-pressed={active} onClick={() => setSelected(o)} className="flex w-full flex-col gap-2 text-left">
                    <span
                      data-palette={o.palette}
                      style={scope}
                      className="relative block h-20 w-full overflow-hidden rounded-card bg-surface-tint"
                    >
                      <Cover cover={resolveCover(o.cover, o.brandColor)} />
                      {active && (
                        <span className="absolute right-2 top-2 flex size-6 items-center justify-center rounded-full bg-primary text-bg">
                          <CheckIcon size={16} weight="bold" aria-hidden="true" />
                        </span>
                      )}
                    </span>
                    <span className="truncate text-secondary text-primary">{o.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </main>
  );
}
