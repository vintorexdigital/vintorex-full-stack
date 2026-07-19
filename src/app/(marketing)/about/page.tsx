import Reveal from '@/components/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import { BRAND } from '@/lib/constants';

export const metadata = {
  title: 'About',
  description: 'Meet the Coimbatore team turning data into measurable results.',
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-20 md:py-28">
      <Reveal>
        <SectionLabel>( Who we are )</SectionLabel>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-6xl">
          About Vintorex
        </h1>
        <p className="mt-4 text-lg text-muted">{BRAND.tagline}</p>
      </Reveal>

      <Reveal delay={0.05}>
        <h2 className="mt-12 font-display text-2xl font-semibold">Our story</h2>
        <p className="mt-3 text-paper/70">
          Vintorex Digital Solution is a Coimbatore-based digital marketing and technology
          agency. We blend fresh creative ideas with proven, data-driven methods across SEO,
          social, content, email and analytics to help businesses grow online.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <h2 className="mt-12 font-display text-2xl font-semibold">The team</h2>
        <ul className="mt-4 space-y-3 text-paper/70">
          <li>
            <span className="font-medium text-paper">Digital Marketing Expert / Proprietor</span> —
            strategy, growth and client partnerships.
          </li>
          <li>
            <span className="font-medium text-paper">Design Team</span> — UI/UX, branding and
            creative production.
          </li>
        </ul>
      </Reveal>
    </div>
  );
}
