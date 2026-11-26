'use client';

import { useEffect } from 'react';
import { Icon } from './icon';

type Theme = 'light' | 'dark';

const applyTheme = (theme: Theme) => {
  document.documentElement.dataset.theme = theme;
};

const savedTheme = (): Theme | null => {
  try {
    const t = localStorage.getItem('theme');
    return t === 'light' || t === 'dark' ? t : null;
  } catch {
    return null;
  }
};

/**
 * The initial theme is set by the inline script in app/layout.tsx. Icons and
 * labels swap with `dark:` classes, so this needs no React state and can't
 * mismatch during hydration.
 */
export function ThemeToggle({ className = '' }: { className?: string }) {
  // Until the visitor picks a theme, keep following the OS setting live.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      if (!savedTheme()) applyTheme(mq.matches ? 'dark' : 'light');
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const toggle = () => {
    const next: Theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem('theme', next);
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={`flex h-10 w-10 items-center justify-center rounded-full ${className}`}
    >
      <Icon name="moon" className="h-[18px] w-[18px] dark:hidden" />
      <Icon name="sun" className="hidden h-[18px] w-[18px] dark:block" />
      <span className="sr-only dark:hidden">Switch to dark theme</span>
      <span className="sr-only hidden dark:inline">Switch to light theme</span>
    </button>
  );
}
