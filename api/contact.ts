/**
 * Vercel function: validates contact form submissions, filters spam, and
 * emails them to info@raptorlabs.co via Resend.
 *
 * Setup (Vercel project settings → Environment Variables):
 *   RESEND_API_KEY   API key from resend.com
 *   CONTACT_FROM     verified sender, e.g. "Raptor Labs <site@raptorlabs.co>"
 *   CONTACT_TO       optional, defaults to info@raptorlabs.co
 * Without RESEND_API_KEY it answers 503 and the page falls back to the visitor's email app.
 *
 * Validation mirrors src/contact-rules.ts. Keep the two in sync.
 */
const SIZES = ["1–10", "11–50", "51–200", "200+"];
const MIN_FILL_MS = 3000;
const MAX_LINKS = 2;
const RATE_LIMIT = 5; // submissions per IP per window, per function instance
const RATE_WINDOW_MS = 10 * 60 * 1000;
const ALLOWED_HOSTS = ["raptorlabs.co", "www.raptorlabs.co"];

const EMAIL_RE = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;
const URL_RE = /(https?:\/\/|www\.)\S+/gi;
const HAS_URL = /(https?:\/\/|www\.)\S+/i;
const DOMAIN_RE = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i;
const SPAM_WORDS = /\b(viagra|casino|crypto ?airdrop|seo services|backlinks?|guest post|loan offer|bitcoin investment)\b/i;

const hits = new Map<string, number[]>();

type Data = Record<"name" | "email" | "phone" | "company" | "website" | "size" | "message", string>;

function validate(d: Data) {
  const errors: Partial<Data> = {};
  if (!d.name || d.name.length < 2 || d.name.length > 120 || !/\p{L}/u.test(d.name) || HAS_URL.test(d.name))
    errors.name = "Please enter a valid name.";
  if (!EMAIL_RE.test(d.email) || d.email.length > 200) errors.email = "Please enter a valid email address.";
  if (d.phone) {
    const digits = d.phone.replace(/\D/g, "").length;
    if (!/^[+\d\s().-]+$/.test(d.phone) || digits < 7 || digits > 15) errors.phone = "Please enter a valid phone number.";
  }
  if (!d.company || d.company.length > 160) errors.company = "Please enter your company name.";
  if (d.website && !DOMAIN_RE.test(d.website)) errors.website = "Please enter a valid website.";
  if (d.size && !SIZES.includes(d.size)) errors.size = "Please choose a company size.";
  if (d.message.length < 10 || d.message.length > 4000) errors.message = "Please write between 10 and 4,000 characters.";
  else if ((d.message.match(URL_RE)?.length ?? 0) > MAX_LINKS) errors.message = `Please include no more than ${MAX_LINKS} links.`;
  return errors;
}

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_LIMIT;
}

function allowedOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true; // some privacy tools strip it; other checks still apply
  try {
    const host = new URL(origin).hostname;
    return ALLOWED_HOSTS.includes(host) || host.endsWith(".vercel.app") || host === "localhost";
  } catch {
    return false;
  }
}

const escape = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Looks like success to the sender, sends nothing. */
const silentDrop = () => Response.json({ ok: true });

export async function POST(request: Request): Promise<Response> {
  if (!allowedOrigin(request)) return Response.json({ error: "forbidden" }, { status: 403 });
  if (!request.headers.get("content-type")?.includes("application/json"))
    return Response.json({ error: "unsupported" }, { status: 415 });
  if (Number(request.headers.get("content-length") ?? 0) > 20_000)
    return Response.json({ error: "too_large" }, { status: 413 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) return Response.json({ error: "rate_limited" }, { status: 429 });

  let raw: Record<string, unknown>;
  try {
    raw = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "bad_json" }, { status: 400 });
  }

  // Spam traps: honeypot filled, or submitted faster than a person could type.
  if (raw.fax || Number(raw.elapsed ?? 0) < MIN_FILL_MS) return silentDrop();

  const data = {} as Data;
  for (const key of ["name", "email", "phone", "company", "website", "size", "message"] as const)
    data[key] = String(raw[key] ?? "").trim().slice(0, 4000);
  const diagnostic = Boolean(raw.diagnostic);

  const errors = validate(data);
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 422 });

  if (SPAM_WORDS.test(`${data.message} ${data.company}`)) return silentDrop();

  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ error: "not_configured" }, { status: 503 });

  const rows: [string, string][] = [
    ["Name", data.name],
    ["Work email", data.email],
    ["Phone", data.phone || "—"],
    ["Company", data.company],
    ["Website", data.website || "—"],
    ["Company size", data.size || "—"],
    ["Free AI diagnostic", diagnostic ? "Yes" : "No"],
  ];
  const html =
    `<table cellpadding="6">${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${escape(v)}</td></tr>`).join("")}</table>` +
    `<p><b>Why they'd like to meet</b></p><p style="white-space:pre-wrap">${escape(data.message)}</p>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nWhy they'd like to meet:\n${data.message}`;

  const response = await fetch("https://api.resend.com/emails", {
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Raptor Labs <onboarding@resend.dev>",
      html,
      reply_to: data.email,
      subject: `Meeting request: ${data.name.replace(/[\r\n]/g, " ")} (${data.company.replace(/[\r\n]/g, " ")})`,
      text,
      to: [process.env.CONTACT_TO ?? "info@raptorlabs.co"],
    }),
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    method: "POST",
  });

  if (!response.ok) return Response.json({ error: "send_failed" }, { status: 502 });
  return Response.json({ ok: true });
}
