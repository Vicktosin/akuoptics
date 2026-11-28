/* eslint-disable @next/next/no-img-element */

const phrases = ['INDEPENDENT BY NATURE', 'CONNECTED BY AKU', 'POWERED BY POSSIBILITY', 'BUILT AROUND YOU'];

/** Scrolling brand band in the deep navy of the Aku icon, with the icon between phrases. */
export function Ticker() {
  return (
    <div
      role="marquee"
      className="flex overflow-hidden bg-[#061D3E] py-5 text-white"
      aria-label="One platform: diary, clinical records, recalls, dispensing and AI"
    >
      <div aria-hidden="true" className="pausable flex min-w-max gap-12 pr-12 text-sm font-semibold tracking-[0.16em] motion-safe:animate-[ticker_35s_linear_infinite]">
        {[0, 1, 2].map(i => (
          <div key={i} className="flex gap-12">
            {phrases.map(t => (
              <span key={t} className="flex items-center gap-12">
                {t}
                <img src="/aku/aku-icon-reversed.svg" alt="" width={34} height={28} className="h-7 w-auto drop-shadow-[0_2px_6px_rgba(6,29,62,0.35)]" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
