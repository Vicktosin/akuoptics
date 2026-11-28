import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Header } from './header';
import { Icon } from './icon';
import type { Crumb } from '@/content/pages';
import { demoUrl, reassurance, trialUrl, type IconName } from './site';

/* ---------- backgrounds ---------- */

/** The hero's soft colour clouds. Place inside a `relative isolate` parent. */
export function Aurora({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`aurora ${className}`}>
      <span className="a1 pausable" />
      <span className="a2 pausable" />
      <span className="a3 pausable" />
      <span className="a4" />
    </div>
  );
}

/* ---------- type ---------- */

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'left',
  className = '',
  night = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
  night?: boolean;
}) {
  const centre = align === 'center';
  return (
    <div className={`${centre ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow && <p className={`eyebrow ${night ? '!text-[#6fa8ff]' : ''}`}>{eyebrow}</p>}
      <h2 className={`display-2 ${eyebrow ? 'mt-5' : ''}`}>{title}</h2>
      {lead && <div className={`lead mt-6 space-y-4 ${centre ? 'mx-auto' : ''} max-w-2xl ${night ? 'muted-night' : ''}`}>{lead}</div>}
    </div>
  );
}

/* ---------- buttons ---------- */

const isInternal = (href: string) => href.startsWith('/') || href.startsWith('#');

export function Button({
  href,
  children,
  variant = 'gold',
  size,
  className = '',
}: {
  href: string;
  children: ReactNode;
  variant?: 'gold' | 'ghost' | 'ghost-night';
  size?: 'sm';
  className?: string;
}) {
  const cls = `btn btn-${variant} ${size === 'sm' ? 'btn-sm' : ''} ${className}`;
  if (isInternal(href)) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  const external = href.startsWith('http') && !href.includes('app.akuoptics.co.uk');
  return (
    <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {children}
    </a>
  );
}

export function ArrowLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  const content = (
    <>
      {children}
      <Icon className="h-4 w-4" />
    </>
  );
  return isInternal(href) ? (
    <Link href={href} className={`link-arrow ${className}`}>
      {content}
    </Link>
  ) : (
    <a href={href} className={`link-arrow ${className}`}>
      {content}
    </a>
  );
}

/* ---------- lists ---------- */

export function CheckList({ items, className = '', night = false }: { items: ReactNode[]; className?: string; night?: boolean }) {
  return (
    <ul className={`space-y-3.5 ${className}`}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-3.5">
          <span
            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
              night ? 'bg-[#6fa8ff]/15 text-[#8fc0ff]' : 'bg-accent-soft text-accent'
            }`}
          >
            <Icon name="check" className="h-3.5 w-3.5" />
          </span>
          <span className="leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* ---------- product screenshots ---------- */

export function Screen({
  src,
  alt,
  caption,
  width = 2400,
  height = 1500,
  mobileSrc,
  className = '',
  priority = false,
  night = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  /** Portrait image shown on phones instead (the prototype's diary-mobile). */
  mobileSrc?: { src: string; width: number; height: number };
  className?: string;
  priority?: boolean;
  night?: boolean;
}) {
  return (
    <figure className={className}>
      <div className="tilt-in relative">
        <div className="screen-glow" aria-hidden="true" />
        <div className="screen">
          {mobileSrc && (
            <Image src={mobileSrc.src} alt={alt} width={mobileSrc.width} height={mobileSrc.height} sizes="92vw" preload={priority} className="md:!hidden" />
          )}
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes="(min-width: 1280px) 1100px, 92vw"
            preload={priority}
            className={mobileSrc ? 'max-md:!hidden' : ''}
          />
        </div>
      </div>
      {caption && (
        <figcaption className={`mx-auto mt-6 flex max-w-2xl items-start justify-center gap-3 text-center text-[15px] leading-relaxed ${night ? 'muted-night' : 'text-muted'}`}>
          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/* ---------- feature card ---------- */

export function FeatureCard({
  icon,
  title,
  children,
  index,
  className = '',
}: {
  icon: IconName;
  title: ReactNode;
  children: ReactNode;
  index?: string;
  className?: string;
}) {
  return (
    <div data-reveal-item className={`card card-hover group relative overflow-hidden p-7 ${className}`}>
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
      <div className="flex items-start justify-between">
        <span className="icon-tile">
          <Icon name={icon} className="h-6 w-6" />
        </span>
        {index && <span className="font-mono text-xs font-semibold text-subtle">{index}</span>}
      </div>
      <h3 className="mt-6 text-xl font-extrabold tracking-[-0.015em]">{title}</h3>
      <div className="mt-3 leading-relaxed text-muted">{children}</div>
    </div>
  );
}

/* ---------- closing call to action ---------- */

export function CtaBand({
  title,
  text,
  primary,
  secondary,
  note = reassurance,
}: {
  title: ReactNode;
  text: ReactNode;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  note?: string | null;
}) {
  return (
    <section className="px-4 pb-24 pt-8 md:px-8 md:pb-32">
      <div data-reveal className="night mx-auto max-w-[1320px] rounded-[32px] px-6 py-20 text-center md:rounded-[40px] md:px-16 md:py-28">
        <Aurora />
        <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 opacity-60" />
        {/* the Aku icon, large and faint, behind the message */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/aku/aku-icon-reversed.svg" alt="" width={392} height={328} aria-hidden="true" className="pointer-events-none absolute -right-24 -top-16 -z-10 w-[420px] opacity-[0.035] md:w-[560px]" />
        <h2 className="display-2 mx-auto max-w-4xl">{title}</h2>
        <p className="lead muted-night mx-auto mt-6 max-w-2xl">{text}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href={primary.href}>
            {primary.label} <Icon className="h-4 w-4" />
          </Button>
          {secondary && (
            <Button href={secondary.href} variant="ghost-night">
              {secondary.label}
            </Button>
          )}
        </div>
        {note && <p className="mt-8 font-mono text-xs tracking-wide text-[#8fa3c0]">{note}</p>}
      </div>
    </section>
  );
}

/* ---------- breadcrumbs ---------- */

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  if (!crumbs.length) return null;
  const trail: Crumb[] = [{ name: 'Home', href: '/' }, ...crumbs];
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, ...(c.href ? { item: `https://akuoptics.co.uk${c.href}` } : {}) })),
  };
  return (
    <nav aria-label="Breadcrumb" className="font-mono text-xs tracking-wide text-subtle">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {trail.map((c, i) => (
          <li key={i} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {c.href && i < trail.length - 1 ? (
              <Link href={c.href} className="transition-colors hover:text-accent">
                {c.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-muted">
                {c.name}
              </span>
            )}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </nav>
  );
}

/* ---------- calls to action ---------- */

/** Start free trial + Book a demo, the prototype's standard pair. */
export function CtaRow({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <Button href={trialUrl}>
        Start free trial <Icon className="h-4 w-4" />
      </Button>
      <Button href={demoUrl} variant="ghost">
        Book a demo
      </Button>
    </div>
  );
}

/** Small reassurance ticks under a call to action. */
export function Ticks({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-muted ${className}`}>
      {items.map(t => (
        <li key={t} className="flex items-center gap-2">
          <Icon name="check" className="h-4 w-4 text-accent" />
          {t}
        </li>
      ))}
    </ul>
  );
}

/** The prototype's closing panel, in the hero's night style. */
export function Closing({
  title = 'Your practice, minus the busywork.',
  text = 'Try Aku on demo data for 14 days. When you are ready, we move your patients across.',
}: {
  title?: string;
  text?: string;
}) {
  // highlight the second half of the sentence, as the headlines do
  const cut = title.search(/[,.] /);
  const head = cut > 0 ? title.slice(0, cut + 1) : title;
  const tail = cut > 0 ? title.slice(cut + 1) : '';
  return (
    <CtaBand
      title={
        <>
          {head}
          {tail && <span className="text-[#6fa8ff] [text-shadow:0_0_28px_rgba(111,168,255,0.5)]">{tail}</span>}
        </>
      }
      text={text}
      primary={{ label: 'Start free trial', href: trialUrl }}
      secondary={{ label: 'Book a demo', href: demoUrl }}
      note="Free migration · No contract · Export your data any day"
    />
  );
}

/* ---------- section layouts ---------- */

/** A full-width band. `alt` gives it the soft tinted background. */
export function Band({ children, alt = false, id, className = '' }: { children: ReactNode; alt?: boolean; id?: string; className?: string }) {
  return (
    <section id={id} className={`relative ${alt ? 'bg-page-alt' : ''} py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-[1320px] px-6 md:px-12">{children}</div>
    </section>
  );
}

/** Text on one side, a visual on the other (the prototype's "split"). */
export function Split({
  eyebrow,
  title,
  lead,
  items,
  link,
  visual,
  flip = false,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  items?: ReactNode[];
  link?: [label: string, href: string];
  visual?: ReactNode;
  flip?: boolean;
  children?: ReactNode;
}) {
  return (
    <div data-reveal className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      <div className={flip ? 'lg:order-2' : ''}>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="display-2 mt-5">{title}</h2>
        {lead && <p className="lead mt-6 max-w-xl">{lead}</p>}
        {items && <CheckList items={items} className="mt-8 text-[17px] text-muted [&_strong]:text-ink" />}
        {children}
        {link && (
          <ArrowLink href={link[1]} className="mt-8">
            {link[0]}
          </ArrowLink>
        )}
      </div>
      {visual && <div className={flip ? 'lg:order-1' : ''}>{visual}</div>}
    </div>
  );
}

/** Grid of simple cards: optional icon, step number or tag above a title and text. */
export function CardGrid({
  items,
  cols = 3,
}: {
  items: { title: string; text: ReactNode; icon?: IconName; step?: string; tag?: ReactNode }[];
  cols?: 2 | 3 | 4;
}) {
  const grid = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-2 lg:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' }[cols];
  return (
    <div data-reveal className={`mt-12 grid gap-5 ${grid}`}>
      {items.map(it => (
        <div key={it.title} data-reveal-item className="card card-hover group relative overflow-hidden p-7">
          {it.icon && (
            <span className="icon-tile mb-6">
              <Icon name={it.icon} className="h-6 w-6" />
            </span>
          )}
          {it.step && (
            <span className="mb-6 inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-b from-[#edb462] to-[#df9a3e] font-mono text-sm font-semibold text-navy shadow-[0_10px_24px_-8px_rgba(223,154,62,0.7)]">
              {it.step}
            </span>
          )}
          {it.tag && <div className="mb-4">{it.tag}</div>}
          <h3 className="text-xl font-extrabold tracking-[-0.015em]">{it.title}</h3>
          <div className="mt-3 leading-relaxed text-muted">{it.text}</div>
        </div>
      ))}
    </div>
  );
}

/** Cards that link to another page. */
export function LinkCards({ items, cta = 'See more', cols = 3 }: { items: { href: string; title: string; text: string; tag?: string }[]; cta?: string; cols?: 3 | 4 }) {
  return (
    <div data-reveal className={`mt-12 grid gap-5 sm:grid-cols-2 ${cols === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
      {items.map(it => (
        <Link key={it.href} href={it.href} data-reveal-item className="card card-hover group flex flex-col p-7">
          {it.tag && <span className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-subtle">{it.tag}</span>}
          <h3 className="text-xl font-extrabold tracking-[-0.015em] transition-colors group-hover:text-accent">{it.title}</h3>
          <p className="mt-3 flex-1 leading-relaxed text-muted">{it.text}</p>
          <span className="link-arrow mt-6">
            {cta}
            <Icon className="h-4 w-4" />
          </span>
        </Link>
      ))}
    </div>
  );
}

/** "A system of record" versus "Aku", row by row. */
export function VsRows({ rows, themLabel = 'A system of record' }: { rows: { label: string; them: ReactNode; aku: ReactNode }[]; themLabel?: string }) {
  return (
    <div data-reveal className="mt-12 overflow-hidden rounded-[26px] border border-line bg-surface shadow-[var(--card-shadow)]">
      {rows.map((r, i) => (
        <div key={r.label} data-reveal-item className={`grid gap-4 p-6 md:grid-cols-[0.8fr_1fr_1.15fr] md:items-center md:gap-8 md:px-8 ${i ? 'border-t border-line' : ''}`}>
          <h3 className="text-lg font-extrabold tracking-[-0.01em]">{r.label}</h3>
          <div className="text-[15px] leading-relaxed text-muted">
            <span className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-subtle">{themLabel}</span>
            {r.them}
          </div>
          <div className="relative rounded-2xl border border-accent/25 bg-accent-soft p-4 text-[15px] leading-relaxed">
            <span className="mb-1 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/aku/aku-icon-colour.svg" alt="" width={392} height={328} className="h-4 w-auto dark:hidden" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/aku/aku-icon-reversed.svg" alt="" width={392} height={328} className="hidden h-4 w-auto dark:block" />
              Aku
            </span>
            {r.aku}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- inner page shell ---------- */

/** Header, colour clouds, breadcrumbs and the page introduction, for every page except home. */
export function PageShell({
  eyebrow,
  title,
  lead,
  intro,
  children,
  crumbs = [],
  cta = false,
  compact = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Extra content inside the introduction (a screenshot, the audit calculator…). */
  intro?: ReactNode;
  children?: ReactNode;
  crumbs?: Crumb[];
  /** Show Start free trial + Book a demo under the lead. */
  cta?: boolean;
  compact?: boolean;
}) {
  return (
    <div className="relative isolate">
      <Aurora className={`aurora-fade ${compact ? 'h-[560px]' : 'h-[860px]'}`} />
      <div aria-hidden="true" className="dot-grid absolute inset-x-0 top-0 -z-10 h-[700px] opacity-50" />
      <Header sticky />
      <main id="main">
        <section className={`mx-auto max-w-[1320px] px-6 md:px-12 ${compact ? 'pb-12 pt-10 md:pt-14' : 'pb-16 pt-10 md:pb-24 md:pt-14'}`}>
          <Breadcrumbs crumbs={crumbs} />
          <div className={`max-w-4xl ${crumbs.length ? 'mt-10 md:mt-14' : 'mt-6 md:mt-12'}`}>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1 className={`display-1 ${eyebrow ? 'mt-6' : ''}`}>{title}</h1>
            {lead && <div className="lead mt-7 max-w-2xl">{lead}</div>}
            {cta && <CtaRow className="mt-9" />}
          </div>
          {intro}
        </section>
        {children}
      </main>
    </div>
  );
}

/** "<strong>Label.</strong> rest" — the prototype's bold-led list items. */
export const lead = (label: string, rest: string) => (
  <>
    <strong>{label}</strong> {rest}
  </>
);
