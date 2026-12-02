'use client';

import { useState, useCallback } from 'react';
import Navbar from './Navbar';
import HeroBento from './HeroBento';
import EquipmentCatalogue from './EquipmentCatalogue';
import IndustrySolutions from './IndustrySolutions';
import ShowroomAndDistricts from './ShowroomAndDistricts';
import TestimonialsAndFaq from './TestimonialsAndFaq';
import FooterAndMobileBar from './FooterAndMobileBar';
import QuoteModal from './QuoteModal';

export default function StorefrontShell() {
  const [quoteState, setQuoteState] = useState<{
    isOpen: boolean;
    topic: string;
    district: string;
  }>({
    isOpen: false,
    topic: 'General HORECA Enquiry',
    district: 'Salem (HQ)',
  });

  const handleOpenQuote = useCallback((topic: string, district = 'Salem (HQ)') => {
    setQuoteState({
      isOpen: true,
      topic,
      district,
    });
  }, []);

  const handleCloseQuote = useCallback(() => {
    setQuoteState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar onOpenQuote={handleOpenQuote} />
      <main className="flex-1">
        <HeroBento onOpenQuote={handleOpenQuote} />
        <EquipmentCatalogue onOpenQuote={handleOpenQuote} />
        <IndustrySolutions onOpenQuote={handleOpenQuote} />
        <ShowroomAndDistricts onOpenQuote={handleOpenQuote} />
        <TestimonialsAndFaq />
      </main>
      <FooterAndMobileBar onOpenQuote={handleOpenQuote} />
      {quoteState.isOpen && (
        <QuoteModal
          key={`${quoteState.topic}-${quoteState.district}`}
          topic={quoteState.topic}
          initialDistrict={quoteState.district}
          onClose={handleCloseQuote}
        />
      )}
    </div>
  );
}
