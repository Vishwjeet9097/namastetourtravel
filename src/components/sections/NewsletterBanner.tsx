import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { SITE_ASSETS } from '../../data/tours';
import { SafeImage } from '../ui/SafeImage';
import { DharmaWheel } from '../ui/DharmaWheel';

/**
 * Deep sacred teal rounded newsletter banner framed in burnished temple gold,
 * overlapping the bottom edge of the Services section.
 */
export const NewsletterBanner: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned);

    if (!isValid) {
      setStatus('error');
      setMessage('Please enter a valid email address (e.g. you@example.com).');
      return;
    }

    setStatus('success');
    setMessage('Blessed journey ahead! Your Bodh Gaya–Rajgir–Nalanda guide is on its way.');
    setEmail('');
  };

  return (
    <section
      aria-label="Free pilgrimage guide signup"
      className="relative z-20 -mt-16 sm:-mt-20 pb-8 sm:pb-10 bg-ivory"
    >
      <div className="site-container">
        <div className="rounded-[20px] p-[3px] bg-gradient-to-r from-gold-dark via-gold to-gold-dark shadow-banner">
          <div className="relative overflow-hidden rounded-[17px] bg-primary-dark min-h-[120px] flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 px-4 sm:px-8 lg:px-10 py-5 sm:py-7">
            <div
              className="absolute inset-y-0 left-0 w-[62%] lg:w-[44%] pointer-events-none select-none"
              aria-hidden="true"
            >
              <SafeImage
                src={SITE_ASSETS.newsletterCoast}
                alt=""
                loading="lazy"
                className="w-full h-full object-cover object-center opacity-85"
              />
            </div>

            <div
              className="newsletter-gradient absolute inset-0 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="lg:hidden absolute inset-0 bg-primary-dark/75 pointer-events-none"
              aria-hidden="true"
            />

            <DharmaWheel
              className="hidden xl:block absolute right-5 -bottom-10 w-32 h-32 opacity-[0.12] illus-fade pointer-events-none"
              color="#EBC34B"
              spin
            />

            <div className="relative z-10 lg:pl-[25%] xl:pl-[27%] max-w-[660px] text-ivory">
              <h2 className="font-display text-[20px] sm:text-[23px] font-bold uppercase tracking-[0.02em] leading-tight mb-1.5 text-gold-light">
                PLAN YOUR SACRED JOURNEY
              </h2>
              <p className="text-[13.5px] sm:text-[14px] text-ivory/90 leading-snug">
                Get seasonal festival dates, monastery timings &amp; our printable Bodh Gaya–Rajgir–Nalanda guide.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="relative z-10 w-full lg:w-auto lg:min-w-[400px] xl:min-w-[430px]"
            >
              <div className="flex flex-col sm:flex-row rounded-[10px] overflow-hidden shadow-lg bg-ivory p-0">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') {
                      setStatus('idle');
                      setMessage('');
                    }
                  }}
                  placeholder="Enter your email..."
                  aria-invalid={status === 'error'}
                  className="flex-1 px-4 py-3 text-[13.5px] text-ink placeholder:text-muted/80 bg-white focus:outline-none min-w-0"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-gold hover:bg-gold-light text-primary-deep font-heading text-[12px] font-extrabold uppercase tracking-[0.04em] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>GET FREE GUIDE</span>
                  <Send className="w-3.5 h-3.5 -rotate-12" aria-hidden="true" />
                </button>
              </div>

              {status !== 'idle' && (
                <p
                  role={status === 'error' ? 'alert' : 'status'}
                  className={`mt-2 inline-flex items-center gap-1.5 text-[12px] font-medium ${
                    status === 'success' ? 'text-gold-light' : 'text-[#FFC299]'
                  }`}
                >
                  {status === 'success' ? (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>{message}</span>
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
