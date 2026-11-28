import { Icon } from './icon';

type QA = { q: string; a: string; id?: string };

/** Accordion of questions, built on <details> so it works without JavaScript. */
export function Faq({ items }: { items: QA[] }) {
  return (
    <div className="divide-y divide-line overflow-hidden rounded-[24px] border border-line bg-surface shadow-[var(--card-shadow)]">
      {items.map((item, i) => (
        <details key={item.q} id={item.id ? `faq-${item.id}` : undefined} className="group" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-6 text-[18px] font-bold transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent md:px-8 [&::-webkit-details-marker]:hidden">
            {item.q}
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-strong text-accent transition-all duration-300 group-open:rotate-45 group-open:border-accent group-open:bg-accent group-open:text-white dark:group-open:text-navy">
              <Icon name="plus" className="h-4 w-4" />
            </span>
          </summary>
          <p className="max-w-2xl px-6 pb-7 leading-relaxed text-muted md:px-8">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

/** "Questions" section: heading on the left, accordion on the right, plus FAQPage data for search. */
export function FaqSection({ title, items, alt = true }: { title: string; items: QA[]; alt?: boolean }) {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(i => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
  };
  // highlight the last word of the title, as the other headings do
  const words = title.split(' ');
  const last = words.pop();
  return (
    <section id="faq" className={`relative py-20 md:py-28 ${alt ? 'bg-page-alt' : ''}`}>
      <div className="mx-auto grid max-w-[1320px] gap-10 px-6 md:px-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div data-reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Questions</p>
          <h2 className="display-2 mt-5">
            {words.join(' ')} <span className="hl">{last}</span>
          </h2>
        </div>
        <div data-reveal>
          <Faq items={items} />
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </section>
  );
}
