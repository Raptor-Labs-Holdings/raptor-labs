import { useRef, useState } from "react";
import type { FocusEvent, FormEvent, ReactNode } from "react";

import { MIN_FILL_MS, SIZES, validateAll, validateField } from "@/contact-rules";
import type { ContactData, ContactErrors, ContactField } from "@/contact-rules";
import { EMAIL } from "@/site-config";

type Status = "idle" | "sending" | "sent" | "mailto" | "error" | "limited";

const FIELDS: ContactField[] = ["name", "email", "phone", "company", "website", "size", "message"];

function mailtoFor(data: ContactData, diagnostic: boolean) {
  const subject = `Meeting request from ${data.name}${data.company ? ` (${data.company})` : ""}`;
  const lines = [
    data.message,
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    data.phone && `Phone: ${data.phone}`,
    `Company: ${data.company}`,
    data.website && `Website: ${data.website}`,
    data.size && `Company size: ${data.size}`,
    `Interested in the free AI diagnostic: ${diagnostic ? "Yes" : "No"}`,
  ];
  const body = lines.filter((line, i) => i === 1 || Boolean(line)).join("\n");
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function read(form: HTMLFormElement) {
  const fields = new FormData(form);
  const data = {} as ContactData;
  for (const key of FIELDS) data[key] = String(fields.get(key) ?? "").trim();
  return { data, diagnostic: fields.get("diagnostic") === "yes", trap: String(fields.get("fax") ?? "") };
}

function Field(props: {
  children: ReactNode;
  error?: string;
  label: string;
  name: ContactField;
  optional?: boolean;
}) {
  return (
    <div className={props.error ? "rl-field is-invalid" : "rl-field"}>
      <label className="rl-field__label" htmlFor={`cf-${props.name}`}>
        {props.label}
        {props.optional ? <em>Optional</em> : null}
      </label>
      {props.children}
      {props.error ? (
        <p className="rl-field__error" id={`cf-${props.name}-error`}>
          {props.error}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Contact form. Posts to /api/contact (a Vercel function that emails EMAIL).
 * If that endpoint is not set up, it falls back to the visitor's email app.
 * Spam protection: hidden honeypot field, minimum fill time, link limit,
 * plus the server's own checks and rate limit.
 */
export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const touched = useRef(new Set<ContactField>());
  const startedAt = useRef(Date.now());

  const a11y = (name: ContactField) => ({
    "aria-describedby": errors[name] ? `cf-${name}-error` : undefined,
    "aria-invalid": errors[name] ? true : undefined,
    id: `cf-${name}`,
    name,
    onBlur: (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      touched.current.add(name);
      const error = validateField(name, event.currentTarget.value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    },
    onChange: (event: { currentTarget: { value: string } }) => {
      if (!touched.current.has(name) && !errors[name]) return;
      const error = validateField(name, event.currentTarget.value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    },
  });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const { data, diagnostic, trap } = read(form);

    const found = validateAll(data);
    setErrors(found);
    const first = FIELDS.find((field) => found[field]);
    if (first) {
      form.querySelector<HTMLElement>(`#cf-${first}`)?.focus();
      return;
    }

    const elapsed = Date.now() - startedAt.current;
    // Bots: act as if it worked, send nothing.
    if (trap || elapsed < MIN_FILL_MS) {
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        body: JSON.stringify({ ...data, diagnostic: diagnostic ? "yes" : "", elapsed, fax: trap }),
        headers: { "Content-Type": "application/json" },
        method: "POST",
      });
      if (response.ok) {
        setStatus("sent");
        form.reset();
        return;
      }
      if (response.status === 422) {
        const body = (await response.json().catch(() => ({}))) as { errors?: ContactErrors };
        setErrors(body.errors ?? {});
        setStatus("idle");
        return;
      }
      if (response.status === 429) {
        setStatus("limited");
        return;
      }
      if ([404, 405, 501, 503].includes(response.status)) {
        window.location.href = mailtoFor(data, diagnostic);
        setStatus("mailto");
        return;
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <section aria-labelledby="contact-title" className="rl-contact" id="contact">
      <div className="rl-wrap rl-contact__inner">
        <div className="rl-contact__intro" data-reveal="">
          <h2 className="rl-contact__title" id="contact-title">
            Let&apos;s talk<span className="rl-accent">.</span>
          </h2>
          <p className="rl-lede">
            Tell us a little about your business and why you&apos;d like to meet. A partner will read
            your note and reach out to set up a time.
          </p>
          <p className="rl-contact__alt">
            Prefer email? <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </div>

        {status === "sent" ? (
          <div aria-live="polite" className="rl-contact__done" role="status">
            <span aria-hidden="true" className="rl-contact__done-mark">&#10003;</span>
            <p className="rl-h3">Thanks, we&apos;ve got it.</p>
            <p className="rl-body">A partner will reach out within two business days.</p>
          </div>
        ) : (
          <form className="rl-form" data-reveal="" noValidate onSubmit={onSubmit}>
            <div className="rl-form__row">
              <Field error={errors.name} label="Full name" name="name">
                <input {...a11y("name")} autoComplete="name" maxLength={120} required type="text" />
              </Field>
              <Field error={errors.email} label="Work email" name="email">
                <input {...a11y("email")} autoComplete="email" inputMode="email" maxLength={200} required type="email" />
              </Field>
            </div>
            <div className="rl-form__row">
              <Field error={errors.phone} label="Phone number" name="phone" optional>
                <input {...a11y("phone")} autoComplete="tel" inputMode="tel" maxLength={30} type="tel" />
              </Field>
              <Field error={errors.company} label="Company name" name="company">
                <input {...a11y("company")} autoComplete="organization" maxLength={160} required type="text" />
              </Field>
            </div>
            <div className="rl-form__row">
              <Field error={errors.website} label="Company website" name="website" optional>
                <input
                  {...a11y("website")}
                  autoCapitalize="none"
                  autoComplete="url"
                  inputMode="url"
                  maxLength={200}
                  placeholder="company.com"
                  type="text"
                />
              </Field>
              <Field error={errors.size} label="Company size" name="size">
                <span className="rl-select">
                  <select {...a11y("size")} defaultValue="">
                    <option disabled value="">
                      Select
                    </option>
                    {SIZES.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </span>
              </Field>
            </div>
            <Field error={errors.message} label="Why would you like to meet?" name="message">
              <textarea
                {...a11y("message")}
                maxLength={4000}
                placeholder="A few lines is enough. What is slowing your team down, or where do you think AI could help?"
                required
                rows={5}
              />
            </Field>
            <label className="rl-check">
              <input name="diagnostic" type="checkbox" value="yes" />
              <span aria-hidden="true" className="rl-check__box" />
              <span>I&apos;m interested in the free AI diagnostic</span>
            </label>
            {/* Honeypot: hidden from people, filled in by bots. */}
            <div aria-hidden="true" className="rl-form__trap">
              <label htmlFor="cf-fax">Fax</label>
              <input autoComplete="off" id="cf-fax" name="fax" tabIndex={-1} type="text" />
            </div>

            <div aria-live="polite">
              {errorCount > 1 ? (
                <p className="rl-form__error">Please fix the {errorCount} highlighted fields.</p>
              ) : null}
              {status === "mailto" ? (
                <p className="rl-form__note">
                  Your email app should open with the message ready to send. If it did not, email{" "}
                  {EMAIL}.
                </p>
              ) : null}
              {status === "limited" ? (
                <p className="rl-form__error">
                  We&apos;ve received several messages from you already. Please wait a few minutes,
                  or email {EMAIL}.
                </p>
              ) : null}
              {status === "error" ? (
                <p className="rl-form__error">
                  Something went wrong sending your note. Please try again or email {EMAIL}.
                </p>
              ) : null}
            </div>

            <div className="rl-form__foot">
              {/* Keep focus in the field on mousedown: a blur-time error message would
                  otherwise push this button down mid-click and swallow the submit. */}
              <button
                className="rl-send"
                disabled={status === "sending"}
                onMouseDown={(event) => event.preventDefault()}
                type="submit"
              >
                <span aria-hidden="true" className="rl-send__fill" />
                <span className="rl-send__label">
                  {status === "sending" ? "Sending…" : "Request a meeting"}
                </span>
              </button>
              <p className="rl-form__consent">
                By submitting this form, you agree to our <a href="/privacy">Privacy Policy</a>.
                We&apos;ll only use your information to respond to your request.
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
