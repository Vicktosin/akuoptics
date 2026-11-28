import { pageMetadata } from '@/content/pages';
import { Calculator } from '@/components/audit/calculator';
import { LeadForm } from '@/components/audit/lead-form';
import { Icon } from '@/components/icon';
import { demoUrl, type IconName } from '@/components/site';
import { CtaBand, PageShell, Screen, SectionHeading } from '@/components/ui';

export const metadata = pageMetadata('/audit');

const handling: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'shield',
    title: 'Anonymised first',
    text: 'We only need dates, intervals and values. Strip names, addresses and NHS numbers before you send — and if your system cannot, we will tell you how.',
  },
  {
    icon: 'server',
    title: 'Held in the UK',
    text: 'The export sits on UK infrastructure for as long as the audit takes, and nowhere else. It is never used to train anything.',
  },
  {
    icon: 'trash',
    title: 'Deleted afterwards',
    text: 'We delete the export once the audit is delivered, and confirm it in writing. Ask for it back at any point before that and it goes immediately.',
  },
];

export default function AuditPage() {
  return (
    <PageShell
      eyebrow="The Sleeping Revenue Audit"
      title={
        <>
          There is money asleep in your patient file. <span className="hl">Here is roughly how much.</span>
        </>
      }
      lead={<p>Three numbers you already know. No email, no form, no waiting — the estimate appears as you type.</p>}
      intro={<Calculator />}
    >
      {/* step two */}
      <section id="full-audit" className="relative bg-page-alt py-24 md:py-32">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-6 md:px-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div data-reveal>
            <SectionHeading
              eyebrow="Step two"
              title={
                <>
                  Now <span className="hl">the real one.</span>
                </>
              }
              lead={
                <p>
                  Send us an anonymised export, or just leave your details and we will tell you what to send. We read your actual file and return the full
                  audit within two working days. It is free, and there is nothing to cancel afterwards.
                </p>
              }
            />
          </div>
          <div data-reveal>
            <LeadForm />
          </div>
        </div>
      </section>

      {/* what we do with it */}
      <section className="mx-auto max-w-[1320px] px-6 py-24 md:px-12 md:py-32">
        <div data-reveal>
          <SectionHeading
            eyebrow="What we do with it"
            title={
              <>
                Your export, handled <span className="hl">the way you would want it handled.</span>
              </>
            }
            lead={<p>You are moving patient data to a company you have just met. Here is exactly what happens to it.</p>}
          />
        </div>
        <ol data-reveal className="mt-14 grid gap-5 md:grid-cols-3">
          {handling.map((h, i) => (
            <li key={h.title} data-reveal-item className="card card-hover relative overflow-hidden p-8">
              <span aria-hidden="true" className="absolute -right-3 -top-6 font-mono text-[110px] font-semibold leading-none text-accent/[0.07]">
                {i + 1}
              </span>
              <span className="icon-tile">
                <Icon name={h.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-xl font-extrabold tracking-[-0.015em]">{h.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{h.text}</p>
            </li>
          ))}
        </ol>
        <Screen
          className="mx-auto mt-20 max-w-[1120px] md:mt-28"
          src="/images/dashboard.webp"
          alt="The Aku dashboard, showing takings, outstanding payments, collections, recalls due, low stock, the live patient queue and today's appointments."
          caption="After you switch, the overdue number stops being a one-off audit and becomes something you watch."
        />
      </section>

      {/* what happens next */}
      <section className="px-4 md:px-8">
        <div data-reveal className="mx-auto max-w-[1320px] overflow-hidden rounded-[32px] border border-line bg-surface p-8 shadow-[var(--card-shadow)] md:p-16">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
            <div>
              <p className="eyebrow">What happens next</p>
              <h2 className="display-2 mt-5">
                The number argues for itself. <span className="hl">Then the agent goes and gets it.</span>
              </h2>
            </div>
            <p className="lead border-l-2 border-gold pl-8">
              The recall agent is switched on from day one, free for your first 90 days. If it does not book at least three times your monthly fee in exam
              revenue within ninety days, you do not pay until it does.
            </p>
          </div>
        </div>
      </section>

      <div className="pt-24 md:pt-32">
        <CtaBand
          title={
            <>
              Rather see it <span className="text-[#6fa8ff] [text-shadow:0_0_28px_rgba(111,168,255,0.5)]">than read about it?</span>
            </>
          }
          text="Twenty minutes, your data if you want, no slides. Or run the estimate above and we will send the full audit without you having to speak to anyone."
          primary={{ label: 'Book a 20-minute walkthrough', href: demoUrl }}
          secondary={{ label: 'See the full offer', href: '/pricing' }}
        />
      </div>
    </PageShell>
  );
}
