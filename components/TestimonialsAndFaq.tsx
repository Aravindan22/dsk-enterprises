'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS, TESTIMONIALS } from '@/lib/catalog-data';

export default function TestimonialsAndFaq() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  return (
    <>
      {/* Trusted HORECA Testimonials */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-surface">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold tracking-wider text-secondary uppercase">
              Customer Reviews
            </span>
            <h2 className="font-headline text-2xl sm:text-4xl font-bold text-on-surface tracking-tight">
              Trusted by Tamil Nadu Kitchens
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.name}
                className="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/40 flex flex-col justify-between gap-6 h-full"
              >
                <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  {item.quote}
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-outline-variant/40">
                  <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-sm font-semibold shrink-0">
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm sm:text-base font-semibold text-on-surface truncate">
                      {item.name}
                    </div>
                    <div className="text-xs sm:text-sm text-on-surface-variant truncate">
                      {item.business}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Compact Expandable FAQs */}
      <section className="py-12 px-4 sm:px-6 bg-surface-container-low">
        <div className="max-w-4xl mx-auto flex flex-col gap-6">
          <h2 className="font-headline text-xl sm:text-2xl font-semibold text-on-surface text-center">
            Frequently Asked Questions
          </h2>

          <div className="flex flex-col gap-3">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-surface-container-low/50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span className="text-sm sm:text-base font-semibold text-on-surface">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-primary shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-0 text-sm sm:text-base text-on-surface-variant leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
