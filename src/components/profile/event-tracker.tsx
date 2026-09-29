"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/events";

export function EventTracker() {
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("v") !== "1") return;
    void trackEvent("scan");
  }, []);

  return null;
}
