/* eslint-disable @next/next/no-img-element */

/** The Aku icon on its own: navy version on light backgrounds, reversed on dark. */
export function LogoMark({ className = '' }: { className?: string }) {
  return (
    <>
      <img src="/aku/aku-icon-colour.svg" alt="" width={392} height={328} className={`dark:hidden ${className}`} />
      <img src="/aku/aku-icon-reversed.svg" alt="" width={392} height={328} className={`hidden dark:block ${className}`} />
    </>
  );
}

/** The full Aku Optics logo (icon, AKU, OPTICS), swapped for the reversed version in dark mode. */
export function LogoFull({ className = '' }: { className?: string }) {
  return (
    <>
      <img src="/aku/aku-horizontal-colour.svg" alt="Aku Optics" width={227} height={86} className={`dark:hidden ${className}`} />
      <img src="/aku/aku-horizontal-reversed.svg" alt="Aku Optics" width={227} height={86} className={`hidden dark:block ${className}`} />
    </>
  );
}
