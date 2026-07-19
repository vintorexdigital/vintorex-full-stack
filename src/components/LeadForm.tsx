'use client';

import { useState } from 'react';
import { API_BASE, SERVICES } from '@/lib/constants';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function LeadForm({ source = 'website' }: { source?: string }) {
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setMessage('');

    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get('name') || ''),
      email: String(form.get('email') || ''),
      phone: String(form.get('phone') || ''),
      company: String(form.get('company') || ''),
      serviceInterestedIn: String(form.get('serviceInterestedIn') || ''),
      budgetRange: String(form.get('budgetRange') || ''),
      message: String(form.get('message') || ''),
      source,
      consentGiven: (form.get('consentGiven') === 'on'),
    };

    try {
      const res = await fetch(`${API_BASE}/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || 'Something went wrong');
      }
      setStatus('success');
      setMessage('Thanks! Our team will reach out shortly.');
      e.currentTarget.reset();
    } catch (err) {
      setStatus('error');
      setMessage(err instanceof Error ? err.message : 'Submission failed');
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-6 text-green-800">
        <p className="font-medium">{message}</p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-3 text-sm font-medium underline"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name *" name="name" required />
        <Field label="Email" name="email" type="email" />
        <Field label="Phone" name="phone" type="tel" />
        <Field label="Company" name="company" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          label="Service interested in"
          name="serviceInterestedIn"
          options={SERVICES.map((s) => ({ value: s.href, label: s.title }))}
        />
        <SelectField
          label="Budget range"
          name="budgetRange"
          options={[
            { value: 'low', label: 'Low' },
            { value: 'medium', label: 'Medium' },
            { value: 'high', label: 'High' },
          ]}
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">Message</label>
        <textarea
          name="message"
          rows={4}
          className="w-full rounded-xl border border-white/15 bg-ink px-3 py-2 text-sm text-paper placeholder:text-muted focus:border-vintorex focus:outline-none focus:ring-2 focus:ring-vintorex/20"
          placeholder="Tell us about your project..."
        />
      </div>

      <label className="flex items-start gap-2 text-sm text-gray-600">
        <input type="checkbox" name="consentGiven" className="mt-1" />
        <span>
          I agree to be contacted about my enquiry and accept the privacy policy. (GDPR-style consent)
        </span>
      </label>

      {status === 'error' && <p className="text-sm text-red-600">{message}</p>}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="rounded-full px-6 py-3 text-sm font-medium text-white disabled:opacity-60"
        style={{ background: 'rgb(124, 58, 237)' }}
      >
        {status === 'submitting' ? 'Sending...' : 'Send enquiry'}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
        <label className="mb-1 block text-sm font-medium text-paper/80">
          {label}
        </label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[rgb(77,10,164)] focus:outline-none focus:ring-2 focus:ring-[rgb(77,10,164)]/20"
      />
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: { value: string; label: string }[];
}) {
  return (
    <div>
        <label className="mb-1 block text-sm font-medium text-paper/80">{label}</label>
      <select
        name={name}
        className="w-full rounded-xl border border-white/15 bg-ink px-3 py-2 text-sm text-paper placeholder:text-muted focus:border-vintorex focus:outline-none focus:ring-2 focus:ring-vintorex/20"
      >
        <option value="">Select...</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
