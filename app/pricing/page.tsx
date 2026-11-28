import { FaqSection } from '@/components/faq';
import { Icon } from '@/components/icon';
import { CorePriceCard } from '@/components/price-card';
import { demoUrl, trialUrl } from '@/components/site';
import { Band, Button, CardGrid, Closing, PageShell, SectionHeading, Ticks } from '@/components/ui';
import { pageInfo, pageMetadata } from '@/content/pages';
import { JsonLd, softwareLd } from '@/components/structured-data';
import { messageCosts } from '@/content/snippets';

export const metadata = pageMetadata('/pricing');

const inCore = [
  ['Diary and live queue', 'Patient book', 'Clinical records', 'Dispensing and collections', 'Till', 'Stock'],
  ['Finance', 'Analytics', 'Recalls and reminders', 'Text, email, WhatsApp and letters', 'Staff, clinics and head office', 'Audit log'],
];

const addOns: { name: string; note?: string; price: string; priceNote?: string }[] = [
  { name: 'AI Front Desk', note: '600 minutes included, then 40p a minute', price: '£149 a month' },
  { name: 'AI Notes', price: '£49 a month' },
  { name: 'Growth Engine', note: 'Adverts run for you', price: '£99 a month', priceNote: 'plus 15% of ad spend' },
  { name: 'Training', price: '£35 a month' },
  { name: 'Hearing care', note: 'Coming soon', price: '£99 a month' },
];

export default function PricingPage() {
  return (
    <PageShell
      crumbs={pageInfo('/pricing').crumbs}
      eyebrow="Pricing"
      title={
        <>
          One price. <span className="hl">No contract.</span>
        </>
      }
      lead={<p>Core runs the whole practice. Add the rest when you want it.</p>}
    >
      <JsonLd data={softwareLd} />
      <Band>
        <div data-reveal className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <CorePriceCard
            items={['14 days free on demo data', 'No card until you go live', 'Free migration from your current system', 'Leave when you like, and take your data']}
            actions={
              <>
                <Button href={trialUrl}>
                  Start free trial <Icon className="h-4 w-4" />
                </Button>
                <Button href={demoUrl} variant="ghost">
                  Book a demo
                </Button>
              </>
            }
          />
          <div className="lg:pt-6">
            <p className="eyebrow">In Core</p>
            <h2 className="display-2 mt-5">
              Everything a practice <span className="hl">runs on.</span>
            </h2>
            <div className="mt-10 grid gap-x-8 sm:grid-cols-2">
              {inCore.map((col, i) => (
                <ul key={i} className="divide-y divide-line border-y border-line sm:[&:nth-child(2)]:border-t max-sm:[&:nth-child(2)]:border-t-0">
                  {col.map(item => (
                    <li key={item} className="flex items-center gap-3 py-3.5 font-semibold">
                      <Icon name="check" className="h-4 w-4 text-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </Band>

      <Band alt>
        <div data-reveal className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionHeading
            eyebrow="Add-ons"
            title={
              <>
                Add when <span className="hl">you want them.</span>
              </>
            }
            lead={<p>Each one switches on inside the same system. No second login, no second supplier.</p>}
          />
          <ul className="overflow-hidden rounded-[24px] border border-line bg-surface shadow-[var(--card-shadow)]">
            {addOns.map((a, i) => (
              <li key={a.name} className={`flex items-center justify-between gap-6 px-6 py-5 md:px-8 ${i ? 'border-t border-line' : ''}`}>
                <div>
                  <p className="text-lg font-extrabold">{a.name}</p>
                  {a.note && <p className="mt-0.5 text-sm text-muted">{a.note}</p>}
                </div>
                <div className="text-right">
                  <p className="whitespace-nowrap font-mono font-semibold text-gold-ink">{a.price}</p>
                  {a.priceNote && <p className="mt-0.5 text-sm text-muted">{a.priceNote}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Band>

      <Band>
        <div data-reveal>
          <SectionHeading
            eyebrow="Messages"
            title={
              <>
                Charged at cost. <span className="hl">No markup.</span>
              </>
            }
            lead={<p>You pay what the message costs us to send, and nothing on top.</p>}
          />
        </div>
        <CardGrid items={[...messageCosts]} />
        <Ticks className="mt-8" items={['No setup fee', 'No booking fees', 'No module fees', 'No contract']} />
      </Band>

      <FaqSection
        title="Pricing questions."
        items={[
          { q: 'Is there a free trial?', a: 'Yes. 14 days in a demo practice loaded with sample data. No card is needed until you go live.' },
          { q: 'What happens to my data if I leave?', a: 'It is yours. You can export your patient data any day.' },
          { q: 'What does switching cost?', a: 'Nothing. We move you from your current system at no charge.' },
          { q: 'Are messages included?', a: 'Messages are charged at cost with no markup, so you only pay for what you send.' },
        ]}
      />

      <div className="pt-20 md:pt-28">
        <Closing />
      </div>
    </PageShell>
  );
}
