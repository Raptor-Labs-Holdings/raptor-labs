import { Link } from "@tanstack/react-router";

const Analytics = () => (
  <>
    <p>We use Lovable's visitor analytics to understand how our site is used. It uses no cookies, stores nothing on your device, doesn't keep IP addresses and doesn't identify visitors. Lovable collects this data for us. <a href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">Lovable's privacy policy</a> explains how it handles it.</p>
    <p>It records the pages visited, where visitors came from, their country, browser, operating system and device type, how long they stay, how fast pages load, errors, and clicks. Detailed data is kept for 90 days and daily summaries for a year.</p>
    <p>Where we ask first, we record clicks only after you accept. Elsewhere, we record them until you say no. If your browser sends a Global Privacy Control signal, we never record them. Your choice is saved in your browser for 6 months after you reject and 12 months after you accept.</p>
    <p>We count basic visit statistics for every visitor, whatever you choose on our cookie banner: pages visited, time on page, page speed and errors. This uses no cookies and doesn't identify you.</p>
    <p>Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.</p>
  </>
);

export function PrivacyContent() {
  return (
    <>
      <p>Raptor Labs ("Raptor Labs", "we", "us") respects your privacy. This policy explains what personal information we collect through raptorlabs.co, how we use it, and the choices you have.</p>
      <h2>Information you give us</h2>
      <p>When you use our contact form we collect your name, email address, phone number (optional), business name (optional) and the description you write. You may also email us at <a href="mailto:info@raptorlabs.co">info@raptorlabs.co</a>.</p>
      <h2>How we use it</h2>
      <ul>
        <li>To respond to your enquiry and arrange an AI Diagnostic or other conversation you ask for.</li>
        <li>To keep a record of our communications with you.</li>
        <li>To improve our website and services.</li>
      </ul>
      <p>We rely on your consent and our legitimate interest in responding to business enquiries. We do not sell your personal information, and we do not use it for automated decision-making.</p>
      <h2>Website analytics and cookies</h2>
      <Analytics />
      <p>Your cookie choice itself is saved in your browser's local storage. See our <Link to="/cookies">Cookie Policy</Link> for details.</p>
      <h2>Who we share it with</h2>
      <p>We use trusted service providers to host our website, store form submissions and send notifications. They process data only on our instructions. We may disclose information if required by law.</p>
      <h2>How long we keep it</h2>
      <p>We keep enquiry details for as long as needed to respond and manage our relationship with you, and no longer than 24 months after our last contact unless the law requires otherwise.</p>
      <h2>Your rights</h2>
      <p>Depending on where you live, you may have the right to access, correct, delete or receive a copy of your personal information, to object to or restrict its use, and to withdraw consent at any time. To make a request, email <a href="mailto:info@raptorlabs.co">info@raptorlabs.co</a>. You may also complain to your local data protection authority.</p>
      <h2>Security</h2>
      <p>We use reasonable technical and organisational measures to protect your information. No method of transmission over the internet is completely secure.</p>
      <h2>Children</h2>
      <p>Our website is intended for businesses and is not directed to children under 16.</p>
      <h2>Changes</h2>
      <p>We may update this policy from time to time. The date at the top shows when it last changed.</p>
      <h2>Contact</h2>
      <p>Raptor Labs: <a href="mailto:info@raptorlabs.co">info@raptorlabs.co</a></p>
    </>
  );
}

export function CookieContent() {
  return (
    <>
      <p>This policy explains the cookies and similar technologies used on the Raptor Labs website and how you can control them.</p>
      <h2>Strictly necessary</h2>
      <p>Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days. Your cookie choice is also saved in your browser's local storage so we don't ask again on every visit.</p>
      <h2>Analytics</h2>
      <Analytics />
      <h2>Changing your choice</h2>
      <p>You can change your choice at any time using the "Cookie settings" link in the footer of every page.</p>
      <h2>Contact</h2>
      <p>Questions? Email <a href="mailto:info@raptorlabs.co">info@raptorlabs.co</a>.</p>
    </>
  );
}

export function TermsContent() {
  return (
    <>
      <p>By using the Raptor Labs website you agree to these terms. If you do not agree, please do not use the site.</p>
      <h2>Use of the site</h2>
      <p>The website provides general information about Raptor Labs and our services. You agree not to misuse it, interfere with its operation, or attempt to access it in unauthorised ways.</p>
      <h2>No professional advice</h2>
      <p>Content on this site is for general information only and is not professional advice. Any engagement with Raptor Labs is governed by a separate written agreement.</p>
      <h2>Intellectual property</h2>
      <p>The Raptor Labs name, logo, and site content are owned by Raptor Labs. You may not copy or reuse them without our permission.</p>
      <h2>Liability</h2>
      <p>The site is provided "as is". To the fullest extent permitted by law, Raptor Labs is not liable for any loss arising from your use of the site.</p>
      <h2>Privacy</h2>
      <p>Our <Link to="/privacy">Privacy Policy</Link> explains how we handle personal information.</p>
      <h2>Changes</h2>
      <p>We may update these terms from time to time. Continued use of the site means you accept the updated terms.</p>
      <h2>Contact</h2>
      <p><a href="mailto:info@raptorlabs.co">info@raptorlabs.co</a></p>
    </>
  );
}
