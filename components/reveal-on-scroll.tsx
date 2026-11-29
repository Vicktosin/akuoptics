'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Entrance animations, each played once, the first time an element scrolls
 * into view (scrolling back up never replays or reverses them):
 * - `[data-reveal]` slides up; its `[data-reveal-item]` children follow one after another.
 * - `.tilt-in` (product screenshots) leans back, then straightens.
 * Re-runs on every page change, since the layout (and this component) stays mounted.
 */
export function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const easing = 'cubic-bezier(.2,.7,.2,1)';
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          if (el.classList.contains('tilt-in')) {
            el.animate(
              [
                { transform: 'perspective(1600px) rotateX(16deg) translateY(48px) scale(0.95)', opacity: 0.4 },
                { transform: 'perspective(1600px) rotateX(0deg) translateY(0) scale(1)', opacity: 1 },
              ],
              { duration: 1100, easing, fill: 'backwards' },
            );
            return;
          }
          const items = el.querySelectorAll<HTMLElement>('[data-reveal-item]');
          const targets = items.length ? [...items] : [el];
          targets.forEach((t, i) =>
            t.animate(
              [
                { transform: 'translateY(36px)', opacity: 0 },
                { transform: 'translateY(0)', opacity: 1 },
              ],
              { duration: 900, delay: i * 90, easing, fill: 'backwards' },
            ),
          );
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    document.querySelectorAll('[data-reveal], .tilt-in').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
