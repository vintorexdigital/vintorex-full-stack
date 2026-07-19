import Reveal from '@/components/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';

export const metadata = {
  title: 'Blog',
  description: 'SEO content, marketing playbooks and product notes from Vintorex.',
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 md:py-28">
      <Reveal>
        <SectionLabel>( Reading room )</SectionLabel>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-6xl">
          Blog & Resources
        </h1>
        <p className="mt-4 text-muted">
          The content engine is being migrated from the WordPress site. New articles arrive soon.
        </p>
      </Reveal>
      <Reveal delay={0.05}>
        <p className="mt-8 rounded-2xl border border-white/10 bg-ink-soft p-6 text-sm text-muted">
          Migration note: existing posts, portfolio items and testimonials are seeded into
          MongoDB via the WordPress REST API export → transform → seed pipeline.
        </p>
      </Reveal>
    </div>
  );
}
