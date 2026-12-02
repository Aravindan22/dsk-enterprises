'use client';

import { ArrowDown, BadgeCheck, MessageCircle, ArrowRight } from 'lucide-react';
import SafeImage from './SafeImage';
import { SITE_IMAGES, CONTACT_INFO } from '@/lib/catalog-data';

interface HeroBentoProps {
  onOpenQuote: (topic: string) => void;
}

export default function HeroBento({ onOpenQuote }: HeroBentoProps) {
  return (
    <section className="py-8 sm:py-12 px-4 sm:px-6 bg-surface">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Hero Copy Tile */}
        <div className="lg:col-span-7 bg-surface-container-lowest rounded-2xl p-6 sm:p-8 lg:p-10 border border-outline-variant/40 flex flex-col justify-between gap-8">
          <div className="flex flex-col gap-5">
            {/* Unboxed Metadata Authority Line */}
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold">
              <span className="inline-flex items-center gap-1.5 text-whatsapp">
                <BadgeCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Pradeep Authorised Dealer</span>
              </span>
              <span className="text-outline-variant" aria-hidden="true">
                ·
              </span>
              <span className="font-mono text-primary tabular-nums">
                SS 304 · NSF Certified
              </span>
              <span className="text-outline-variant hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="text-on-surface-variant hidden sm:inline">Meyyanur, Salem</span>
            </div>

            <h1
              className="font-headline font-bold text-on-surface tracking-tight text-balance"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3rem)', lineHeight: 1.15 }}
            >
              Commercial Kitchen Equipment Built for Indian HORECA
            </h1>

            <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed text-pretty max-w-prose">
              Direct B2B supply of Pradeep stainless steel cookware, energy-saving induction
              systems, PUF milk boilers, and filter coffee brewers across 12 Tamil Nadu districts
              from our Meyyanur, Salem showroom.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => onOpenQuote('New Kitchen Setup Quote')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-whatsapp text-on-whatsapp text-sm font-semibold hover:opacity-95 transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2 whitespace-nowrap cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Request WhatsApp Quote</span>
              </button>

              <a
                href="#equipment"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-md bg-surface-container-low text-primary text-sm font-semibold hover:bg-surface-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap"
              >
                <span>Browse Equipment</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            {/* Proof Strip */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-outline-variant/40">
              <div className="flex flex-col gap-0.5">
                <span className="font-headline text-xl sm:text-2xl font-semibold text-primary tabular-nums">
                  12 Districts
                </span>
                <span className="text-xs sm:text-sm text-on-surface-variant">
                  Authorised TN reach
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-headline text-xl sm:text-2xl font-semibold text-primary tabular-nums">
                  100%
                </span>
                <span className="text-xs sm:text-sm text-on-surface-variant">
                  Genuine Pradeep warranty
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-headline text-xl sm:text-2xl font-semibold text-primary tabular-nums">
                  500+
                </span>
                <span className="text-xs sm:text-sm text-on-surface-variant">
                  Kitchens equipped
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Asymmetric Bento Stack */}
        <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
          {/* Commercial Kitchen Showcase Card */}
          <div className="bg-surface-container-lowest rounded-2xl p-4 border border-outline-variant/40 flex flex-col gap-3 flex-1">
            <div className="relative w-full h-56 sm:h-64 lg:flex-1 lg:min-h-56 overflow-hidden rounded-xl">
              <SafeImage
                src={SITE_IMAGES.heroCommercialKitchen}
                alt="Commercial SS 304 stainless steel kitchen setup supplied by DSK Enterprises"
                priority
                className="w-full h-full object-cover"
              />
            </div>
            <div className="px-1 pb-0.5 flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm sm:text-base font-semibold text-on-surface">
                New &amp; Upgrade Kitchen Setups
              </span>
              <span className="font-mono text-xs font-medium text-secondary">
                Direct Salem Dispatch · {CONTACT_INFO.phoneDisplay}
              </span>
            </div>
          </div>

          {/* Spotlight Card: PUF Insulated Milk Boiler */}
          <button
            type="button"
            onClick={() => onOpenQuote('PUF Insulated Milk Boiler (5L–30L)')}
            className="text-left bg-surface-container-low hover:bg-surface-container transition-colors duration-150 rounded-2xl p-5 border border-outline-variant/30 flex items-center gap-4 sm:gap-5 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <div className="w-24 h-20 sm:w-28 sm:h-24 rounded-lg overflow-hidden shrink-0 border border-outline-variant/30 bg-surface-container-lowest">
              <SafeImage
                src={SITE_IMAGES.productMilkBoiler}
                alt="Pradeep PUF Insulated Commercial Milk Boiler"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-1.5 min-w-0 flex-1">
              <div className="flex items-center gap-2 text-xs font-semibold">
                <span className="text-secondary">Best Seller</span>
                <span className="text-outline-variant" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono text-primary tabular-nums">5L – 30L</span>
              </div>
              <h2 className="font-headline text-base sm:text-lg font-semibold text-on-surface flex items-center justify-between gap-2">
                <span className="truncate">PUF Insulated Milk Boiler</span>
                <ArrowRight
                  className="w-4 h-4 text-primary shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </h2>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-snug">
                6+ hrs heat retention with zero burning. Dual food-grade dispenser taps.
              </p>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
