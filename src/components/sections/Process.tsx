import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import Button from '@/components/ui/Button';
import { PROCESS } from '@/lib/constants';

export default function Process() {
  return (
    <section className="bg-ink-soft px-4 py-20 md:py-28">
      <div className="mx-auto max-w-site md:px-8">
        <Reveal>
          <SectionLabel>( How we work )</SectionLabel>
          <h2 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight md:text-5xl">
            A measured path from insight to growth
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Every engagement runs through four disciplined stages. Clear milestones, real
            reporting, and a team that treats your KPIs like their own.
          </p>
          <div className="mt-6">
            <Button href="/contact" variant="outline">
              Start a project
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p, i) => (
            <Reveal key={p.number} delay={i * 0.08} className="bg-ink-soft p-8">
              <span className="font-display text-5xl font-semibold text-vintorex-400">
                {p.number}
              </span>
              <h3 className="mt-5 font-display text-xl font-medium">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{p.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
