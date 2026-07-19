import Marquee from '@/components/ui/Marquee';
import Button from '@/components/ui/Button';
import { CTA_KEYWORDS } from '@/lib/constants';

export default function CtaBand() {
  return (
    <section className="px-4 py-20 md:py-28">
      <div className="mx-auto max-w-site md:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-vintorex/30 via-ink-soft to-ink px-6 py-16 text-center md:px-12 md:py-24">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-vintorex/30 blur-3xl" />
          <h2 className="relative mx-auto max-w-3xl font-display text-4xl font-semibold tracking-tight md:text-6xl">
            Ready to grow online?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-paper/70">
            Tell us about your goals and we&apos;ll map a data-driven plan that pays for itself.
          </p>
          <div className="relative mt-9 flex flex-wrap items-center justify-center gap-3">
            <Button href="/contact">Get a free consultation</Button>
            <Button href="/services" variant="outline">
              See what we do
            </Button>
          </div>
        </div>
      </div>
      <div className="mt-16">
        <Marquee items={CTA_KEYWORDS} variant="small" speed={55} separator="✺" />
      </div>
    </section>
  );
}
