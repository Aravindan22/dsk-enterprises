'use client';

import { useState } from 'react';
import { Phone, MapPin, Building2, MessageCircle } from 'lucide-react';
import SafeImage from './SafeImage';
import { CONTACT_INFO, DISTRICTS, SITE_IMAGES } from '@/lib/catalog-data';

interface ShowroomAndDistrictsProps {
  onOpenQuote: (topic: string, district?: string) => void;
}

export default function ShowroomAndDistricts({ onOpenQuote }: ShowroomAndDistrictsProps) {
  const [selectedDistrict, setSelectedDistrict] = useState(DISTRICTS[0]);

  return (
    <section id="coverage" className="py-12 sm:py-16 px-4 sm:px-6 bg-surface-container-low">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
        {/* Salem Showroom Card */}
        <div
          id="showroom"
          className="lg:col-span-6 bg-surface-container-lowest rounded-2xl p-6 sm:p-8 border border-outline-variant/40 flex flex-col justify-between gap-6"
        >
          <div className="flex flex-col gap-4">
            <div className="relative w-full h-52 sm:h-60 overflow-hidden rounded-xl bg-surface-container-low">
              <SafeImage
                src={SITE_IMAGES.salemShowroom}
                alt="DSK Enterprises Display Showroom in Meyyanur, Salem"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-whatsapp uppercase">
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>See It Before You Buy</span>
            </div>

            <h2 className="font-headline text-xl sm:text-2xl font-semibold text-on-surface">
              Meyyanur, Salem Display Showroom
            </h2>

            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
              {CONTACT_INFO.address}. Test induction units, milk boilers, and SS 304 cookware in
              person ({CONTACT_INFO.hours}).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-outline-variant/40">
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors duration-150 whitespace-nowrap"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">Call {CONTACT_INFO.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenQuote('Book Salem Showroom Visit', 'Salem (HQ)')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-surface-container-low text-primary text-sm font-semibold hover:bg-surface-container transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>Book Showroom Visit</span>
            </button>
          </div>
        </div>

        {/* 12 Districts Interactive Coverage Grid */}
        <div className="lg:col-span-6 bg-surface-container-lowest rounded-2xl p-6 sm:p-8 border border-outline-variant/40 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold tracking-wider text-secondary uppercase">
              Authorised Territory
            </span>
            <h2 className="font-headline text-xl sm:text-2xl font-semibold text-on-surface">
              Serving 12 Tamil Nadu Districts
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant">
              Official Pradeep dealership coverage with direct dispatch from our Salem showroom.
              Select your district to check dispatch timing.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {DISTRICTS.map((district) => {
              const isSelected = selectedDistrict.name === district.name;
              return (
                <button
                  key={district.name}
                  type="button"
                  onClick={() => setSelectedDistrict(district)}
                  className={`p-3 rounded-lg flex items-center gap-2 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isSelected
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {district.isHq ? (
                    <Building2
                      className={`w-4 h-4 shrink-0 ${isSelected ? 'text-on-primary' : 'text-primary'}`}
                      aria-hidden="true"
                    />
                  ) : (
                    <MapPin
                      className={`w-4 h-4 shrink-0 ${isSelected ? 'text-on-primary' : 'text-primary'}`}
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={`text-xs sm:text-sm truncate ${
                      district.isHq ? 'font-semibold' : 'font-medium'
                    }`}
                  >
                    {district.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active District Dispatch Info & Direct Quote Trigger */}
          <div className="pt-4 border-t border-outline-variant/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="text-xs font-semibold text-primary">
                {selectedDistrict.name} Dispatch
              </span>
              <span className="text-xs sm:text-sm text-on-surface-variant">
                {selectedDistrict.dispatchWindow}
              </span>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenQuote(`Equipment Delivery — ${selectedDistrict.name}`, selectedDistrict.name)
              }
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md bg-whatsapp text-on-whatsapp text-xs sm:text-sm font-semibold hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Enquire for District</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
