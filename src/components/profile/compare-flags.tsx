"use client";

import { useEffect } from "react";

/** TEMP (comparação visual): ?avatar=circle e ?plate=deep viram data-attributes no <html>; o CSS reage por variantes arbitrárias. Lê só no client, depois da hidratação. */
export function CompareFlags() {
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const root = document.documentElement;
    if (q.get("avatar") === "circle") root.dataset.avatar = "circle";
    if (q.get("plate") === "deep") root.dataset.plate = "deep";
  }, []);
  return null;
}
