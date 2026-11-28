import { pageMetadata } from '@/content/pages';
import Link from 'next/link';
import { Address, LegalPage } from '@/components/legal';

export const metadata = pageMetadata('/terms');

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of service"
      updated="August 2026"
      sections={[
        {
          id: 'agreement',
          title: '1. Agreement to terms',
          body: (
            <p>
              By accessing or using the website at akuoptics.co.uk or subscribing to the Aku Optics practice management platform, you agree to be bound by these
              terms. If you are entering into this agreement on behalf of a business, optical practice or corporate entity, you confirm you have authority to
              bind that entity.
            </p>
          ),
        },
        {
          id: 'services',
          title: '2. Description of services',
          body: (
            <p>
              Aku Optics Ltd provides a cloud-based software platform for UK optical and audiology practices. Core capabilities include clinical electronic
              health records, automated patient recall workflows, appointment booking, NHS General Ophthalmic Services claim management, stock and dispensing
              records, and multi-channel communication tools.
            </p>
          ),
        },
        {
          id: 'permitted-use',
          title: '3. Permitted use and acceptable communications',
          body: (
            <>
              <p>Users of Aku Optics agree to:</p>
              <ul>
                <li>
                  Use the platform in compliance with applicable UK law, clinical standards set by the GOC and the College of Optometrists, and privacy
                  regulation under UK GDPR and PECR.
                </li>
                <li>Send communications only to recipients who have a legitimate relationship with the practice or have given lawful consent.</li>
                <li>Refrain from sending spam, unsolicited bulk commercial messaging or abusive communications through the platform.</li>
              </ul>
            </>
          ),
        },
        {
          id: 'data-protection',
          title: '4. Data protection and confidentiality',
          body: (
            <p>
              Both parties agree to comply with applicable data protection law. Aku Optics processes practice data in accordance with our{' '}
              <Link href="/privacy">privacy notice</Link> and a data processing agreement executed with each client practice.
            </p>
          ),
        },
        {
          id: 'ip',
          title: '5. Intellectual property',
          body: <p>All intellectual property rights in the Aku Optics platform, documentation, algorithms and website remain the exclusive property of Aku Optics Ltd.</p>,
        },
        {
          id: 'law',
          title: '6. Governing law',
          body: (
            <p>
              These terms are governed by and construed in accordance with the laws of England and Wales. The courts of England and Wales have exclusive
              jurisdiction.
            </p>
          ),
        },
        {
          id: 'contact',
          title: '7. Contact',
          body: (
            <>
              <p>
                For questions about these terms, email <a href="mailto:legal@akuoptics.co.uk">legal@akuoptics.co.uk</a> or write to us.
              </p>
              <Address />
            </>
          ),
        },
      ]}
    />
  );
}
