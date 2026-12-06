import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, Send } from 'lucide-react';
import { EVENT_DETAILS } from '../data/eventDetails';
import { CornerBracket, GoldDivider } from './Ornaments';

type AttendanceOption = 'Joyfully Accept' | 'Regretfully Decline' | '';

interface RsvpFormState {
  guestName: string;
  guestCount: number;
  attendance: AttendanceOption;
  message: string;
}

export const RsvpSection: React.FC = () => {
  const [form, setForm] = useState<RsvpFormState>({
    guestName: '',
    guestCount: 1,
    attendance: '',
    message: '',
  });

  const [errors, setErrors] = useState<{ guestName?: string; attendance?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionMode, setSubmissionMode] = useState<'none' | 'backend' | 'whatsapp'>('none');
  const [whatsappUrl, setWhatsappUrl] = useState<string>('');
  const [formattedMessage, setFormattedMessage] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [backendError, setBackendError] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: { guestName?: string; attendance?: string } = {};
    if (!form.guestName.trim()) {
      nextErrors.guestName = 'Please enter your name.';
    }
    if (!form.attendance) {
      nextErrors.attendance = 'Please select your attendance response.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildWhatsappPayload = () => {
    const lines = [
      `RSVP — ${EVENT_DETAILS.childrenNames.combined}`,
      `Date: 26 December 2026`,
      ``,
      `Guest Name: ${form.guestName.trim()}`,
      `Attendance: ${form.attendance}`,
    ];
    if (form.attendance === 'Joyfully Accept') {
      lines.push(`Number of Guests: ${form.guestCount}`);
    }
    if (form.message.trim()) {
      lines.push(`Message: ${form.message.trim()}`);
    }
    return lines.join('\n');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || submissionMode !== 'none') return;
    if (!validate()) return;

    setIsSubmitting(true);
    setBackendError(null);

    const endpoint = import.meta.env.VITE_RSVP_ENDPOINT as string | undefined;

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            guestName: form.guestName.trim(),
            guestCount: form.attendance === 'Joyfully Accept' ? form.guestCount : 0,
            attendance: form.attendance,
            message: form.message.trim(),
            submittedAt: new Date().toISOString(),
          }),
        });
        if (!res.ok) {
          throw new Error('Unable to submit RSVP to server.');
        }
        setSubmissionMode('backend');
        setIsSubmitting(false);
        return;
      } catch {
        setBackendError(
          'Direct submission is currently unavailable. Opening WhatsApp RSVP instead.'
        );
      }
    }

    // WhatsApp RSVP Fallback
    const text = buildWhatsappPayload();
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    setFormattedMessage(text);
    setWhatsappUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmissionMode('whatsapp');
    setIsSubmitting(false);
  };

  const handleCopyMessage = async () => {
    if (!formattedMessage) return;
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API may be restricted
    }
  };

  const handleReset = () => {
    setForm({ guestName: '', guestCount: 1, attendance: '', message: '' });
    setErrors({});
    setSubmissionMode('none');
    setWhatsappUrl('');
    setFormattedMessage('');
    setBackendError(null);
  };

  return (
    <section id="rsvp" className="bg-white py-20 sm:py-24 lg:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        className="max-w-xl mx-auto px-5 sm:px-8"
      >
        <div className="text-center mb-10">
          <p className="text-[11px] tracking-[0.28em] uppercase text-[#C5A46D] font-semibold mb-2">
            Kindly Respond
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-[0.06em] text-[#493A2A] mb-4">
            Will You Join Us?
          </h2>
          <GoldDivider className="mb-5" />
          <p className="text-[#493A2A]/80 text-sm sm:text-base font-normal max-w-md mx-auto">
            We would be delighted to have you celebrate this special occasion with us.
          </p>
        </div>

        <div className="relative bg-white border border-[#C5A46D]/80 p-6 sm:p-10 luxury-card-shadow">
          <div
            className="pointer-events-none absolute inset-2 border border-[#D8C49D]/40"
            aria-hidden="true"
          />
          <CornerBracket position="tl" className="pointer-events-none absolute top-2 left-2 w-4 h-4" />
          <CornerBracket position="tr" className="pointer-events-none absolute top-2 right-2 w-4 h-4" />
          <CornerBracket position="bl" className="pointer-events-none absolute bottom-2 left-2 w-4 h-4" />
          <CornerBracket position="br" className="pointer-events-none absolute bottom-2 right-2 w-4 h-4" />
          <div className="relative z-10">
          {submissionMode === 'backend' ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-12 h-12 rounded-full border border-[#C5A46D] flex items-center justify-center mx-auto">
                <Check className="w-6 h-6 text-[#C5A46D]" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-2xl text-[#493A2A]">Thank You, {form.guestName}</h3>
              <p className="text-sm text-[#777777] leading-relaxed">
                Your RSVP ({form.attendance}) has been recorded. We look forward to celebrating with
                you.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-2 text-xs tracking-[0.18em] uppercase text-[#C5A46D] underline underline-offset-4 hover:text-[#493A2A] cursor-pointer"
              >
                Submit Another Response
              </button>
            </div>
          ) : submissionMode === 'whatsapp' ? (
            <div className="text-center py-4 space-y-5">
              <div className="w-12 h-12 rounded-full border border-[#C5A46D] flex items-center justify-center mx-auto">
                <Send className="w-5 h-5 text-[#C5A46D]" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-2xl text-[#493A2A]">
                Almost Done — Send via WhatsApp
              </h3>
              <p className="text-sm text-[#777777] leading-relaxed">
                We have prepared your RSVP message and opened WhatsApp.{' '}
                <strong className="font-medium text-[#493A2A]">
                  Please select the family contact and press Send in WhatsApp
                </strong>{' '}
                to complete your RSVP.
              </p>

              {backendError && (
                <p className="text-xs text-[#777777] bg-[#FAFAFA] border border-[#D8C49D]/50 px-3 py-2">
                  {backendError}
                </p>
              )}

              <div className="bg-[#FAFAFA] border border-[#D8C49D]/60 p-4 text-left text-xs text-[#493A2A] whitespace-pre-line font-mono">
                {formattedMessage}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm border border-[#C5A46D] bg-white px-6 py-3 text-xs font-medium tracking-[0.18em] uppercase text-[#493A2A] hover:bg-[#FAFAFA]"
                >
                  <span>Open WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#C5A46D]" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm border border-[#D8C49D] bg-white px-5 py-3 text-xs font-medium tracking-[0.16em] uppercase text-[#777777] hover:text-[#493A2A] hover:border-[#C5A46D] cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-[#C5A46D]" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[#C5A46D]" aria-hidden="true" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy Message'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="text-xs tracking-[0.16em] uppercase text-[#777777] underline underline-offset-4 hover:text-[#493A2A] cursor-pointer"
              >
                Edit RSVP Details
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* 1. Guest Name */}
              <div>
                <label
                  htmlFor="guestName"
                  className="block text-xs tracking-[0.18em] uppercase text-[#493A2A] mb-2"
                >
                  Guest Name <span className="text-[#C5A46D]">*</span>
                </label>
                <input
                  id="guestName"
                  name="guestName"
                  type="text"
                  required
                  value={form.guestName}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, guestName: e.target.value }));
                    if (errors.guestName) setErrors((prev) => ({ ...prev, guestName: undefined }));
                  }}
                  placeholder="Enter your full name"
                  className="w-full bg-white border border-[#D8C49D] px-4 py-3 text-sm text-[#493A2A] placeholder:text-[#777777]/60 focus:outline-none focus:border-[#C5A46D] transition-colors"
                />
                {errors.guestName && (
                  <p role="alert" className="mt-1.5 text-xs text-red-700">
                    {errors.guestName}
                  </p>
                )}
              </div>

              {/* 2. Attendance Confirmation */}
              <div>
                <span className="block text-xs tracking-[0.18em] uppercase text-[#493A2A] mb-2.5">
                  Attendance Confirmation <span className="text-[#C5A46D]">*</span>
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(['Joyfully Accept', 'Regretfully Decline'] as const).map((option) => {
                    const selected = form.attendance === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          setForm((prev) => ({ ...prev, attendance: option }));
                          if (errors.attendance) {
                            setErrors((prev) => ({ ...prev, attendance: undefined }));
                          }
                        }}
                        aria-pressed={selected}
                        className={`px-4 py-3.5 text-xs tracking-[0.14em] uppercase border transition-all duration-200 cursor-pointer ${
                          selected
                            ? 'border-[#C5A46D] bg-[#FAFAFA] text-[#493A2A] font-medium ring-1 ring-[#C5A46D]'
                            : 'border-[#D8C49D]/80 bg-white text-[#777777] hover:border-[#C5A46D] hover:text-[#493A2A]'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
                {errors.attendance && (
                  <p role="alert" className="mt-1.5 text-xs text-red-700">
                    {errors.attendance}
                  </p>
                )}
              </div>

              {/* 3. Number of Guests */}
              <div>
                <label
                  htmlFor="guestCount"
                  className="block text-xs tracking-[0.18em] uppercase text-[#493A2A] mb-2"
                >
                  Number of Guests
                </label>
                <select
                  id="guestCount"
                  name="guestCount"
                  value={form.guestCount}
                  disabled={form.attendance === 'Regretfully Decline'}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, guestCount: Number(e.target.value) }))
                  }
                  className="w-full bg-white border border-[#D8C49D] px-4 py-3 text-sm text-[#493A2A] focus:outline-none focus:border-[#C5A46D] disabled:bg-[#FAFAFA] disabled:text-[#777777] transition-colors"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>

              {/* 4. Optional Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-xs tracking-[0.18em] uppercase text-[#493A2A] mb-2"
                >
                  Optional Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="Share your blessings or a short note for Ryan & Eshan..."
                  className="w-full bg-white border border-[#D8C49D] px-4 py-3 text-sm text-[#493A2A] placeholder:text-[#777777]/60 focus:outline-none focus:border-[#C5A46D] transition-colors resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-sm border border-[#C5A46D] bg-white px-8 py-4 text-xs font-semibold tracking-[0.22em] uppercase text-[#493A2A] transition-all duration-300 hover:bg-[#FAFAFA] hover:border-[#493A2A] disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] cursor-pointer"
              >
                {isSubmitting ? 'Preparing RSVP...' : 'Submit RSVP'}
              </button>
            </form>
          )}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
