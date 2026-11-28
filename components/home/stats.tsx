import { CountUp } from '../count-up';

/** Big figures in one rounded strip; numbers count up as they scroll in. */
export function Stats({ items }: { items: { value: string; label: string }[] }) {
  const cols = items.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3';
  return (
    <section aria-label="Aku in numbers" className="relative px-4 pt-20 md:px-8 md:pt-28">
      <div data-reveal className={`mx-auto grid max-w-[1320px] overflow-hidden rounded-[28px] border border-line bg-surface shadow-[var(--card-shadow)] ${cols}`}>
        {items.map((s, i) => (
          <div
            key={s.value}
            data-reveal-item
            className={`relative px-8 py-9 md:px-9 md:py-12 ${i > 0 ? 'border-t border-line sm:[&:nth-child(2)]:border-t-0 sm:[&:nth-child(even)]:border-l lg:border-l lg:border-t-0' : ''}`}
          >
            <span className="font-mono text-xs font-semibold text-subtle">0{i + 1}</span>
            <p className="mt-4 bg-gradient-to-br from-ink via-ink to-accent bg-clip-text text-[clamp(48px,4.6vw,68px)] font-extrabold leading-none tracking-[-0.045em] text-transparent dark:from-white dark:via-[#cfe0ff] dark:to-[#6fa8ff]">
              <CountUp value={s.value} />
            </p>
            <p className="mt-5 max-w-[17rem] text-[16px] leading-relaxed text-muted">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
