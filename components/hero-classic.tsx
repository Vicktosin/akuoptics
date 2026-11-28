'use client';

import { useCallback, useEffect, useRef, type PointerEvent } from 'react';
import { Header } from './header';
import { Icon } from './icon';
import { useMotion } from './motion';
import { Particles } from './particles';
import { ProductImage } from './product-image';
import { actionClass, trialUrl } from './site';

const waveHeights = [10, 19, 29, 16, 36, 24, 40, 26, 15, 32, 21, 10];
const tilt = (scrollY: number, x: number, y: number) =>
  `perspective(1800px) rotateX(${Math.max(0, 12 - scrollY / 45) - y * 3}deg) rotateY(${x * -5}deg)`;

export function HeroClassic() {
  const { paused, togglePaused } = useMotion();
  const card = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });

  // The dashboard tilts with scroll and pointer. Writing the transform straight
  // to the element avoids re-rendering the hero on every scroll frame.
  const applyTilt = useCallback(() => {
    if (!card.current) return;
    card.current.style.transform = paused ? '' : tilt(window.scrollY, pointer.current.x, pointer.current.y);
  }, [paused]);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(applyTilt);
    };
    applyTilt();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [applyTilt]);

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (paused) return;
    const r = e.currentTarget.getBoundingClientRect();
    pointer.current = { x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 };
    applyTilt();
  };
  const onPointerLeave = () => {
    pointer.current = { x: 0, y: 0 };
    applyTilt();
  };

  return (
    <div className="relative overflow-hidden bg-page text-ink">
      <Header />

      <section
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="relative isolate mx-auto max-w-[1600px] px-6 pb-10 pt-10 md:px-14 md:pt-14"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(var(--hero-grid)_1px,transparent_1px),linear-gradient(90deg,var(--hero-grid)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-10 -z-10 h-[750px] w-[1000px] rounded-full bg-[radial-gradient(ellipse,var(--hero-glow),transparent_65%)] blur-3xl" />
        <Particles paused={paused} />

        <div className="relative flex items-center justify-between gap-5 text-xs tracking-[0.14em] text-muted">
          <p className="flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="pausable absolute inset-0 rounded-full bg-[#DF9A3E] motion-safe:animate-ping" />
              <span className="relative h-2 w-2 rounded-full bg-[#DF9A3E]" />
            </span>
            A NEW VISION FOR INDEPENDENT OPTICIANS
          </p>
          <span className="hidden md:block">LESS ADMIN. MORE HUMAN.</span>
        </div>

        <div className="relative mt-10 grid items-end gap-8 lg:grid-cols-[1fr_0.5fr]">
          <h1 className="text-[clamp(65px,9.6vw,146px)] leading-[0.88] font-medium tracking-[-0.075em]">
            See beyond
            <br />
            the <span className="font-serif font-normal italic text-accent">everyday.</span>
            <span className="text-[#DF9A3E]">↗</span>
          </h1>
          <div className="pb-2 lg:pl-7">
            <p className="max-w-[340px] text-base leading-7 text-muted">
              Your ambition. Our intelligence.
              <br />
              One beautifully connected platform for a practice that’s anything but ordinary.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={trialUrl} className={`${actionClass} bg-[#E7AA58] text-[#061D3E]`}>
                Find your superpower <Icon />
              </a>
              <a href="#product-stage" aria-label="Explore the product" className="flex h-13 w-13 items-center justify-center rounded-full border border-outline transition-transform hover:rotate-45 focus-visible:ring-2">
                <Icon name="arrow" className="rotate-90" />
              </a>
            </div>
            <p className="mt-4 text-xs text-muted">14 days free. No card. No commitment.</p>
          </div>
        </div>

        <div id="product-stage" className="relative mx-auto mt-14 max-w-[1230px] pb-5 pt-8 md:mt-16 md:px-16 md:pt-12">
          <div aria-hidden="true" className="pausable pointer-events-none absolute left-1/2 top-0 h-[500px] w-[940px] -translate-x-1/2 rounded-[50%] border border-[#DF9A3E]/40 shadow-[0_0_70px_#DF9A3E20,inset_0_0_60px_#DF9A3E10] motion-safe:animate-[orbit_20s_ease-in-out_infinite]" />
          <div className="absolute -right-3 top-0 hidden items-center gap-3 rounded-full border border-pill-line bg-pill px-4 py-2.5 text-xs md:flex">
            <span className="h-2 w-2 rounded-full bg-[#E8AE62]" /> YOUR PRACTICE. IN FOCUS. <Icon name="eye" className="h-4 w-4 text-accent" />
          </div>

          <div
            ref={card}
            style={{ transform: tilt(0, 0, 0) }}
            className="relative rounded-xl border border-frame-line bg-frame p-1.5 shadow-[0_30px_70px_#061D3E26,0_-10px_70px_#DF9A3E18] dark:shadow-[0_0_0_8px_#ffffff04,0_35px_90px_#00000080,0_-10px_70px_#DF9A3E18] transition-transform duration-500 motion-reduce:!transform-none md:p-2"
          >
            <div className="flex h-8 items-center gap-1.5 px-3">
              <i className="h-1.5 w-1.5 rounded-full bg-[#E8AE62]" />
              <i className="h-1.5 w-1.5 rounded-full bg-[#8F9CAF]" />
              <i className="h-1.5 w-1.5 rounded-full bg-[#8F9CAF]" />
              <span className="mx-auto pr-7 text-xs text-muted">aku / your everyday, elevated</span>
            </div>
            <ProductImage
              file="diary-2400.jpg"
              preload
              sizes="(min-width: 1230px) 1100px, 100vw"
              className="aspect-[1.9] w-full rounded-md object-cover object-top"
            />
          </div>

          <div className="pausable absolute -left-4 top-28 z-10 hidden w-52 -rotate-6 rounded-xl border border-card-line bg-card p-4 shadow-2xl motion-safe:animate-[float_6s_ease-in-out_infinite] lg:block">
            <div className="mb-4 flex items-center justify-between text-xs text-muted">
              <span>THE RECALL ENGINE</span>
              <Icon name="refresh" className="h-4 w-4 text-accent" />
            </div>
            <p className="text-2xl font-medium tracking-tight">One less thing.</p>
            <p className="mt-2 text-sm leading-5 text-muted">
              Sent. Followed up.
              <br />
              Back in your diary.
            </p>
            <div className="mt-5 flex items-center gap-2 border-t border-line pt-3 text-xs text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E8AE62]" /> Working in the background
            </div>
          </div>

          <div
            className="pausable absolute -right-4 bottom-12 hidden w-60 rounded-xl border border-[#F3CD98] bg-[#E8AE62] p-5 text-[#061D3E] shadow-2xl motion-safe:animate-[float_7s_ease-in-out_infinite] lg:block"
            style={{ animationDelay: '-3s' }}
          >
            <div className="flex items-center justify-between text-xs font-semibold">
              <span>MEET YOUR PLUS ONE</span>
              <Icon name="spark" />
            </div>
            <div aria-hidden="true" className="my-5 flex h-10 items-center justify-center gap-1">
              {waveHeights.map((h, i) => (
                <span
                  key={i}
                  className="pausable w-1.5 rounded-full bg-[#061D3E] motion-safe:animate-[wave_1.2s_ease-in-out_infinite]"
                  style={{ height: h, animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
            <p className="text-lg font-medium tracking-tight">AI, with a human side.</p>
            <p className="mt-1 text-sm">Always on your team.</p>
          </div>
        </div>

        <div className="relative mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 text-xs text-muted">
          <span className="flex items-center gap-2">
            <Icon name="shield" className="h-4 w-4 text-accent" /> UK practices. Your data. Your rules.
          </span>
          <a href="#platform" className="flex min-h-11 items-center gap-3">
            SCROLL TO SEE THE BIGGER PICTURE <span>↓</span>
          </a>
          <button onClick={togglePaused} aria-pressed={paused} className="min-h-11 rounded-full border border-outline px-4 focus-visible:ring-2">
            {paused ? '▶ Resume motion' : 'Ⅱ Pause motion'}
          </button>
        </div>
      </section>
    </div>
  );
}
