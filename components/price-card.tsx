import type { ReactNode } from 'react';
import { Icon } from './icon';
import { trialUrl } from './site';
import { Button, CheckList } from './ui';

/** Aku Core at £249 a month, with a glowing gold edge (home and pricing). */
export function CorePriceCard({ items, actions }: { items: ReactNode[]; actions?: ReactNode }) {
  return (
    <div className="relative rounded-[30px] bg-gradient-to-br from-[#f6cd84] via-[#df9a3e]/70 to-accent/50 p-[1.5px] shadow-[0_40px_80px_-40px_rgba(223,154,62,0.55)]">
      <div className="relative h-full overflow-hidden rounded-[28.5px] bg-surface p-8 md:p-10">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgba(223,154,62,0.28),transparent)]" />
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-gold-ink">Aku Core</p>
        <p className="mt-4 flex items-end gap-3">
          <span className="text-[clamp(64px,7vw,92px)] font-extrabold leading-[0.9] tracking-[-0.05em]">£249</span>
          <span className="pb-2 font-mono text-sm text-muted">a month</span>
        </p>
        <div className="my-8 h-px bg-gradient-to-r from-line-strong via-line to-transparent" />
        <CheckList items={items} className="text-[16px]" />
        <div className="mt-9 flex flex-wrap gap-3">
          {actions ?? (
            <Button href={trialUrl}>
              Start free trial <Icon className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
