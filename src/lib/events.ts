export type EventName = "scan" | "envio" | "pulou";

export type EventPayload = {
  id: string;
  at: string;
  event: EventName;
  visitorId: string;
  name?: string;
  whatsapp?: string;
};

const VISITOR_KEY = "visitor-id";
const SCAN_KEY = "event-scan";

function visitorId(): string {
  const existing = localStorage.getItem(VISITOR_KEY);
  if (existing) return existing;
  const id = crypto.randomUUID();
  localStorage.setItem(VISITOR_KEY, id);
  return id;
}

export async function postEvent(payload: EventPayload): Promise<boolean> {
  try {
    const res = await fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function trackEvent(
  event: EventName,
  fields?: { name?: string; whatsapp?: string },
): Promise<void> {
  if (event === "scan") {
    if (sessionStorage.getItem(SCAN_KEY)) return;
    sessionStorage.setItem(SCAN_KEY, "1");
  }

  const payload: EventPayload = {
    id: crypto.randomUUID(),
    at: new Date().toISOString(),
    event,
    visitorId: visitorId(),
    name: fields?.name,
    whatsapp: fields?.whatsapp,
  };

  await postEvent(payload);
}
