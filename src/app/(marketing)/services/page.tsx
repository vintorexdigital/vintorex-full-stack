import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import { SERVICES } from '@/lib/constants';

export const metadata = {
  title: 'Services',
  description: 'Full-stack web, app development, ads, SEO, cloud and CRM automation services.',
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-site px-4 py-20 md:px-8 md:py-28">
      <Reveal>
        <SectionLabel>( What we do )</SectionLabel>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-6xl">
          Services
        </h1>
        <p className="mt-4 max-w-2xl text-muted">
          End-to-end digital capabilities — from first click to closed deal.
        </p>
      </Reveal>

      <div className="mt-12 space-y-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
        {SERVICES.map((s, i) => (
          <Reveal key={s.number} delay={i * 0.03}>
            <section
              id={s.href.split('#')[1]}
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 bg-ink p-6 transition-colors hover:bg-ink-soft md:gap-8 md:p-8"
            >
              <span className="font-mono text-sm text-muted">{s.number}</span>
              <div>
                <h2 className="flex items-center gap-3 font-display text-xl font-medium md:text-2xl">
                  <span className="text-2xl">{s.icon}</span>
                  {s.title}
                </h2>
                <p className="mt-1 max-w-xl text-muted">{s.description}</p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1 justify-self-start rounded-full border border-vintorex/50 px-4 py-2 text-sm font-medium text-vintorex-400 transition-colors hover:bg-vintorex hover:text-white md:justify-self-end"
              >
                Enquire
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </section>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
