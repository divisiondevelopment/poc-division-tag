export type EventName = "scan" | "envio" | "pulou" | "lista";

export type EventPayload = {
  id: string;
  at: string;
  event: EventName;
  visitorId: string;
  page?: string;
  name?: string;
  company?: string;
  whatsapp?: string;
  email?: string;
  /** "envio": páginas que recebem o contato (uma linha na planilha por destinatário). */
  recipients?: string[];
  /** Slug do evento (Modo Evento); vazio fora dele. */
  eventSlug?: string;
};

const VISITOR_KEY = "visitor-id";
const SCAN_KEY = "event-scan";
const QUEUE_KEY = "event-queue";

export function applySend(queue: EventPayload[], item: EventPayload, ok: boolean): EventPayload[] {
  if (ok) return queue.filter((row) => row.id !== item.id);
  if (queue.some((row) => row.id === item.id)) return queue;
  return [...queue, item];
}

function readQueue(): EventPayload[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(QUEUE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeQueue(queue: EventPayload[]) {
  localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
}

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
  fields?: { page?: string; name?: string; company?: string; whatsapp?: string; email?: string },
): Promise<void> {
  const scanKey = fields?.page ? `${SCAN_KEY}:${fields.page}` : SCAN_KEY;
  if (event === "scan") {
    if (sessionStorage.getItem(scanKey)) return;
    sessionStorage.setItem(scanKey, "1");
  }

  const payload: EventPayload = {
    id: crypto.randomUUID(),
    at: new Date().toISOString(),
    event,
    visitorId: visitorId(),
    page: fields?.page,
    name: fields?.name,
    company: fields?.company,
    whatsapp: fields?.whatsapp,
    email: fields?.email,
  };

  const ok = await postEvent(payload);
  writeQueue(applySend(readQueue(), payload, ok));
}

export async function flushEvents(): Promise<void> {
  let queue = readQueue();
  for (const item of [...queue]) {
    const ok = await postEvent(item);
    queue = applySend(queue, item, ok);
    writeQueue(queue);
  }
}

/**
 * Envio do "Trocar contato": uma única requisição com todos os destinatários. A API grava uma linha por destinatário
 * e só responde ok se todas forem gravadas; qualquer falha devolve false (nada é considerado enviado, sem fila: a
 * pessoa tenta de novo com os dados preservados). O `id` se repete nas tentativas, então a planilha ignora linhas já gravadas.
 */
export async function sendExchange(fields: {
  id: string;
  recipients: string[];
  name: string;
  company?: string;
  whatsapp?: string;
  email?: string;
  eventSlug?: string;
}): Promise<boolean> {
  const payload: EventPayload = { at: new Date().toISOString(), event: "envio", visitorId: visitorId(), ...fields };
  try {
    const res = await fetch("/api/events", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    return res.ok;
  } catch {
    return false;
  }
}
