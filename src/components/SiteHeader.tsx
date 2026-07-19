'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BRAND, NAV_LINKS } from '@/lib/constants';
import { cn } from '@/lib/utils';
import Button from './ui/Button';

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(
    () => typeof window !== 'undefined' && window.scrollY > 24,
  );
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    // Close the mobile menu on route change — necessary because the layout persists.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        scrolled
          ? 'border-b border-white/10 bg-ink/80 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-site items-center justify-between px-4 md:px-8">
        <Link href="/" className="flex items-center gap-2 font-semibold text-paper">
          <span
            className="grid h-8 w-8 place-items-center rounded-lg text-white"
            style={{ background: BRAND.primary }}
          >
            V
          </span>
          <span className="text-sm leading-tight">
            Vintorex
            <span className="block text-xs font-normal text-muted">Digital Solution</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                'group relative text-sm text-paper/70 transition-colors hover:text-paper',
                pathname === l.href && 'text-paper',
              )}
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-vintorex transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden md:inline-flex">
            <Button href="/contact" variant="primary" className="px-5 py-2">
              Get a quote
            </Button>
          </span>
          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            className="rounded-md p-2 text-paper md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              {open ? (
                <path d="M5 5l14 14M19 5L5 19" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="border-t border-white/10 bg-ink/95 px-4 py-6 backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-3 text-lg text-paper/80 hover:bg-white/5 hover:text-paper"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-3 rounded-full bg-vintorex px-5 py-3 text-center text-sm font-medium text-white"
              >
                Get a quote
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
