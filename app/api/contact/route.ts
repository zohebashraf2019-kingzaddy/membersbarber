import { NextResponse } from "next/server";
import { business } from "@/data/business";
import { contactSchema, fieldErrors } from "@/lib/contact";

const WINDOW = 10 * 60_000;
const LIMIT = 4;
/** Per server instance. Enough to slow a simple bot; add a shared store if spam becomes a problem. */
const hits = new Map<string, number[]>();

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "invalid" }, { status: 400 });

  // Spam traps: a hidden field people never see, and a form sent faster than anyone can type.
  if (body.website || !(Number(body.elapsed) > 2500)) return NextResponse.json({ error: "rejected" }, { status: 400 });

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "invalid", fields: fieldErrors(parsed.error) }, { status: 422 });

  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !from) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= LIMIT) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  if (hits.size > 5000) hits.clear();
  hits.set(ip, [...recent, now]);

  const d = parsed.data;
  const rows = [["Name", d.name], ["Email", d.email], ["Phone", d.phone || "Not given"], ["Inquiry", d.type]];
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [process.env.CONTACT_TO_EMAIL || business.email],
        reply_to: d.email,
        subject: `${d.type} from ${d.name.replace(/[\r\n]+/g, " ")}`,
        text: `${rows.map((r) => r.join(": ")).join("\n")}\n\n${d.message}`,
        html: `${rows.map(([k, v]) => `<p><b>${k}:</b> ${esc(v)}</p>`).join("")}<p style="white-space:pre-wrap">${esc(d.message)}</p>`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}`);
  } catch (e) {
    console.error("Contact form delivery failed:", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
