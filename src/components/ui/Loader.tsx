'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { BRAND } from '@/lib/constants';

function shouldSkip() {
  if (typeof window === 'undefined') return false;
  return sessionStorage.getItem('vx_visited') === '1';
}

// Brief first-load loader: counts 0 -> 100 then fades out.
// Skipped on repeat visits within the same session.
export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [hidden] = useState(shouldSkip);
  const pathname = usePathname();

  useEffect(() => {
    if (hidden) return;
    sessionStorage.setItem('vx_visited', '1');

    let raf = 0;
    const start = performance.now();
    const duration = 1100;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setProgress(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [hidden, pathname]);

  if (hidden) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink transition-opacity duration-500 ${
        done ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      aria-hidden={done}
    >
      <span
        className="grid h-12 w-12 place-items-center rounded-xl text-lg font-bold text-white"
        style={{ background: BRAND.primary }}
      >
        V
      </span>
      <div className="mt-8 h-px w-48 overflow-hidden bg-white/10">
        <div
          className="h-full bg-vintorex transition-[width] duration-100 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className="mt-3 font-mono text-xs text-muted">{progress}%</span>
    </div>
  );
}
