import Marquee from '@/components/ui/Marquee';
import { TECH_STACK } from '@/lib/constants';

export default function TechMarquee() {
  return (
    <section aria-label="Tech stack" className="bg-ink-soft">
      <Marquee items={TECH_STACK} variant="small" speed={50} separator="✦" />
    </section>
  );
}
