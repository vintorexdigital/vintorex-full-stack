'use client';

import { motion } from 'framer-motion';
import { TESTIMONIALS } from '@/lib/constants';

export default function Testimonial() {
  const t = TESTIMONIALS[0];
  return (
    <section className="px-4 py-24 md:py-36">
      <div className="mx-auto max-w-4xl text-center">
        <motion.figure
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="font-display text-6xl text-vintorex-400">“</span>
          <blockquote className="mt-2 font-display text-2xl font-medium leading-snug tracking-tight md:text-4xl">
            {t.quote}
          </blockquote>
          <figcaption className="mt-8 text-sm uppercase tracking-[0.2em] text-muted">
            — {t.author}
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
