'use client';

import { useEffect, useState } from 'react';
import { demoUrl, trialUrl } from './site';

/**
 * Phone-only bar pinned to the bottom of the screen with the two main actions,
 * as in the prototype. It slides in once the visitor has scrolled past the top
 * of the page, so it never covers the hero.
 */
export function MobileDock() {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden={!shown}
      className={`fixed inset-x-0 bottom-0 z-40 flex gap-2.5 border-t border-line bg-surface/95 px-4 pb-[calc(10px+env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-10px_30px_-12px_rgba(6,29,62,0.25)] transition-transform duration-300 md:hidden ${
        shown ? 'translate-y-0' : 'pointer-events-none translate-y-full'
      }`}
    >
      <a href={trialUrl} tabIndex={shown ? 0 : -1} className="btn btn-gold btn-sm flex-1 !px-3">
        Start free trial
      </a>
      <a href={demoUrl} tabIndex={shown ? 0 : -1} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm flex-1 !px-3">
        Book a demo
      </a>
    </div>
  );
}
