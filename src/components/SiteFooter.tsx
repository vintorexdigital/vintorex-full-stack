import Link from 'next/link';
import { BRAND, NAV_LINKS, SERVICES } from '@/lib/constants';
import NewsletterSignup from './NewsletterSignup';

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-ink-soft text-paper/70">
      <div className="mx-auto grid max-w-site gap-10 px-4 py-16 md:grid-cols-2 lg:grid-cols-4 md:px-8">
        <div>
          <div className="flex items-center gap-2 font-semibold text-paper">
            <span
              className="grid h-8 w-8 place-items-center rounded-lg text-white"
              style={{ background: BRAND.primary }}
            >
              V
            </span>
            Vintorex
          </div>
          <p className="mt-4 max-w-xs text-sm text-muted">{BRAND.tagline}</p>
          <div className="mt-5 flex gap-3">
            {Object.entries(BRAND.social).map(([key, url]) => (
              <a
                key={key}
                href={url}
                aria-label={key}
                target="_blank"
                rel="noreferrer"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-muted transition-colors hover:border-vintorex hover:text-paper"
              >
                {key[0].toUpperCase()}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-paper">Company</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-paper">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-paper">Services</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {SERVICES.slice(0, 6).map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="transition-colors hover:text-paper">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-paper">Contact</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>{BRAND.address}</li>
            <li>
              <a href={BRAND.phoneHref} className="transition-colors hover:text-paper">
                {BRAND.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${BRAND.email}`} className="transition-colors hover:text-paper">
                {BRAND.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-6 text-center text-xs text-muted md:px-8">
        <div className="mx-auto mb-5 max-w-md">
          <p className="mb-2 text-sm text-paper/80">Get content & product updates</p>
          <NewsletterSignup />
        </div>
        © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
      </div>
    </footer>
  );
}
