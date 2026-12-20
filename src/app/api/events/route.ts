type Payload = { event?: string; recipients?: unknown; [key: string]: unknown };

function recipientsOf(payload: Payload): string[] | null {
  const r = payload.recipients;
  if (!Array.isArray(r) || r.length === 0 || r.length > 50) return null;
  return r.every((x) => typeof x === "string" && x.length > 0 && x.length <= 64) ? (r as string[]) : null;
}

export async function POST(request: Request) {
  let payload: Payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  // "envio" (Trocar contato): uma requisição com N destinatários, uma linha por destinatário na planilha.
  const isExchange = payload.event === "envio";
  const recipients = isExchange ? recipientsOf(payload) : null;
  if (isExchange && !recipients) return Response.json({ ok: false, reason: "recipients" }, { status: 400 });

  const url = process.env.SHEETS_WEBAPP_URL;
  if (!url) {
    // Só em desenvolvimento o envio sem planilha conta como enviado; em qualquer outro NODE_ENV é erro.
    if (isExchange && process.env.NODE_ENV === "development") {
      console.warn("[events] SHEETS_WEBAPP_URL ausente: envio simulado (só em desenvolvimento)");
      return Response.json({ ok: true, simulated: true, written: recipients!.length });
    }
    return Response.json({ ok: false, reason: "unconfigured" }, { status: 503 });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "follow",
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      console.error("[events] sheets error", res.status, text.slice(0, 300));
      return Response.json({ ok: false }, { status: 502 });
    }
    if (recipients) {
      // sucesso só se a planilha confirmar todas as linhas
      const body = (await res.json().catch(() => null)) as { ok?: boolean; written?: number } | null;
      if (!body?.ok || body.written !== recipients.length) {
        console.error("[events] sheets: gravação incompleta", body);
        return Response.json({ ok: false, reason: "incomplete" }, { status: 502 });
      }
      return Response.json({ ok: true, written: body.written });
    }
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[events] fetch error", err);
    return Response.json({ ok: false }, { status: 502 });
  }
}
