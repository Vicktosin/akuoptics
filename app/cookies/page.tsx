import { pageMetadata } from '@/content/pages';
import Link from 'next/link';
import { LegalPage } from '@/components/legal';

export const metadata = pageMetadata('/cookies');

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookies"
      updated="September 2026"
      plainEnglish={
        <p>This site does not set tracking cookies, so there is no consent banner to dismiss. That is a deliberate design decision, not an oversight.</p>
      }
      sections={[
        {
          id: 'what-we-set',
          title: 'What we set',
          body: <p>Nothing that identifies you. This marketing site is built to run without cookies, which is why you have not been asked to accept any.</p>,
        },
        {
          id: 'analytics',
          title: 'Analytics',
          body: (
            <p>
              We measure traffic with privacy-preserving, cookieless analytics. We do not use Google Analytics, we do not build advertising profiles from your
              visit, and we do not share visit data with advertising networks.
            </p>
          ),
        },
        {
          id: 'booking',
          title: 'The booking page',
          body: (
            <p>
              Our demo booking page embeds Google’s appointment scheduling tool. That embed is provided by Google and may set its own cookies when it loads. It
              appears on the demo page only, and nowhere else on this site.
            </p>
          ),
        },
        {
          id: 'platform',
          title: 'Signing in to the platform',
          body: (
            <p>
              The product application is a separate system from this website. Once you sign in there, strictly necessary cookies are used to keep you signed in
              and to keep your session secure. Those are essential to the service and cannot be turned off while you are using it.
            </p>
          ),
        },
        {
          id: 'questions',
          title: 'Questions',
          body: (
            <p>
              Email <a href="mailto:privacy@akuoptics.co.uk">privacy@akuoptics.co.uk</a>, or read the <Link href="/privacy">privacy notice</Link> for how we
              handle personal data more broadly.
            </p>
          ),
        },
      ]}
    />
  );
}
