'use client';

import { useState, useEffect, type FormEvent } from 'react';
import { X, MessageCircle, CheckCircle2, Copy, ExternalLink } from 'lucide-react';
import { CONTACT_INFO, DISTRICTS } from '@/lib/catalog-data';

interface QuoteModalProps {
  topic: string;
  initialDistrict?: string;
  onClose: () => void;
}

export default function QuoteModal({
  topic,
  initialDistrict = 'Salem (HQ)',
  onClose,
}: QuoteModalProps) {
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [district, setDistrict] = useState(initialDistrict);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedBusiness = businessName.trim();
    const cleanPhone = phone.replace(/\D/g, '');

    if (!trimmedBusiness) {
      setError('Please enter your business, hotel, or catering name.');
      return;
    }
    if (cleanPhone.length > 0 && cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number or leave it blank.');
      return;
    }

    setError('');
    const lines = [
      `Hello DSK Enterprises (Salem),`,
      `Enquiry Topic: ${topic}`,
      `Business Name: ${trimmedBusiness}`,
      `District: ${district}`,
    ];
    if (cleanPhone) {
      lines.push(`Callback Phone: ${cleanPhone}`);
    }
    if (notes.trim()) {
      lines.push(`Requirements: ${notes.trim()}`);
    }
    setSubmittedMessage(lines.join('\n'));
  };

  const whatsappHref = submittedMessage
    ? `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(submittedMessage)}`
    : `https://wa.me/${CONTACT_INFO.whatsappNumber}`;

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      className="fixed inset-0 z-50 bg-on-surface/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface-container-lowest rounded-t-2xl sm:rounded-2xl p-5 sm:p-6 max-w-md w-full border border-outline-variant/40 flex flex-col gap-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between gap-4">
          <h3 id="quote-modal-title" className="font-headline text-lg sm:text-xl font-semibold text-on-surface">
            Request WhatsApp Quote
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-md bg-surface-container-low text-on-surface hover:bg-surface-container flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <p className="text-sm text-on-surface-variant">
          Selected: <strong className="text-primary font-semibold">{topic}</strong>
        </p>

        {!submittedMessage ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5" noValidate>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-on-surface">
                Business / Kitchen Name <span className="text-secondary">*</span>
              </span>
              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g., Annapoorna Mess, Salem"
                required
                className="w-full px-3.5 py-2.5 rounded-md border border-outline-variant bg-surface text-sm text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-on-surface">District</span>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-md border border-outline-variant bg-surface text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {DISTRICTS.map((d) => (
                    <option key={d.name} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-on-surface">
                  Mobile Number (Optional)
                </span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98422 XXXXX"
                  className="w-full px-3.5 py-2.5 rounded-md border border-outline-variant bg-surface text-sm font-mono text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-on-surface">
                Capacity / Quantity Notes (Optional)
              </span>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., 2x 20L Milk Boilers, 1x 3.5kW Induction Wok"
                className="w-full px-3.5 py-2 rounded-md border border-outline-variant bg-surface text-sm text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </label>

            {error && (
              <p role="alert" className="text-xs font-semibold text-error">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-whatsapp text-on-whatsapp text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Prepare WhatsApp Quote ({CONTACT_INFO.phoneDisplay})</span>
            </button>
          </form>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="p-4 rounded-xl bg-whatsapp-container/60 border border-whatsapp/30 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-whatsapp shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <span className="text-sm font-semibold text-on-whatsapp-container">
                  Quote Enquiry Ready
                </span>
                <span className="text-xs text-on-whatsapp-container/90">
                  Launch WhatsApp below with your pre-filled specification or copy the summary.
                </span>
              </div>
            </div>

            <pre className="p-3.5 rounded-lg bg-surface-container-low border border-outline-variant/40 text-xs font-mono text-on-surface whitespace-pre-wrap leading-relaxed">
              {submittedMessage}
            </pre>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-whatsapp text-on-whatsapp text-sm font-semibold hover:opacity-95 transition-opacity"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>Open WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-surface-container-low text-primary text-sm font-semibold hover:bg-surface-container transition-colors cursor-pointer"
              >
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>{copied ? 'Copied' : 'Copy Text'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setSubmittedMessage(null)}
              className="text-xs font-semibold text-on-surface-variant hover:text-primary underline self-start cursor-pointer"
            >
              Edit enquiry details
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
