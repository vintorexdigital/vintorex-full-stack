import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import { SERVICES } from '@/lib/constants';

export default function Services() {
  return (
    <section className="mx-auto max-w-site px-4 py-20 md:px-8 md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <Reveal>
          <SectionLabel>( What we do )</SectionLabel>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold tracking-tight md:text-5xl">
            Full-stack capabilities, end to end
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 text-sm text-vintorex-400 hover:text-paper"
          >
            All services
            <ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>
      </div>

      <div className="mt-12 border-t border-white/10">
        {SERVICES.map((s, i) => (
          <Reveal key={s.number} delay={i * 0.04}>
            <Link
              href={s.href}
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-white/10 py-6 transition-colors hover:bg-white/[0.03] md:gap-8 md:px-4"
            >
              <span className="font-mono text-sm text-muted">{s.number}</span>
              <div>
                <h3 className="flex items-center gap-3 font-display text-xl font-medium md:text-2xl">
                  <span className="text-2xl md:hidden">{s.icon}</span>
                  {s.title}
                </h3>
                <p className="mt-1 max-w-xl text-sm text-muted">{s.description}</p>
              </div>
              <ArrowUpRight className="shrink-0 text-muted opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100 group-hover:text-vintorex-400" />
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
