type Enquiry = Record<
  "name" | "phone" | "service" | "city" | "plan" | "message",
  string
>;

const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

/** Forwards an enquiry to CONTACT_WEBHOOK_URL (CRM, Zapier, Google Sheet, etc.). */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const enquiry: Enquiry = {
    name: text(body?.name, 100),
    phone: text(body?.phone, 20),
    service: text(body?.service, 60),
    city: text(body?.city, 60),
    plan: text(body?.plan, 20),
    message: text(body?.message, 2000),
  };

  if (!enquiry.name || !enquiry.phone || !enquiry.service || !enquiry.city) {
    return Response.json({ error: "Missing details" }, { status: 400 });
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) {
    console.error("CONTACT_WEBHOOK_URL is not set, so the enquiry was not sent.");
    return Response.json({ error: "Not configured" }, { status: 503 });
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(enquiry),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Webhook returned ${response.status}`);
  } catch (error) {
    console.error("Could not forward the enquiry:", error);
    return Response.json({ error: "Could not send" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
