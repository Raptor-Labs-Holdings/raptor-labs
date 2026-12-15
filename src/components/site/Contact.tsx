import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { CheckCircle2, Mail } from "lucide-react";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact-schema";
import { Reveal } from "./Reveal";

const field = "w-full rounded-md border border-border bg-transparent px-4 py-3 type-body text-foreground placeholder:text-muted-foreground/60 outline-hidden transition-colors focus:border-primary-glow";

export function Contact() {
  const send = useServerFn(submitContact);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const m = useMutation({
    mutationFn: send,
    onSuccess: (r) => (r.ok ? setDone(true) : setErrors({ form: "Something went wrong. Please try again or email info@raptorlabs.co." })),
    onError: () => setErrors({ form: "Something went wrong. Please try again or email info@raptorlabs.co." }),
  });

  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden border-t border-border bg-surface py-28">
      <div className="relative mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[1fr_1.6fr]">
        <Reveal className="flex flex-col lg:pr-8">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 className="mt-3 type-section-title">Get in touch with us</h2>
            <p className="mt-4 type-body-large text-muted-foreground">Tell us about your business, what you'd like to change, and start an AI Diagnostic.</p>
          </div>
          <a href="mailto:info@raptorlabs.co" className="mt-6 inline-flex items-center gap-3 type-body-large text-foreground hover:text-lavender"><Mail className="size-5 text-primary-glow" /> info@raptorlabs.co</a>
        </Reveal>
        <Reveal delay={0.1} className="lg:border-l lg:border-border lg:pl-12">
          {done ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <CheckCircle2 className="size-14 text-primary-glow" />
              <h3 className="mt-5 type-card-title">Thank you, we've got it.</h3>
              <p className="mt-2 text-muted-foreground">A member from Raptor Labs will be in touch within 24 hours.</p>
            </div>
          ) : (
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                const raw = Object.fromEntries(fd.entries());
                const parsed = contactSchema.safeParse({ ...raw, consent: fd.get("consent") === "on" });
                if (!parsed.success) {
                  const errs: Record<string, string> = {};
                  for (const iss of parsed.error.issues) { const k = String(iss.path[0]); errs[k] ??= iss.message; }
                  setErrors(errs);
                  return;
                }
                setErrors({});
                m.mutate({ data: parsed.data });
              }}
              className="grid gap-5 sm:grid-cols-2"
            >
              {([
                ["name", "Name", "text", "Jane Smith", "name"],
                ["phone", "Phone number", "tel", "(555) 123-4567", "tel"],
                ["email", "Work email", "email", "jane@company.com", "email"],
                ["business", "Business", "text", "Company name", "organization"],
              ] as const).map(([n, l, t, p, ac]) => (
                <div key={n}>
                  <label htmlFor={n} className="mb-2 block type-small font-medium">{l}{n === "name" || n === "email" ? " *" : ""}</label>
                  <input id={n} name={n} type={t} placeholder={p} autoComplete={ac} className={field} aria-invalid={!!errors[n]} />
                  {errors[n] && <p className="mt-1 type-caption text-destructive">{errors[n]}</p>}
                </div>
              ))}
              <div className="sm:col-span-2">
                <label htmlFor="description" className="mb-2 block type-small font-medium">Tell us about your business and what you'd like to change *</label>
                <textarea id="description" name="description" rows={5} className={field} aria-invalid={!!errors["description"]} />
                {errors["description"] && <p className="mt-1 type-caption text-destructive">{errors["description"]}</p>}
              </div>
              <input type="text" name="trap" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <div className="sm:col-span-2">
                <label className="flex items-start gap-3 type-small text-muted-foreground">
                  <input type="checkbox" name="consent" className="mt-0.5 size-4 accent-primary" />
                  <span>I agree that Raptor Labs may use these details to respond to my enquiry, as described in the <Link to="/privacy" className="text-lavender underline underline-offset-2">Privacy Policy</Link>.</span>
                </label>
                {errors["consent"] && <p className="mt-1 type-caption text-destructive">{errors["consent"]}</p>}
              </div>
              {errors["form"] && <p className="type-small text-destructive sm:col-span-2">{errors["form"]}</p>}
              <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="type-small text-muted-foreground">A member from Raptor Labs will be in touch within 24 hours.</p>
                <button type="submit" disabled={m.isPending} className="rounded-full bg-primary px-8 py-3.5 type-small font-medium text-primary-foreground transition hover:bg-primary-glow disabled:opacity-60">
                  {m.isPending ? "Sending…" : "Send message"}
                </button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
