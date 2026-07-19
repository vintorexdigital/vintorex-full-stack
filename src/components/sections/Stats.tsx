import Reveal from '@/components/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import Counter from '@/components/ui/Counter';
import { STATS } from '@/lib/constants';

export default function Stats() {
  return (
    <section className="mx-auto max-w-site px-4 py-20 md:px-8 md:py-28">
      <Reveal>
        <SectionLabel>( By the numbers )</SectionLabel>
      </Reveal>
      <div className="mt-10 grid grid-cols-2 gap-y-12 border-t border-white/10 pt-12 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="px-2">
            <div className="font-display text-5xl font-semibold tracking-tight text-paper md:text-7xl">
              <Counter target={s.value} suffix={s.suffix} />
            </div>
            <p className="mt-3 text-sm uppercase tracking-[0.15em] text-muted">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
