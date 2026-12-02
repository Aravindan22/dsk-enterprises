'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronDown, Check } from 'lucide-react';
import SafeImage from './SafeImage';
import { EQUIPMENT_ITEMS, type EquipmentCategory } from '@/lib/catalog-data';

interface EquipmentCatalogueProps {
  onOpenQuote: (topic: string) => void;
}

const FILTER_TABS: { id: EquipmentCategory; label: string }[] = [
  { id: 'all', label: 'All (6)' },
  { id: 'cooking', label: 'Cooking & Induction' },
  { id: 'beverage', label: 'Boilers & Brewers' },
  { id: 'cookware', label: 'Cookware & Infra' },
];

export default function EquipmentCatalogue({ onOpenQuote }: EquipmentCatalogueProps) {
  const [activeCategory, setActiveCategory] = useState<EquipmentCategory>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const visibleItems =
    activeCategory === 'all'
      ? EQUIPMENT_ITEMS
      : EQUIPMENT_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="equipment" className="py-12 sm:py-16 px-4 sm:px-6 bg-surface-container-low">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="text-xs font-semibold tracking-wider text-secondary uppercase">
              Complete Pradeep Range
            </span>
            <h2 className="font-headline text-2xl sm:text-4xl font-bold text-on-surface tracking-tight text-balance">
              Compare Equipment by Category
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant text-pretty">
              Inspect fast-moving SKUs, capacities, and power specs, then request an instant
              wholesale quote on WhatsApp.
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Equipment categories"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-surface-container-lowest border border-outline-variant/40 overflow-x-auto max-w-full"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isSelected
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Equipment Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {visibleItems.map((item) => {
            const isExpanded = expandedId === item.id;
            const toneClass =
              item.tagTone === 'secondary'
                ? 'text-secondary'
                : item.tagTone === 'whatsapp'
                  ? 'text-whatsapp'
                  : 'text-primary';

            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="bg-surface-container-lowest rounded-xl p-5 sm:p-6 border border-outline-variant/40 flex flex-col justify-between gap-5 h-full"
              >
                <div className="flex flex-col gap-4">
                  {item.image ? (
                    <div className="relative w-full h-44 overflow-hidden rounded-lg bg-surface-container-low">
                      <SafeImage
                        src={item.image}
                        alt={item.imageAlt ?? item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="rounded-lg bg-surface-container-low border border-outline-variant/30 p-4 flex flex-col justify-between min-h-28 gap-3">
                      <div className="flex items-center justify-between gap-2 text-xs font-mono text-primary">
                        <span>PRADEEP COMMERCIAL</span>
                        <span className="tabular-nums">{item.specMetric}</span>
                      </div>
                      <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium text-on-surface-variant">
                        {item.capacityOptions.map((opt) => (
                          <span key={opt} className="inline-flex items-center gap-1">
                            <Check className="w-3.5 h-3.5 text-whatsapp shrink-0" aria-hidden="true" />
                            <span>{opt}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Clean Unboxed Metadata Line */}
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className={toneClass}>{item.tag}</span>
                    <span className="font-mono text-primary tabular-nums">{item.specMetric}</span>
                  </div>

                  <header className="flex flex-col gap-1">
                    <h3 className="font-headline text-lg sm:text-xl font-semibold text-on-surface">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-on-surface-variant">
                      {item.subtitle}
                    </p>
                  </header>

                  <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                    {item.description}
                  </p>

                  {/* Interactive Technical Specs Toggle */}
                  <div>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => setExpandedId(isExpanded ? null : item.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline cursor-pointer"
                    >
                      <span>{isExpanded ? 'Hide technical specs' : 'View technical specs'}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isExpanded && (
                      <div className="mt-3 pt-3 border-t border-outline-variant/30 flex flex-col gap-2">
                        <ul className="flex flex-col gap-1.5 text-xs text-on-surface-variant">
                          {item.technicalHighlights.map((highlight) => (
                            <li key={highlight} className="flex items-start gap-2">
                              <span className="text-primary font-bold" aria-hidden="true">
                                ·
                              </span>
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="text-xs font-mono text-on-surface pt-1">
                          Available: {item.capacityOptions.join(' · ')}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <footer className="pt-4 border-t border-outline-variant/40 flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-on-surface-variant truncate">
                    {item.footerSku}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenQuote(item.title)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-whatsapp hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Get Quote</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </footer>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
