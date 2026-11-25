'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';

const MotionContext = createContext<{ paused: boolean; togglePaused: () => void }>({
  paused: false,
  togglePaused: () => {},
});

export const useMotion = () => useContext(MotionContext);

/**
 * Holds the "Pause motion" state. CSS animations marked with the `pausable`
 * class are paused through the data-motion attribute (see globals.css), so the
 * static sections can stay server components.
 */
export function MotionProvider({ className, children }: { className?: string; children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  return (
    <MotionContext.Provider value={{ paused, togglePaused: () => setPaused(p => !p) }}>
      <div data-motion={paused ? 'paused' : 'running'} className={className}>
        {children}
      </div>
    </MotionContext.Provider>
  );
}
