'use client';

import { useEffect, useRef } from 'react';

export function Particles({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    let frame = 0;
    let tick = 0;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const resize = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < 100; i++) {
        const angle = i * 2.399 + tick * 0.001;
        const radius = 90 + i * 4;
        const x = canvas.width * 0.68 + Math.cos(angle) * radius * 1.35;
        const y = canvas.height * 0.4 + Math.sin(angle) * radius * 0.7;
        ctx.beginPath();
        ctx.arc(x, y, i % 5 === 0 ? 2 : 1, 0, Math.PI * 2);
        ctx.fillStyle = i % 3 === 0 ? '#DF9A3E' : '#7890AA';
        ctx.fill();
        if (i % 5 === 0) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + Math.cos(angle) * 35, y + Math.sin(angle) * 18);
          ctx.strokeStyle = '#DF9A3E30';
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
      if (!paused && !reduceMotion.matches) {
        tick++;
        frame = requestAnimationFrame(draw);
      }
    };
    draw();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, [paused]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
