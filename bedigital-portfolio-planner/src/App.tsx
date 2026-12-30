/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BrandOfferSection from './components/BrandOfferSection';
import ContentSection from './components/ContentSection';
import FunnelsSection from './components/FunnelsSection';
import AdsOutboundSection from './components/AdsOutboundSection';
import AutomationProofSection from './components/AutomationProofSection';
import { LightboxModal, BookingModal } from './components/Modals';
import type { LightboxItem } from './data/portfolioData';

export default function App() {
  const [activeCase, setActiveCase] = useState<LightboxItem | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#03040A] text-white">
      <Navbar onOpenBooking={() => setBookingOpen(true)} />

      <main>
        <HeroSection onOpenBooking={() => setBookingOpen(true)} />
        <BrandOfferSection onSelectCase={setActiveCase} />
        <ContentSection onSelectCase={setActiveCase} />
        <FunnelsSection onSelectCase={setActiveCase} />
        <AdsOutboundSection />
        <AutomationProofSection
          onSelectCase={setActiveCase}
          onOpenBooking={() => setBookingOpen(true)}
        />
      </main>

      <LightboxModal
        item={activeCase}
        onClose={() => setActiveCase(null)}
        onBookSimilar={() => setBookingOpen(true)}
      />

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
