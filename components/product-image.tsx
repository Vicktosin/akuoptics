'use client';

import Image from 'next/image';
import { useState } from 'react';

const dimensions: Record<string, [number, number]> = {
  'diary-2400.jpg': [2400, 1500],
  'clinical.jpg': [1280, 860],
  'reminders.jpg': [1280, 700],
  'ai-phone.jpg': [1300, 860],
};

export function ProductImage({
  file,
  className = '',
  sizes,
  preload = false,
}: {
  file: string;
  className?: string;
  sizes: string;
  preload?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const [width, height] = dimensions[file] ?? [1280, 860];

  if (failed) {
    return (
      <div className={`flex min-h-64 items-center justify-center bg-[#E7EEF8] ${className}`}>
        <svg viewBox="0 0 400 200" role="img" aria-label="Aku Optics product preview unavailable" className="w-full max-w-md">
          <rect x="20" y="20" width="360" height="160" rx="12" fill="#fff" />
          <path d="M45 60h310M110 60v100" stroke="#C9D6EA" strokeWidth="2" />
          <text x="135" y="110" fontSize="18" fill="#061D3E">
            Your practice. Connected.
          </text>
        </svg>
      </div>
    );
  }

  return (
    <Image
      src={`/aku/${file}`}
      width={width}
      height={height}
      sizes={sizes}
      preload={preload}
      alt={
        file.startsWith('diary')
          ? 'Aku Optics dashboard showing a colour-coded weekly appointment diary'
          : 'Aku Optics connected practice management product screen'
      }
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
