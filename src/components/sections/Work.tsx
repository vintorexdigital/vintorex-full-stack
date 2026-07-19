import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import { WORK } from '@/lib/constants';

const GRADIENTS = [
  'from-violet-600/40 to-fuchsia-500/20',
  'from-sky-600/40 to-indigo-500/20',
  'from-amber-500/40 to-rose-500/20',
  'from-emerald-600/40 to-teal-500/20',
  'from-rose-600/40 to-purple-500/20',
  'from-cyan-600/40 to-blue-500/20',
];

export default function Work() {
  return (
    <section className="mx-auto max-w-site px-4 py-20 md:px-8 md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <Reveal>
          <SectionLabel>( Selected work )</SectionLabel>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold tracking-tight md:text-5xl">
            Case studies that moved the needle
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-2 text-sm text-vintorex-400 hover:text-paper"
          >
            View all work
            <ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {WORK.map((w, i) => (
          <Reveal key={w.slug} delay={(i % 3) * 0.06}>
            <Link
              href={`/portfolio#${w.slug}`}
              className="group block overflow-hidden rounded-2xl border border-white/10 bg-ink-soft transition-colors hover:border-vintorex/50"
            >
              <div
                className={`relative aspect-[4/3] overflow-hidden bg-gradient-to-br ${
                  GRADIENTS[i % GRADIENTS.length]
                }`}
              >
                <div className="absolute inset-0 grid place-items-center font-display text-3xl font-semibold text-white/90">
                  {w.client}
                </div>
                <span className="absolute right-3 top-3 rounded-full bg-black/40 px-3 py-1 text-xs text-white backdrop-blur">
                  {w.year}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-medium">{w.title}</h3>
                <p className="mt-1 text-sm text-muted">{w.industry}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {w.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 px-3 py-1 text-xs text-paper/70"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-sm text-vintorex-400">
                  {w.url}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
