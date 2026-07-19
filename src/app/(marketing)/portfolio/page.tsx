import Reveal from '@/components/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import { WORK } from '@/lib/constants';

export const metadata = {
  title: 'Portfolio',
  description: 'Case studies across web design, industrial design and paid media.',
};

const GRADIENTS = [
  'from-violet-600/40 to-fuchsia-500/20',
  'from-sky-600/40 to-indigo-500/20',
  'from-amber-500/40 to-rose-500/20',
  'from-emerald-600/40 to-teal-500/20',
  'from-rose-600/40 to-purple-500/20',
  'from-cyan-600/40 to-blue-500/20',
];

export default function PortfolioPage() {
  return (
    <div className="mx-auto max-w-site px-4 py-20 md:px-8 md:py-28">
      <Reveal>
        <SectionLabel>( Selected work )</SectionLabel>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-6xl">
          Portfolio & Case Studies
        </h1>
        <p className="mt-4 max-w-2xl text-muted">
          A selection of work spanning web, product and performance marketing.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {WORK.map((w, i) => (
          <Reveal key={w.slug} delay={(i % 3) * 0.06}>
            <article
              id={w.slug}
              className="overflow-hidden rounded-2xl border border-white/10 bg-ink-soft"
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
                <h2 className="font-display text-xl font-medium">{w.title}</h2>
                <p className="mt-1 text-sm text-muted">{w.industry}</p>
                <p className="mt-3 text-sm text-paper/70">{w.summary}</p>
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
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
