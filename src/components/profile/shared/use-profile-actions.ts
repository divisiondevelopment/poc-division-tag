"use client";

import { useState } from "react";
import type { UserProfile } from "@/types";
import { buildVCard } from "@/components/profile/shared/format";

/** Handlers comuns aos estilos: salvar (vCard), trocar (overlay) e compartilhar. */
export async function shareProfile(profile: Pick<UserProfile, "name" | "role" | "company">) {
  const url = window.location.href;
  if (typeof navigator.share === "function") {
    try {
      await navigator.share({
        title: profile.name,
        text: `${profile.role}${profile.company ? ` · ${profile.company}` : ""}`,
        url,
      });
    } catch {
      // dismissed by user — no action needed
    }
  } else {
    await navigator.clipboard.writeText(url).catch(() => {});
  }
}

export function useProfileActions(profile: UserProfile) {
  const [showExchange, setShowExchange] = useState(false);

  function saveContact() {
    const blob = new Blob([buildVCard(profile)], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${profile.name.replace(/\s+/g, "_")}.vcf`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return {
    showExchange,
    openExchange: () => setShowExchange(true),
    closeExchange: () => setShowExchange(false),
    saveContact,
    share: () => shareProfile(profile),
  };
}
