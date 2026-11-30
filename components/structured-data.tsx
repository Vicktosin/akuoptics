/*
 * Schema.org structured data, which tells Google who Aku Optics is and what it
 * sells (it can show the price, logo and site name in results).
 * Details come from the site's own pages (privacy notice, pricing).
 */

const SITE = 'https://akuoptics.co.uk';

export const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE}/#organization`,
  name: 'Aku Optics',
  legalName: 'Aku Optics Ltd',
  url: SITE,
  logo: `${SITE}/icons/icon-512.png`,
  email: 'sales@akuoptics.co.uk',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '71–75 Shelton Street, Covent Garden',
    addressLocality: 'London',
    postalCode: 'WC2H 9JQ',
    addressCountry: 'GB',
  },
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: 'sales@akuoptics.co.uk', areaServed: 'GB', availableLanguage: 'en-GB' }],
};

export const websiteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  name: 'Aku Optics',
  url: SITE,
  inLanguage: 'en-GB',
  publisher: { '@id': `${SITE}/#organization` },
};

/** The product: Aku Core at £249 a month (pricing page). */
export const softwareLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Aku Optics',
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Optical practice management software',
  operatingSystem: 'Web browser',
  description:
    'AI-native practice management for UK independent opticians: diary, clinical records, dispensing, till, stock and recalls in one system.',
  url: SITE,
  publisher: { '@id': `${SITE}/#organization` },
  offers: {
    '@type': 'Offer',
    name: 'Aku Core',
    price: '249',
    priceCurrency: 'GBP',
    priceSpecification: { '@type': 'UnitPriceSpecification', price: '249', priceCurrency: 'GBP', unitText: 'MONTH' },
    url: `${SITE}/pricing`,
  },
};

export function JsonLd({ data }: { data: object | object[] }) {
  const items = Array.isArray(data) ? data : [data];
  return (
    <>
      {items.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}
    </>
  );
}
