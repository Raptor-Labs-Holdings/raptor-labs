import { EMAIL } from "@/site-config";

// TODO before launch: fill in the effective date and mailing address. If the
// analytics tool changes from Vercel Web Analytics, update that paragraph.
const EFFECTIVE_DATE = "[Month Day, 2026]";
const MAILING_ADDRESS = "[Mailing address]";

export function PrivacyPage() {
  const mail = <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;
  return (
    <article className="rl-legal">
      <div className="rl-wrap rl-legal__inner">
        <header className="rl-legal__head">
          <h1 className="rl-stalls__title">Privacy Policy</h1>
          <p className="rl-legal__date">Effective date: {EFFECTIVE_DATE}</p>
        </header>
        <div className="rl-legal__body">
          <p>
            Raptor Labs Holdings LLC (&ldquo;Raptor Labs,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;)
            operates raptorlabs.co. This policy explains what information we collect through the
            site, how we use it, and the choices you have.
          </p>

          <h2>Information we collect</h2>
          <p>
            <strong>Information you give us.</strong> When you fill out our contact form, we collect
            your name, work email, phone number (if provided), company name, company website, company
            size, and anything you write in your message.
          </p>
          <p>
            <strong>Information collected automatically.</strong> Like most websites, we may collect
            basic technical information when you visit, such as your browser type, device, pages
            viewed, and approximate location based on your IP address. With your permission, we
            collect this through Vercel Web Analytics, provided by Vercel Inc., to understand how the
            site is used. Vercel Web Analytics does not use cookies. It reports visits in aggregate,
            does not store your IP address, and does not track you across other websites. We do not
            load it unless you allow analytics in our cookie banner, and you can withdraw that
            permission at any time.
          </p>

          <p>
            Our contact form also uses basic, automated checks to filter spam, such as whether a
            submission was sent too quickly to be from a person. These checks do not store any extra
            information about you.
          </p>

          <h2>How we use your information</h2>
          <p>
            We use your information to respond to your request and schedule a meeting, to provide the
            services you ask for, including the AI diagnostic, to follow up about our services where
            you have shown interest, and to improve the website and understand how visitors use it. We
            do not use your information for automated decisions that affect you.
          </p>

          <h2>How we share your information</h2>
          <p>
            We do not sell your personal information, and we do not share it for other companies&apos;
            advertising.
          </p>
          <p>
            We share information only with service providers that help us run the site and our
            business, such as website hosting, email, and form tools. They may use it only to provide
            those services to us. We may also disclose information if required by law or to protect
            our rights.
          </p>

          <h2>How long we keep it</h2>
          <p>
            We keep contact form submissions for as long as needed to respond to you and manage any
            business relationship, then delete or anonymize them.
          </p>

          <h2>Your choices and rights</h2>
          <p>
            You can ask us to access, correct, or delete the personal information we hold about you,
            or to stop sending you follow-up emails. Email {mail} and we will respond within 30 days.
            Depending on where you live, including California and other U.S. states with privacy laws,
            you may have additional rights. We will not treat you differently for using them.
          </p>
          <p>
            When you first visit, we ask before loading analytics or setting any non-essential
            cookies. You can change your choice at any time with <strong>Cookie settings</strong> in
            the footer. Most browsers also
            let you block or delete cookies. Blocking them may affect how parts of the site work.
          </p>

          <h2>Security</h2>
          <p>
            We use reasonable safeguards to protect your information. No method of transmission or
            storage is completely secure, so we cannot guarantee absolute security.
          </p>

          <h2>Children</h2>
          <p>
            This site is meant for businesses and is not directed to children under 16. We do not
            knowingly collect information from them.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            We may update this policy from time to time. When we do, we will change the effective date
            at the top of this page.
          </p>

          <p>
            Use of the site is also governed by our <a href="/terms">Terms of Service</a>.
          </p>

          <h2>Contact us</h2>
          <address>
            Raptor Labs Holdings LLC
            <br />
            {MAILING_ADDRESS}
            <br />
            {mail}
          </address>
        </div>
      </div>
    </article>
  );
}
