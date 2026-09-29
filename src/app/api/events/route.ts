export async function POST(request: Request) {
  const url = process.env.SHEETS_WEBAPP_URL;
  if (!url) {
    return Response.json({ ok: false, reason: "unconfigured" }, { status: 503 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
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
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[events] fetch error", err);
    return Response.json({ ok: false }, { status: 502 });
  }
}
