'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { cn } from '@/lib/utils';

type MarqueeProps = {
  items: string[];
  variant?: 'big' | 'small';
  speed?: number; // px/sec
  direction?: 'left' | 'right';
  separator?: string;
  className?: string;
};

// Infinite horizontal marquee powered by GSAP.
// Renders the item list twice and translates the track by -50% on a loop.
export default function Marquee({
  items,
  variant = 'small',
  speed = 60,
  direction = 'left',
  separator = '✦',
  className,
}: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const distance = track.scrollWidth / 2;
      const duration = distance / speed;
      gsap.fromTo(
        track,
        { x: direction === 'left' ? 0 : -distance },
        {
          x: direction === 'left' ? -distance : 0,
          duration,
          ease: 'none',
          repeat: -1,
        },
      );
    }, track);

    return () => ctx.revert();
  }, [items, speed, direction]);

  const big = variant === 'big';

  const renderItems = (key: string) => (
    <div
      key={key}
      className={cn('flex shrink-0 items-center', big ? 'gap-10 pr-10' : 'gap-6 pr-6')}
      aria-hidden={key === 'b'}
    >
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-6 whitespace-nowrap">
          {big ? (
            <span className="font-display text-[14vw] font-semibold leading-none tracking-tight text-transparent md:text-[10vw] [-webkit-text-stroke:1px_rgba(245,245,240,0.55)]">
              {item}
            </span>
          ) : (
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-paper/80">
              {item}
            </span>
          )}
          <span
            className={cn(
              'text-vintorex',
              big ? 'text-3xl md:text-6xl' : 'text-xs',
            )}
            aria-hidden
          >
            {separator}
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={cn(
        'relative w-full overflow-hidden',
        big ? 'py-2' : 'border-y border-white/10 py-4',
        className,
      )}
    >
      <div ref={trackRef} className="flex w-max">
        {renderItems('a')}
        {renderItems('b')}
      </div>
    </div>
  );
}
