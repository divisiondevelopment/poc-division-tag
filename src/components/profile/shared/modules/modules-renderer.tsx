import type { ComponentType } from "react";
import type { ProfileModule } from "@/types";
import { visibleModules } from "./content";

type Of<T extends ProfileModule["type"]> = Extract<ProfileModule, { type: T }>;

/** Cada estilo entrega a sua "pele" para cada tipo de módulo; os dados e o comportamento são comuns. */
export type ModuleSkin = {
  featured: ComponentType<{ module: Of<"featured"> }>;
  gallery: ComponentType<{ module: Of<"gallery"> }>;
  faq: ComponentType<{ module: Of<"faq"> }>;
  videos: ComponentType<{ module: Of<"videos"> }>;
  map: ComponentType<{ module: Of<"map"> }>;
};

export function ProfileModules({ modules, skin }: { modules?: ProfileModule[]; skin: ModuleSkin }) {
  return (
    <>
      {visibleModules(modules).map((m, i) => {
        switch (m.type) {
          case "featured":
            return <skin.featured key={i} module={m} />;
          case "gallery":
            return <skin.gallery key={i} module={m} />;
          case "faq":
            return <skin.faq key={i} module={m} />;
          case "videos":
            return <skin.videos key={i} module={m} />;
          case "map":
            return <skin.map key={i} module={m} />;
        }
      })}
    </>
  );
}
