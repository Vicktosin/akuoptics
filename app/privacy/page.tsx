import { pageMetadata } from '@/content/pages';
import { Address, LegalPage } from '@/components/legal';

export const metadata = pageMetadata('/privacy');

const privacy = <a href="mailto:privacy@akuoptics.co.uk">privacy@akuoptics.co.uk</a>;

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy notice"
      updated="August 2026"
      plainEnglish={
        <>
          <p>
            We are the data controller for anything you send us through this website. For patient records inside the platform, your practice is the controller
            and we are the processor acting on your instructions.
          </p>
          <p>
            Marketing email is opt-in only, every message carries a working unsubscribe link, and we act on requests within one business day. You can ask to
            see, correct or delete your data at any time.
          </p>
        </>
      }
      sections={[
        {
          id: 'introduction',
          title: '1. Introduction and overview',
          body: (
            <>
              <p>
                Aku Optics Ltd (“Aku Optics”, “we”, “our” or “us”) provides practice management software, clinical records, NHS claim workflows and
                communication tools for independent optical and audiology practices in the United Kingdom.
              </p>
              <p>
                This notice explains how we collect, use, disclose and safeguard your personal information when you visit akuoptics.co.uk or when our platform
                processes data on behalf of our client practices.
              </p>
            </>
          ),
        },
        {
          id: 'controller',
          title: '2. Data controller and contact information',
          body: (
            <>
              <p>
                Aku Optics Ltd is the data controller for personal data collected through our website and marketing communications. For patient data processed
                within our clinical practice management platform, Aku Optics acts as a data processor on behalf of the respective optical practice, which is the
                data controller.
              </p>
              <Address />
              <p>
                {privacy} · <a href="mailto:support@akuoptics.co.uk">support@akuoptics.co.uk</a>
              </p>
              <p>We are registered with the Information Commissioner’s Office.</p>
            </>
          ),
        },
        {
          id: 'information',
          title: '3. Information we collect',
          body: (
            <ul>
              <li>
                <strong>Account and registration information.</strong> Name, professional title, practice name, business email address, phone number and
                authentication credentials when setting up a practice account.
              </li>
              <li>
                <strong>Enquiries and demo requests.</strong> Contact information provided when submitting website forms, scheduling demos or subscribing to
                product communications.
              </li>
              <li>
                <strong>Patient communication data.</strong> Practice-directed communication records, including email addresses, phone numbers, appointment
                timestamps, recall schedules and consent preferences.
              </li>
              <li>
                <strong>Usage and technical data.</strong> IP address, browser type, device identifiers and system logs, to keep the service secure and
                reliable.
              </li>
            </ul>
          ),
        },
        {
          id: 'email',
          title: '4. Email and communications',
          body: (
            <>
              <p>We follow the UK General Data Protection Regulation (UK GDPR) and the Privacy and Electronic Communications Regulations (PECR).</p>
              <h3>Transactional and essential care communications</h3>
              <p>These are necessary to perform our contract or to support patient care:</p>
              <ul>
                <li>Two-factor authentication codes, email verification codes and password reset links.</li>
                <li>Staff invitations and critical security alerts.</li>
                <li>Patient appointment confirmations, sight test recall reminders and collection notifications.</li>
              </ul>
              <h3>Marketing and relationship communications</h3>
              <p>Product updates, newsletters, feedback requests and review invitations are sent strictly on an opt-in basis:</p>
              <ul>
                <li>We obtain unambiguous, affirmative opt-in consent before sending any promotional material.</li>
                <li>Every marketing email carries a working, single-click unsubscribe link.</li>
                <li>Every email identifies Aku Optics Ltd and shows our registered address in the footer.</li>
                <li>Practices manage patient consent through granular per-channel consent flags for email, SMS, WhatsApp and letter.</li>
              </ul>
            </>
          ),
        },
        {
          id: 'unsubscribe',
          title: '5. How to unsubscribe or manage preferences',
          body: (
            <>
              <ul>
                <li>Use the unsubscribe link at the bottom of any marketing email you receive.</li>
                <li>Manage communication preferences directly inside your practice portal.</li>
                <li>Email {privacy} with the subject “Unsubscribe request”.</li>
              </ul>
              <p>Requests are processed within 24 business hours.</p>
            </>
          ),
        },
        {
          id: 'lawful-bases',
          title: '6. Lawful bases for processing',
          body: (
            <ul>
              <li>
                <strong>Consent, Article 6(1)(a).</strong> Optional marketing communications, newsletters and demo follow-ups where explicit consent has been
                given.
              </li>
              <li>
                <strong>Contract performance, Article 6(1)(b).</strong> Delivering the software, authenticating users and billing.
              </li>
              <li>
                <strong>Legitimate interests, Article 6(1)(f).</strong> Maintaining security, preventing fraud and keeping the application performing.
              </li>
              <li>
                <strong>Legal and clinical compliance, Article 6(1)(c) and Article 9.</strong> Supporting practices in meeting statutory health record retention
                and NHS General Ophthalmic Services requirements.
              </li>
            </ul>
          ),
        },
        {
          id: 'security',
          title: '7. Data security and sub-processors',
          body: (
            <p>
              We apply technical and organisational security measures including AES-256 encryption at rest, TLS 1.3 in transit, role-based access control and
              multi-factor authentication. We work with vetted infrastructure providers, including Twilio SendGrid for email delivery.
            </p>
          ),
        },
        {
          id: 'rights',
          title: '8. Your rights under UK GDPR',
          body: (
            <p>
              You have the right to access, rectify, erase, restrict or object to the processing of your personal data, and the right to data portability. To
              exercise any of these, contact us at {privacy}. You also have the right to complain to the Information Commissioner’s Office.
            </p>
          ),
        },
      ]}
    />
  );
}
