"use client";

import { useEffect } from "react";
import { flushEvents, trackEvent } from "@/lib/events";

export function EventTracker() {
  useEffect(() => {
    void (async () => {
      await flushEvents();
      if (new URLSearchParams(window.location.search).get("v") !== "1") return;
      await trackEvent("scan");
    })();
  }, []);

  return null;
}
