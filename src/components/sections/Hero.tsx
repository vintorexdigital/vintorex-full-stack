'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Button from '@/components/ui/Button';
import { BRAND } from '@/lib/constants';

const HEADLINE_LINE_1 = ['Turning data'];
const HEADLINE_LINE_2 = ['into measurable', 'growth'];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-[-10%] h-[520px] w-[520px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.55), transparent 70%)' }}
      />

      <motion.div style={{ y, opacity }} className="mx-auto w-full max-w-site px-4 md:px-8">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-block rounded-full border border-vintorex/40 bg-vintorex/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-vintorex-400"
        >
          Coimbatore · Digital Marketing & Technology
        </motion.span>

        <h1 className="mt-6 font-display text-5xl font-semibold leading-[0.95] tracking-tight sm:text-6xl md:text-7xl lg:text-[5.5rem]">
          {HEADLINE_LINE_1.map((word, i) => (
            <Word key={i} delay={0.2 + i * 0.08}>
              {word}
            </Word>
          ))}
          <br />
          <span className="text-paper/90">
            {HEADLINE_LINE_2.map((word, i) => (
              <Word key={i} delay={0.45 + i * 0.08}>
                {word}{' '}
              </Word>
            ))}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-8 max-w-xl text-lg text-muted"
        >
          {BRAND.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.85 }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <Button href="/contact">Start a project</Button>
          <Button href="/services" variant="outline">
            Explore services
          </Button>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-muted">Scroll to explore</span>
        <div className="mx-auto mt-2 h-8 w-px animate-bounce-soft bg-gradient-to-b from-vintorex to-transparent" />
      </div>
    </section>
  );
}

function Word({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="inline-block overflow-hidden align-bottom">
      <motion.span
        className="inline-block"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}
