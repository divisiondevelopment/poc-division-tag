"use client";

import { useEffect } from "react";
import { flushEvents, trackEvent } from "@/lib/events";

export function EventTracker({ page }: { page: string }) {
  useEffect(() => {
    void (async () => {
      await flushEvents();
      if (new URLSearchParams(window.location.search).get("v") !== "1") return;
      await trackEvent("scan", { page });
    })();
  }, [page]);

  return null;
}
