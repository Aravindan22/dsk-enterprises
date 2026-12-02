'use client';

import { Phone, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '@/lib/catalog-data';

interface FooterAndMobileBarProps {
  onOpenQuote: (topic: string) => void;
}

export default function FooterAndMobileBar({ onOpenQuote }: FooterAndMobileBarProps) {
  return (
    <>
      {/* Bottom WhatsApp Banner */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-primary text-on-primary">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6 sm:gap-8">
          <div className="flex flex-col gap-2 max-w-xl">
            <h2 className="font-headline text-2xl sm:text-4xl font-bold text-on-primary tracking-tight text-balance">
              Ready to Equip Your Commercial Kitchen?
            </h2>
            <p className="text-base sm:text-lg text-on-primary/90">
              Get equipment sizing recommendations and a same-day wholesale quote from our Salem
              team.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onOpenQuote('Full Kitchen Quotation')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-whatsapp text-on-whatsapp text-sm font-semibold hover:opacity-95 transition-opacity whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp for Quick Quote</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-on-surface text-surface py-12 px-4 sm:px-6 pb-24 md:pb-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-outline/30">
          <div className="flex flex-col gap-2">
            <span className="font-headline text-lg font-semibold text-surface">
              {CONTACT_INFO.brandName}
            </span>
            <p className="text-sm text-surface/80 leading-relaxed">
              {CONTACT_INFO.legalName} — Authorised Dealer of Pradeep Stainless Kitchen.{' '}
              {CONTACT_INFO.address}.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-base font-semibold text-surface">Direct Contact</span>
            <a
              href={CONTACT_INFO.phoneHref}
              className="font-mono text-xs sm:text-sm text-surface/90 hover:text-white tabular-nums"
            >
              Mobile: {CONTACT_INFO.phoneDisplay}
            </a>
            <span className="font-mono text-xs sm:text-sm text-surface/90 tabular-nums">
              Landline: {CONTACT_INFO.landlineDisplay}
            </span>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="text-sm text-surface/90 hover:text-white"
            >
              {CONTACT_INFO.email}
            </a>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-base font-semibold text-surface">Showroom Hours</span>
            <span className="text-sm text-surface/80">
              Monday – Saturday: 9:30 AM – 7:30 PM
            </span>
            <span className="text-sm text-surface/80">
              Serving 12 Districts across Tamil Nadu
            </span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm text-surface/75">
          <span>© 2026 {CONTACT_INFO.legalName} ({CONTACT_INFO.brandName})</span>
          <span className="font-semibold">Pradeep Stainless Kitchen Authorised Dealer</span>
        </div>
      </footer>

      {/* Compact Sticky Mobile Action Bar (kept within 15% mobile viewport cap) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface-container-lowest/95 backdrop-blur-sm border-t border-outline-variant/40 px-3 py-2 flex items-center gap-2.5">
        <a
          href={CONTACT_INFO.phoneHref}
          className="px-4 py-2.5 rounded-md bg-surface-container-low text-primary text-sm font-semibold inline-flex items-center gap-1.5 shrink-0"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span>Call</span>
        </a>
        <button
          type="button"
          onClick={() => onOpenQuote('Quick WhatsApp Quote')}
          className="flex-1 py-2.5 px-4 rounded-md bg-whatsapp text-on-whatsapp text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>WhatsApp Quote</span>
        </button>
      </div>
    </>
  );
}
