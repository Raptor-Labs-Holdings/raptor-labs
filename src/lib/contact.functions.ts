import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact-schema";

// Enquiries are emailed to the owner through Resend. If a Supabase project is also
// configured (SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY), each enquiry is saved to
// `contact_submissions` too. The form reports success when at least one of the two worked.
//
// Server env vars (set in Vercel):
//   RESEND_API_KEY      Resend API key
//   CONTACT_TO_EMAIL    where enquiries go (comma-separated for several)
//   CONTACT_FROM_EMAIL  verified sender, e.g. "Raptor Labs <website@raptorlabs.co>"
//   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY  optional, to keep a copy in the database

type Enquiry = {
  id: string;
  name: string;
  email: string;
  phone: string;
  business: string;
  description: string;
};

async function emailOwner(e: Enquiry): Promise<boolean> {
  const apiKey = process.env["RESEND_API_KEY"];
  const to = process.env["CONTACT_TO_EMAIL"];
  const from = process.env["CONTACT_FROM_EMAIL"];
  if (!apiKey || !to || !from) {
    console.error("contact email skipped: RESEND_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL is not set");
    return false;
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `contact-${e.id}`,
      },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()).filter(Boolean),
        reply_to: [e.email],
        subject: "New Raptor Labs website enquiry",
        text: `Name: ${e.name}\nEmail: ${e.email}\nPhone: ${e.phone || "-"}\nBusiness: ${e.business || "-"}\n\n${e.description}`,
      }),
    });
    if (!res.ok) {
      console.error("contact email failed", res.status, await res.text());
      return false;
    }
    return true;
  } catch (err) {
    console.error("contact email failed", err instanceof Error ? err.message : err);
    return false;
  }
}

async function saveEnquiry(e: Enquiry): Promise<boolean> {
  if (!process.env["SUPABASE_URL"] || !process.env["SUPABASE_SERVICE_ROLE_KEY"]) return false;
  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id: e.id,
      name: e.name,
      email: e.email,
      description: e.description,
      phone: e.phone || null,
      business: e.business || null,
    });
    if (error) {
      console.error("contact insert failed", error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.error("contact insert failed", err instanceof Error ? err.message : err);
    return false;
  }
}

export const submitContact = createServerFn({ method: "POST" })
  .validator((d: unknown) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { name, phone, email, business, description, trap } = data;
    // Honeypot filled in: a bot. Pretend it worked and drop it.
    if (trap) return { ok: true };

    const enquiry: Enquiry = { id: crypto.randomUUID(), name, email, phone, business, description };
    const [emailed, saved] = await Promise.all([emailOwner(enquiry), saveEnquiry(enquiry)]);
    return { ok: emailed || saved };
  });
