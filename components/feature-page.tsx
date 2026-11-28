import type { ReactNode } from 'react';
import type { Crumb } from '@/content/pages';
import { FaqSection } from './faq';
import { Band, Closing, LinkCards, PageShell, Split } from './ui';

export type FeatureBlock = { eyebrow: string; title: ReactNode; lead: string; items: ReactNode[]; visual: ReactNode };

/** "Keep reading" links at the foot of a page. */
export function Related({ items, title = 'Keep reading', alt = false }: { items: { href: string; title: string; text: string }[]; title?: string; alt?: boolean }) {
  return (
    <Band alt={alt}>
      <p data-reveal className="eyebrow">
        {title}
      </p>
      <LinkCards items={items} cta="Read more" />
    </Band>
  );
}

/**
 * The prototype's feature page: introduction, three alternating feature
 * sections, questions, related pages and a closing call to action.
 */
export function FeaturePage({
  crumbs,
  eyebrow,
  title,
  lead,
  intro,
  blocks,
  faqTitle,
  faqs,
  related,
  closing,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: ReactNode;
  lead: string;
  intro?: ReactNode;
  blocks: FeatureBlock[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
  related: { href: string; title: string; text: string }[];
  closing?: { title: string; text: string };
}) {
  return (
    <PageShell crumbs={crumbs} eyebrow={eyebrow} title={title} lead={<p>{lead}</p>} cta intro={intro}>
      {blocks.map((b, i) => (
        <Band key={b.eyebrow} alt={i % 2 === 0}>
          <Split flip={i % 2 === 1} eyebrow={b.eyebrow} title={b.title} lead={b.lead} items={b.items} visual={b.visual} />
        </Band>
      ))}
      <FaqSection title={faqTitle} items={faqs} alt={blocks.length % 2 === 0} />
      <Related items={related} alt={blocks.length % 2 === 1} />
      <Closing {...closing} />
    </PageShell>
  );
}
