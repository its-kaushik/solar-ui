'use client';

import { useState, useSyncExternalStore } from 'react';
import { Send, Loader2 } from 'lucide-react';
import { getAttribution, trackLead } from '@/lib/analytics';
import { CALLBACK_PROMISE } from '@/lib/site';

/** ?city=<slug> from a city page pre-fills the location so the visitor only adds their sector. */
const CITY_PREFILL: Record<string, string> = {
  faridabad: 'Faridabad, Haryana — Sector ',
  gurgaon: 'Gurgaon, Haryana — ',
  delhi: 'Delhi — ',
  'chhatarpur-farmhouses': 'Farmhouse — ',
  'south-delhi': 'South Delhi — ',
  'west-delhi': 'West Delhi — ',
};

interface ContactFormProps {
  compact?: boolean;
}

const noopSubscribe = () => () => {};

/** Reads a query param on the client; null during SSR/hydration (no Suspense boundary needed). */
function useQueryParam(name: string): string | null {
  return useSyncExternalStore(
    noopSubscribe,
    () => new URLSearchParams(window.location.search).get(name),
    () => null
  );
}

export default function ContactForm(props: ContactFormProps) {
  const city = useQueryParam('city');
  const type = useQueryParam('type');
  const citySlug = city && CITY_PREFILL[city] ? city : undefined;
  // Remount with pre-filled initial state once the URL is known on the client.
  return (
    <ContactFormFields
      key={citySlug ?? 'default'}
      {...props}
      citySlug={citySlug}
      propertyTypeParam={type}
    />
  );
}

function ContactFormFields({
  compact = false,
  citySlug,
  propertyTypeParam,
}: ContactFormProps & { citySlug?: string; propertyTypeParam: string | null }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    propertyType: citySlug ? (propertyTypeParam === 'commercial' ? 'commercial' : 'residential') : '',
    location: citySlug ? CITY_PREFILL[citySlug] : '',
    monthlyBill: '',
    message: '',
    website: '', // honeypot
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check
    if (formData.website) return;

    setStatus('loading');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email || undefined,
          propertyType: formData.propertyType,
          location: formData.location,
          monthlyBill: formData.monthlyBill || undefined,
          message: formData.message || undefined,
          // Lead attribution (no personal data): page submitted from, first landing page, UTM campaign.
          page: window.location.pathname,
          landingPage: getAttribution()?.landingPage,
          campaign: getAttribution()?.campaign,
          city: citySlug,
        }),
      });

      if (res.ok) {
        setStatus('success');
        trackLead('contact', formData.propertyType);
        setFormData({ name: '', phone: '', email: '', propertyType: '', location: '', monthlyBill: '', message: '', website: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="rounded-2xl bg-accent/10 p-6 text-center">
        <p className="font-heading text-lg font-bold text-accent">Thank you!</p>
        <p className="mt-2 text-sm text-text-light">
          {CALLBACK_PROMISE}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Honeypot — hidden from real users */}
      <input
        type="text"
        name="website"
        value={formData.website}
        onChange={handleChange}
        className="absolute -left-[9999px] opacity-0"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className={`grid gap-4 ${compact ? '' : 'md:grid-cols-2'}`}>
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium text-text">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            minLength={2}
            maxLength={100}
            value={formData.name}
            onChange={handleChange}
            placeholder="Your full name"
            className="h-12 w-full rounded-xl border border-gray-300 bg-bg-white px-4 text-base text-text transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-medium text-text">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            pattern="[6-9]\d{9}"
            maxLength={10}
            value={formData.phone}
            onChange={handleChange}
            placeholder="10-digit mobile number"
            className="h-12 w-full rounded-xl border border-gray-300 bg-bg-white px-4 text-base text-text transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      {!compact && (
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-text">
            Email <span className="text-text-light">(optional)</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your@email.com"
            className="h-12 w-full rounded-xl border border-gray-300 bg-bg-white px-4 text-base text-text transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      )}

      <div className={`grid gap-4 ${compact ? '' : 'md:grid-cols-2'}`}>
        <div>
          <label htmlFor="propertyType" className="mb-1 block text-sm font-medium text-text">
            Property Type <span className="text-red-500">*</span>
          </label>
          <select
            id="propertyType"
            name="propertyType"
            required
            value={formData.propertyType}
            onChange={handleChange}
            className="h-12 w-full rounded-xl border border-gray-300 bg-bg-white px-4 text-base text-text transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="">Select type</option>
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
          </select>
        </div>

        <div>
          <label htmlFor="location" className="mb-1 block text-sm font-medium text-text">
            Location / Area <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="location"
            name="location"
            required
            minLength={3}
            value={formData.location}
            onChange={handleChange}
            placeholder="Your locality or sector, e.g. Sector 37, Faridabad"
            className="h-12 w-full rounded-xl border border-gray-300 bg-bg-white px-4 text-base text-text transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      <div>
        <label htmlFor="monthlyBill" className="mb-1 block text-sm font-medium text-text">
          Monthly Electricity Bill <span className="text-text-light">(optional)</span>
        </label>
        <select
          id="monthlyBill"
          name="monthlyBill"
          value={formData.monthlyBill}
          onChange={handleChange}
          className="h-12 w-full rounded-xl border border-gray-300 bg-bg-white px-4 text-base text-text transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        >
          <option value="">Select a range</option>
          <option value="Under Rs 2,000">Under ₹2,000</option>
          <option value="Rs 2,000 - Rs 5,000">₹2,000 – ₹5,000</option>
          <option value="Rs 5,000 - Rs 10,000">₹5,000 – ₹10,000</option>
          <option value="Over Rs 10,000">Over ₹10,000</option>
        </select>
        <p className="mt-1 text-xs text-text-light">Helps us size your system and estimate your savings before we call.</p>
      </div>

      {!compact && (
        <div>
          <label htmlFor="message" className="mb-1 block text-sm font-medium text-text">
            Message <span className="text-text-light">(optional)</span>
          </label>
          <textarea
            id="message"
            name="message"
            maxLength={500}
            rows={3}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about your requirements..."
            className="w-full rounded-xl border border-gray-300 bg-bg-white px-4 py-3 text-base text-text transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 font-heading text-base font-semibold text-text-inverse transition-colors hover:bg-primary-light disabled:opacity-50 sm:w-auto"
      >
        {status === 'loading' ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="h-5 w-5" />
            Book a Free Site Survey
          </>
        )}
      </button>
      <p className="text-xs text-text-light">{CALLBACK_PROMISE}</p>

      {status === 'error' && (
        <p className="text-sm text-red-500">
          Something went wrong. Please try WhatsApp or call us directly.
        </p>
      )}
    </form>
  );
}
