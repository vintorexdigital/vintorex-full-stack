import Marquee from '@/components/ui/Marquee';
import { MARQUEE_PHRASES } from '@/lib/constants';

export default function BigStatementMarquee() {
  return (
    <section className="py-10 md:py-16" aria-label="Let's build">
      <Marquee items={MARQUEE_PHRASES} variant="big" speed={70} separator="✺" />
    </section>
  );
}
