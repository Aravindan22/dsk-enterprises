'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Utensils, Building2, Zap, MessageCircle } from 'lucide-react';
import { INDUSTRY_PACKAGES, type IndustryId } from '@/lib/catalog-data';

interface IndustrySolutionsProps {
  onOpenQuote: (topic: string) => void;
}

const TAB_ICONS: Record<IndustryId, typeof Utensils> = {
  rest: Utensils,
  cater: Building2,
  cloud: Zap,
};

export default function IndustrySolutions({ onOpenQuote }: IndustrySolutionsProps) {
  const [activeId, setActiveId] = useState<IndustryId>('rest');
  const activePackage =
    INDUSTRY_PACKAGES.find((pkg) => pkg.id === activeId) ?? INDUSTRY_PACKAGES[0];

  return (
    <section id="industries" className="py-12 sm:py-16 px-4 sm:px-6 bg-surface">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="text-xs font-semibold tracking-wider text-secondary uppercase">
            Industry Solutions
          </span>
          <h2 className="font-headline text-2xl sm:text-4xl font-bold text-on-surface tracking-tight text-balance">
            Built for Your Type of Kitchen
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant text-pretty">
            Select your food service format to view recommended Pradeep equipment packages.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {/* Segmented Industry Switcher */}
          <div
            role="tablist"
            aria-label="Industry solutions"
            className="inline-flex items-center gap-1.5 p-1 rounded-lg bg-surface-container-low border border-outline-variant/40 overflow-x-auto max-w-full w-fit"
          >
            {INDUSTRY_PACKAGES.map((pkg) => {
              const Icon = TAB_ICONS[pkg.id];
              const isSelected = pkg.id === activeId;
              return (
                <button
                  key={pkg.id}
                  id={`tab-${pkg.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`panel-${pkg.id}`}
                  onClick={() => setActiveId(pkg.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isSelected
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{pkg.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Package Panel */}
          <motion.div
            key={activePackage.id}
            id={`panel-${activePackage.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activePackage.id}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 border border-outline-variant/40 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center"
          >
            <div className="lg:col-span-7 flex flex-col gap-4">
              <h3 className="font-headline text-xl sm:text-2xl font-semibold text-on-surface">
                {activePackage.headline}
              </h3>
              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                {activePackage.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {activePackage.items.map((item) => (
                  <div
                    key={item}
                    className="p-3.5 rounded-lg bg-surface-container-low text-xs sm:text-sm font-medium text-on-surface"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-surface-container-low rounded-xl p-6 flex flex-col gap-4 border border-outline-variant/30">
              <span className="text-xs font-semibold tracking-wider text-primary uppercase">
                {activePackage.guidanceTitle}
              </span>
              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                {activePackage.guidanceText}
              </p>
              <button
                type="button"
                onClick={() => onOpenQuote(activePackage.quoteTopic)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-whatsapp text-on-whatsapp text-sm font-semibold hover:opacity-95 transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2 whitespace-nowrap cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{activePackage.ctaLabel}</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
