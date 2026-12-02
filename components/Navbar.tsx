'use client';

import { useState } from 'react';
import { Menu, X, Phone, MessageCircle, UtensilsCrossed } from 'lucide-react';
import { CONTACT_INFO } from '@/lib/catalog-data';

interface NavbarProps {
  onOpenQuote: (topic: string) => void;
}

const NAV_LINKS = [
  { href: '#equipment', label: 'Equipment' },
  { href: '#industries', label: 'Industries' },
  { href: '#coverage', label: '12 Districts' },
  { href: '#showroom', label: 'Showroom' },
];

export default function Navbar({ onOpenQuote }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-primary text-on-primary py-2 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 text-xs font-semibold tracking-wide">
          <div className="flex items-center gap-3 min-w-0">
            <span className="truncate">Authorised Dealer · Pradeep Stainless Kitchen</span>
            <span className="hidden md:inline opacity-40" aria-hidden="true">
              |
            </span>
            <span className="hidden md:inline whitespace-nowrap">
              Salem Display Showroom · 12 TN Districts
            </span>
          </div>
          <span className="font-mono font-medium tabular-nums whitespace-nowrap shrink-0 hidden sm:inline">
            {CONTACT_INFO.hours}
          </span>
          <span className="font-mono font-medium tabular-nums whitespace-nowrap shrink-0 sm:hidden">
            12 TN Districts
          </span>
        </div>
      </div>

      {/* Sticky 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-surface-container-lowest/95 backdrop-blur-sm border-b border-outline-variant/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-3.5 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
          >
            <span className="w-9 h-9 rounded-md bg-primary text-on-primary flex items-center justify-center shrink-0">
              <UtensilsCrossed className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="font-headline text-base sm:text-lg font-bold tracking-tight text-on-surface">
              {CONTACT_INFO.brandName}
            </span>
          </a>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-on-surface-variant hover:text-primary hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action (Desktop) & Mobile Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={CONTACT_INFO.phoneHref}
              aria-label="Call DSK Enterprises"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md bg-surface-container-low text-primary hover:bg-surface-container transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => onOpenQuote('General HORECA Enquiry')}
              className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-whatsapp text-on-whatsapp text-sm font-semibold hover:opacity-95 transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Quote</span>
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md bg-surface-container-low text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Collapsible Mobile Nav */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden bg-surface-container-lowest border-t border-outline-variant/40 px-4 py-3 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-2 rounded-md text-sm font-semibold text-on-surface hover:bg-surface-container-low transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote('General HORECA Enquiry');
              }}
              className="mt-2 sm:hidden w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-whatsapp text-on-whatsapp text-sm font-semibold"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Quote</span>
            </button>
          </nav>
        )}
      </header>
    </>
  );
}
