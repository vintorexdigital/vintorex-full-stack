'use client';

import { useState } from 'react';
import { API_BASE } from '@/lib/constants';

// Newsletter opt-in. Captured leads are tagged source = newsletter_signup
// and routed into the CRM Lead Generation module.
export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch(`${API_BASE}/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: email.split('@')[0],
          email,
          source: 'newsletter_signup',
          consentGiven: true,
        }),
      });
      if (!res.ok) throw new Error('Subscription failed');
      setDone(true);
    } catch {
      setError('Could not subscribe. Try again.');
    }
  }

  if (done) {
    return <p className="text-sm text-green-600">Subscribed! Watch your inbox for updates.</p>;
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-2 sm:flex-row">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@company.com"
        className="flex-1 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white placeholder:text-gray-400 focus:outline-none"
      />
      <button
        type="submit"
        className="rounded-full px-5 py-2 text-sm font-medium text-white"
        style={{ background: 'rgb(124, 58, 237)' }}
      >
        Sign Up
      </button>
      {error && <span className="text-xs text-red-300">{error}</span>}
    </form>
  );
}
