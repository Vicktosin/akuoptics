'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Icon } from './icon';
import { LogoFull } from './logo-mark';
import { mobileExtraLinks, navLinks, trialUrl } from './site';
import { ThemeToggle } from './theme-toggle';

/** Header buttons: soft orange outline, full orange on hover. */
const outlineBtn =
  'border border-[#DF9A3E]/60 transition-colors hover:border-[#DF9A3E] hover:text-gold-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF9A3E] focus-visible:ring-offset-2 focus-visible:ring-offset-page';

/** Is `href` the current page, or the section the current page sits in? */
function isCurrent(pathname: string, href: string) {
  if (href === '/') return pathname === '/';
  if (href === '/platform' && pathname.startsWith('/features/')) return true;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header({ sticky = false }: { sticky?: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`z-40 shadow-[0_6px_24px_-12px_rgba(6,29,62,0.22)] dark:shadow-[0_8px_28px_-12px_rgba(0,0,0,0.7)] ${
        // pinned headers sit over scrolling content, so they need a near-solid background
        sticky ? 'sticky top-0 bg-white dark:bg-[#061a38]' : 'relative bg-white/70 dark:bg-[#061D3E]/55'
      }`}
    >
      <div className="relative mx-auto flex h-18 max-w-[1440px] items-center justify-between gap-5 px-5 md:px-8 xl:px-14">
        <Link href="/" aria-label="Aku Optics home" className="flex min-h-11 shrink-0 items-center rounded-md focus-visible:ring-2 focus-visible:ring-[#DF9A3E]">
          <LogoFull className="h-9 w-auto md:h-10" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 text-[15px] font-semibold lg:flex xl:gap-8">
          {navLinks.map(([label, href]) => {
            const current = isCurrent(pathname, href);
            return (
              <Link
                key={label}
                href={href}
                aria-current={current ? 'page' : undefined}
                className={`relative flex min-h-11 items-center transition-colors hover:text-accent focus-visible:ring-2 ${current ? 'text-accent' : ''}`}
              >
                {label}
                {current && <span className="absolute inset-x-0 bottom-1.5 h-0.5 rounded-full bg-gradient-to-r from-gold to-accent" />}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 xl:gap-5">
          <ThemeToggle className={outlineBtn} />
          <a href={trialUrl} className="hidden min-h-10 items-center text-sm font-semibold transition-colors hover:text-gold-ink xl:flex">
            Sign in
          </a>
          <a href={trialUrl} className={`${outlineBtn} hidden h-10 items-center gap-2 rounded-xl px-4 text-sm font-semibold md:inline-flex`}>
            Start free trial <Icon className="h-4 w-4" />
          </a>
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className={`${outlineBtn} flex h-10 w-10 items-center justify-center rounded-full lg:hidden`}
          >
            <Icon name={open ? 'x' : 'menu'} className="h-[18px] w-[18px]" />
          </button>
        </div>

        {open && (
          <nav
            id="mobile-menu"
            aria-label="Mobile"
            className="absolute inset-x-3 top-[76px] max-h-[calc(100svh-96px)] overflow-y-auto rounded-2xl border border-line bg-surface p-2 text-ink shadow-2xl lg:hidden"
          >
            {[['Home', '/'] as [string, string], ...navLinks, ...mobileExtraLinks].map(([label, href]) => {
              const current = isCurrent(pathname, href);
              return (
                <Link
                  key={label}
                  href={href}
                  aria-current={current ? 'page' : undefined}
                  className={`flex min-h-13 items-center justify-between rounded-xl px-4 text-[17px] font-bold hover:bg-chip ${current ? 'text-accent' : ''}`}
                >
                  {label}
                  <Icon className="h-4 w-4 text-subtle" />
                </Link>
              );
            })}
            <a href={trialUrl} className="flex min-h-13 items-center justify-between rounded-xl px-4 text-[17px] font-bold hover:bg-chip">
              Sign in
              <Icon className="h-4 w-4 text-subtle" />
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
