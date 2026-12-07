import { EMAIL } from "@/site-config";

// TODO before launch: fill in the effective date, governing-law state and
// mailing address, and have counsel review this page.
const EFFECTIVE_DATE = "[Month Day, 2026]";
const GOVERNING_STATE = "[State]";
const MAILING_ADDRESS = "[Mailing address]";

export function TermsPage() {
  const mail = <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;
  return (
    <article className="rl-legal">
      <div className="rl-wrap rl-legal__inner">
        <header className="rl-legal__head">
          <h1 className="rl-stalls__title">Terms of Service</h1>
          <p className="rl-legal__date">Effective date: {EFFECTIVE_DATE}</p>
        </header>
        <div className="rl-legal__body">
          <p>
            These Terms of Service (&ldquo;Terms&rdquo;) govern your use of raptorlabs.co (the
            &ldquo;site&rdquo;), operated by Raptor Labs Holdings LLC (&ldquo;Raptor Labs,&rdquo;
            &ldquo;we,&rdquo; &ldquo;us&rdquo;). By using the site, you agree to these Terms. If you do
            not agree, please do not use the site.
          </p>

          <h2>The site and our services</h2>
          <p>
            The site describes our services and lets you contact us. Information on the site is
            general and provided for informational purposes only. It is not professional, legal,
            financial, medical or technical advice for your situation. Any services we provide,
            including the free AI diagnostic, are governed by a separate written agreement between you
            and Raptor Labs, which controls if it conflicts with these Terms.
          </p>
          <p>
            Contacting us through the site does not create a client relationship or obligate either of
            us to enter into one.
          </p>

          <h2>Using the site</h2>
          <p>You agree not to:</p>
          <ul>
            <li>use the site in a way that breaks any law or regulation;</li>
            <li>send spam, malware, or false or misleading information through our contact form;</li>
            <li>
              try to gain unauthorized access to the site or the systems behind it, or interfere with
              how it works;
            </li>
            <li>scrape, copy or reproduce the site&apos;s content at scale without our permission.</li>
          </ul>

          <h2>Intellectual property</h2>
          <p>
            The site and its content, including text, graphics, logos, video and code, are owned by
            Raptor Labs or its licensors and protected by intellectual property laws. You may view and
            share pages from the site for your own non-commercial use. Any other use needs our written
            permission. &ldquo;Raptor Labs&rdquo; and the Raptor Labs logo are our trademarks.
          </p>

          <h2>Information you send us</h2>
          <p>
            When you contact us, you confirm that the information you provide is accurate and that you
            are allowed to share it. Please do not send confidential or sensitive information through
            the contact form. We handle what you send as described in our{" "}
            <a href="/privacy">Privacy Policy</a>.
          </p>

          <h2>Links to other sites</h2>
          <p>
            The site may link to websites we do not control. We are not responsible for their content
            or practices, and a link does not mean we endorse them.
          </p>

          <h2>Disclaimers</h2>
          <p>
            The site is provided &ldquo;as is&rdquo; and &ldquo;as available.&rdquo; To the fullest
            extent the law allows, we disclaim all warranties, express or implied, including
            warranties of merchantability, fitness for a particular purpose and non-infringement. We
            do not promise that the site will be uninterrupted, error-free or free of harmful
            components, or that its content is complete or current. Statistics and third-party figures
            on the site are cited from their sources and may change.
          </p>

          <h2>Limitation of liability</h2>
          <p>
            To the fullest extent the law allows, Raptor Labs will not be liable for any indirect,
            incidental, special, consequential or punitive damages, or for lost profits, revenue or
            data, arising from your use of the site. Our total liability for any claim relating to the
            site will not exceed one hundred U.S. dollars (US$100). Some jurisdictions do not allow
            these limits, so they may not apply to you.
          </p>

          <h2>Indemnity</h2>
          <p>
            You agree to defend and indemnify Raptor Labs against claims, losses and expenses,
            including reasonable legal fees, arising from your misuse of the site or your breach of
            these Terms.
          </p>

          <h2>Governing law</h2>
          <p>
            These Terms are governed by the laws of the State of {GOVERNING_STATE}, without regard to
            its conflict-of-law rules. Any dispute relating to the site will be brought in the state
            or federal courts located in {GOVERNING_STATE}, and you consent to their jurisdiction.
          </p>

          <h2>Changes to these Terms</h2>
          <p>
            We may update these Terms from time to time. When we do, we will change the effective
            date at the top of this page. Continuing to use the site after an update means you accept
            the new Terms.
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
