/**
 * Contact form rules. api/contact.ts repeats the same checks on the server
 * (kept separate so the Vercel function has no cross-folder imports).
 */
export const SIZES = ["1–10", "11–50", "51–200", "200+"] as const;
export const MIN_FILL_MS = 3000; // faster than this is almost certainly a bot
export const MAX_LINKS = 2;

export type ContactField = "name" | "email" | "phone" | "company" | "website" | "size" | "message";
export type ContactData = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;
const URL_RE = /(https?:\/\/|www\.)\S+/gi;
const HAS_URL = /(https?:\/\/|www\.)\S+/i;
const DOMAIN_RE = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i;

export function validateField(field: ContactField, raw: string): string | undefined {
  const value = raw.trim();
  switch (field) {
    case "name":
      if (!value) return "Please enter your full name.";
      if (value.length < 2 || !/\p{L}/u.test(value)) return "Please enter a valid name.";
      if (HAS_URL.test(value)) return "Names can't contain links.";
      return value.length > 120 ? "Please keep this under 120 characters." : undefined;
    case "email":
      if (!value) return "Please enter your work email.";
      return EMAIL_RE.test(value) && value.length <= 200 ? undefined : "Please enter a valid email address, like name@company.com.";
    case "phone": {
      if (!value) return undefined;
      const digits = value.replace(/\D/g, "").length;
      return /^[+\d\s().-]+$/.test(value) && digits >= 7 && digits <= 15
        ? undefined
        : "Please enter a valid phone number, or leave it blank.";
    }
    case "company":
      if (!value) return "Please enter your company name.";
      return value.length > 160 ? "Please keep this under 160 characters." : undefined;
    case "website":
      if (!value) return undefined;
      return DOMAIN_RE.test(value) ? undefined : "Please enter a website like company.com, or leave it blank.";
    case "size":
      return !value || (SIZES as readonly string[]).includes(value) ? undefined : "Please choose a company size.";
    case "message": {
      if (!value) return "Please tell us a little about why you'd like to meet.";
      if (value.length < 10) return "A few more words would help, at least 10 characters.";
      if (value.length > 4000) return "Please keep this under 4,000 characters.";
      const links = value.match(URL_RE)?.length ?? 0;
      return links > MAX_LINKS ? `Please include no more than ${MAX_LINKS} links.` : undefined;
    }
  }
}

export function validateAll(data: ContactData): ContactErrors {
  const errors: ContactErrors = {};
  for (const field of Object.keys(data) as ContactField[]) {
    const error = validateField(field, data[field]);
    if (error) errors[field] = error;
  }
  return errors;
}
