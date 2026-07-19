import Reveal from '@/components/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import LeadForm from '@/components/LeadForm';
import { BRAND } from '@/lib/constants';

export const metadata = {
  title: 'Contact',
  description: 'Get in touch with Vintorex Digital Solution for a free consultation.',
};

export default function ContactPage() {
  const contacts = [
    { label: 'Office', value: BRAND.address, href: undefined },
    { label: 'Phone', value: BRAND.phone, href: BRAND.phoneHref },
    { label: 'Email', value: BRAND.email, href: `mailto:${BRAND.email}` },
    { label: 'WhatsApp', value: 'Chat on WhatsApp', href: BRAND.whatsapp },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-20 md:py-28">
      <Reveal>
        <SectionLabel>( Say hello )</SectionLabel>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-6xl">
          Contact us
        </h1>
        <p className="mt-4 max-w-2xl text-muted">
          Tell us what you&apos;re building. Enquiries flow straight into our CRM and get routed
          to the right specialist.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-10 md:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <div className="space-y-6 text-sm">
            {contacts.map((c) => (
              <div key={c.label}>
                <h2 className="font-semibold text-paper">{c.label}</h2>
                {c.href ? (
                  <a href={c.href} className="mt-1 block text-vintorex-400 hover:text-paper">
                    {c.value}
                  </a>
                ) : (
                  <p className="mt-1 text-paper/70">{c.value}</p>
                )}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="rounded-2xl border border-white/10 bg-ink-soft p-6">
            <LeadForm source="website" />
          </div>
        </Reveal>
      </div>
    </div>
  );
}
