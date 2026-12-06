"use client";

import { useState } from "react";
import { CustomCursor } from "@/components/home/custom-cursor";
import { LuxuryHeader } from "@/components/home/luxury-header";
import { HeroHaloCarousel } from "@/components/home/hero-halo-carousel";
import { FloatingSearchCapsule } from "@/components/home/floating-search-capsule";
import { HighwayRoadRibbon } from "@/components/home/highway-road-ribbon";
import { LuxuryRoutesGrid } from "@/components/home/luxury-routes-grid";
import { RouteDetailModal } from "@/components/home/route-detail-modal";
import { JourneyLadderSection } from "@/components/home/journey-ladder-section";
import { NewFleetsSection } from "@/components/home/new-fleets-section";
import { SmartGamersStatsSection } from "@/components/home/smart-gamers-stats-section";
import { StoriesSection } from "@/components/home/stories-section";
import { FaqSection } from "@/components/home/faq-section";
import { LuxuryFooter } from "@/components/home/luxury-footer";
import { LUXURY_ROUTES_STAYS, type LuxuryRouteStay } from "@/components/home/home-data";

export function LandingPage() {
  const [selectedStay, setSelectedStay] = useState<LuxuryRouteStay | null>(null);

  return (
    <div
      className="relative min-h-screen font-sans-luxury text-[#1D1A1C] overflow-x-hidden selection:bg-[#F39419]/25 selection:text-[#1D1A1C]"
      style={{
        background:
          "linear-gradient(180deg, #F7D9C6 0vh, #F7D9C6 95vh, #FBE7DA 150vh, #FDF0E7 100%)",
      }}
    >
      {/* 1. Fluid Custom Cursor (Desktop Only) */}
      <CustomCursor />

      {/* 2. Glassmorphic Luxury Header */}
      <LuxuryHeader />

      {/* 3. Hero Section with Right-Rail Halo Carousel */}
      <HeroHaloCarousel />

      {/* 4. Floating Glassmorphic Search Capsule (Overlaps Hero bottom) */}
      <div className="-mt-8 md:-mt-12 relative z-30 mb-4 sm:mb-6">
        <FloatingSearchCapsule initialFrom="Chennai" initialTo="Coimbatore" />
      </div>

      {/* 4b. Animated Milestone Highway Ribbon */}
      <HighwayRoadRibbon />

      {/* 5. Recommended Stays & Routes Grid Section */}
      <section id="stays">
        <LuxuryRoutesGrid
          stays={LUXURY_ROUTES_STAYS}
          onSelectStay={(stay) => setSelectedStay(stay)}
        />
      </section>

      {/* 6. UrRoute Loyalty Ladder (Tiers L1 - L4) */}
      <JourneyLadderSection />

      {/* 7. New Fleets ! Give a Try */}
      <NewFleetsSection />

      {/* 7b. UrRoute Smart Gamers Stats Banner */}
      <SmartGamersStatsSection />

      {/* 8. Stories / Editorial Testimonial Carousel */}
      <StoriesSection />

      {/* 9. Online Bus Booking FAQs */}
      <FaqSection />

      {/* 10. Luxury Editorial Footer */}
      <LuxuryFooter />

      {/* 9. Interactive Full Route/Stay Detail Modal (Reference Alignment) */}
      <RouteDetailModal
        item={selectedStay}
        onClose={() => setSelectedStay(null)}
        onSelectSimilar={(item) => setSelectedStay(item)}
        allStays={LUXURY_ROUTES_STAYS}
      />
    </div>
  );
}
