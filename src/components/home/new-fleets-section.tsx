"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Star, ChevronLeft, ChevronRight, ShieldCheck, Zap } from "lucide-react";

interface FleetItem {
  id: number;
  name: string;
  coachType: string;
  rating: string;
  reviews: number;
  badge: string;
  image: string;
  amenities: string;
  popularRoutes: string;
}

const NEW_FLEETS: FleetItem[] = [
  {
    id: 1,
    name: "Jubile Travels",
    coachType: "Volvo Multi-Axle Luxury Sleeper",
    rating: "4.9",
    reviews: 210,
    badge: "Brand New 2026",
    image: "/fleet-jubile.webp",
    amenities: "AC · Wi-Fi · Berths with USB",
    popularRoutes: "Chennai ↔ Coimbatore",
  },
  {
    id: 2,
    name: "Red Express Travels",
    coachType: "LEERAZ Air-Suspension Executive",
    rating: "4.8",
    reviews: 185,
    badge: "Ultra Comfort",
    image: "/fleet-red-express.webp",
    amenities: "Air Suspension · Ergonomic Berths",
    popularRoutes: "Bangalore ↔ Salem ↔ Chennai",
  },
  {
    id: 3,
    name: "SK.Babu Travels",
    coachType: "High-Tech 2+1 AC Sleeper",
    rating: "4.9",
    reviews: 320,
    badge: "Night Cruiser",
    image: "/fleet-sk-babu.webp",
    amenities: "LED Ambient · Individual Screens",
    popularRoutes: "Madurai ↔ Bangalore ↔ Chennai",
  },
  {
    id: 4,
    name: "Rathimeena Travels",
    coachType: "Royal 1+1 Seat & Sleeper",
    rating: "4.9",
    reviews: 440,
    badge: "Passenger Choice",
    image: "/fleet-rathimeena.webp",
    amenities: "1+1 Privacy · Zero Disturbance",
    popularRoutes: "Trichy ↔ Chennai ↔ Tanjore",
  },
  {
    id: 5,
    name: "Lion Travels",
    coachType: "BharatBenz Luxury Cruiser",
    rating: "4.8",
    reviews: 195,
    badge: "Mercedes Engine",
    image: "/fleet-lion.webp",
    amenities: "Silent Cabin · Wide Berths",
    popularRoutes: "Coimbatore ↔ Bangalore",
  },
  {
    id: 6,
    name: "Eesan Travels",
    coachType: "BharatBenz Cozy Cruiser",
    rating: "4.8",
    reviews: 165,
    badge: "Eco Smooth",
    image: "/fleet-eesan.webp",
    amenities: "Plush Recliners · Live Tracking",
    popularRoutes: "Salem ↔ Chennai ↔ Pondicherry",
  },
];

export function NewFleetsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -340, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 340, behavior: "smooth" });
    }
  };

  return (
    <section className="relative z-10 w-full py-16 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* ── HEADER ── */}
      <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F39419]/30 bg-[#FFF8EE] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#E68A00] mb-2.5">
            <Sparkles className="h-3.5 w-3.5 text-[#F39419]" />
            Latest Operator Additions
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#1D1A1C] font-normal tracking-tight">
            New Fleets ! Give a Try
          </h2>
          <p className="text-xs sm:text-sm text-[#5C5156] mt-1.5 font-medium">
            Experience newly launched luxury sleepers and air-suspension coaches with elevated comfort.
          </p>
        </div>

        {/* Scroll Controls (Matching AbhiBus & Travel portals) */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={scrollLeft}
            aria-label="Scroll left"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1D1A1C]/15 bg-white/80 hover:bg-white text-[#1D1A1C] shadow-sm transition-transform hover:scale-105 active:scale-95"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={scrollRight}
            aria-label="Scroll right"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1D1A1C]/15 bg-white/80 hover:bg-white text-[#1D1A1C] shadow-sm transition-transform hover:scale-105 active:scale-95"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* ── FLEET CAROUSEL ROW ── */}
      <div
        ref={scrollRef}
        className="flex items-stretch gap-5 overflow-x-auto pb-4 pt-1 no-scrollbar scroll-smooth snap-x snap-mandatory"
        style={{ scrollbarWidth: "none" }}
      >
        {NEW_FLEETS.map((fleet) => (
          <Link
            key={fleet.id}
            href={`/search?operator=${encodeURIComponent(fleet.name)}`}
            className="group shrink-0 block snap-start w-[280px] sm:w-[320px] rounded-3xl bg-white p-3 shadow-md border border-[#1D1A1C]/5 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl flex flex-col justify-between"
          >
            {/* Bus Photo Box */}
            <div className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden mb-3.5 bg-gray-100">
              <Image
                src={fleet.image}
                alt={fleet.name}
                fill
                sizes="320px"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />

              {/* Floating Badge */}
              <div className="absolute top-3 left-3 rounded-full bg-[#1D1A1C]/80 backdrop-blur-md px-3 py-0.5 text-[10px] font-extrabold text-white border border-white/20">
                {fleet.badge}
              </div>

              {/* Verified Fleet Tag */}
              <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-white/90 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-bold text-[#1D1A1C] shadow-xs">
                <ShieldCheck className="h-3 w-3 text-[#2FA84F]" />
                <span>Verified Fleet</span>
              </div>
            </div>

            {/* Content Info */}
            <div className="px-1 flex flex-col flex-1">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-extrabold text-base text-[#1D1A1C] group-hover:text-[#F39419] transition-colors truncate">
                  {fleet.name}
                </h3>
                <span className="flex items-center gap-1 text-[#FF4D5E] font-bold text-xs shrink-0">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <span>{fleet.rating}</span>
                </span>
              </div>

              {/* Coach Specification */}
              <p className="text-xs font-semibold text-[#5C5156] truncate mb-2">
                {fleet.coachType}
              </p>

              {/* Amenities pill */}
              <div className="mt-auto pt-2.5 border-t border-gray-100 flex items-center justify-between text-[11px] text-[#8A7F83]">
                <span className="truncate">{fleet.amenities}</span>
                <span className="font-bold text-[#F39419] group-hover:translate-x-0.5 transition-transform">
                  Book →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
