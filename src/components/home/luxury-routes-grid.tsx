"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Star, Bus, ArrowRight, ChevronDown } from "lucide-react";
import type { LuxuryRouteStay } from "./home-data";

interface LuxuryRoutesGridProps {
  stays: LuxuryRouteStay[];
  onSelectStay: (stay: LuxuryRouteStay) => void;
}

export function LuxuryRoutesGrid({ stays, onSelectStay }: LuxuryRoutesGridProps) {
  const [favorites, setFavorites] = useState<Record<number, boolean>>({});
  const [showAll, setShowAll] = useState(false);

  const toggleFavorite = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const visibleStays = showAll ? stays : stays.slice(0, 10);

  return (
    <section className="relative z-10 w-full py-16 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* ── SECTION HEADER ── */}
      <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
        <div>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#1D1A1C] font-normal tracking-tight">
            Popular Bus Routes
          </h2>
          <p className="text-xs sm:text-sm text-[#5C5156] mt-1.5 font-medium">
            Book tickets across 50+ verified top operators with guaranteed seats and direct loyalty cashbacks.
          </p>
        </div>

        <Link
          href="/search"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#1D1A1C]/15 bg-white/80 hover:bg-white px-5 py-2.5 text-xs font-extrabold text-[#1D1A1C] shadow-sm backdrop-blur-md transition-all hover:scale-105 active:scale-95"
        >
          View All Routes <ArrowRight className="h-3.5 w-3.5 text-[#F39419]" />
        </Link>
      </div>

      {/* ── 5-COLUMN RESPONSIVE GRID (REFERENCING ABHIBUS SCREENSHOT) ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
        {visibleStays.map((stay) => {
          const isLiked = favorites[stay.id] || false;
          return (
            <div
              key={stay.id}
              onClick={() => onSelectStay(stay)}
              className="group cursor-pointer relative rounded-2xl md:rounded-[22px] overflow-hidden bg-[#1D1A1C] shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl border border-white/60 aspect-[16/12] flex flex-col justify-between"
            >
              {/* Full-bleed Landmark Image */}
              <div className="absolute inset-0">
                <Image
                  src={stay.photo}
                  alt={stay.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                
                {/* AbhiBus Style Dark Frosted Bottom Gradient */}
                <div
                  className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-95"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.3) 40%, rgba(0,0,0,0.88) 85%, rgba(0,0,0,0.96) 100%)",
                  }}
                />
              </div>

              {/* Top Row: Floating Fare Pill & Heart Button */}
              <div className="relative z-10 p-3 flex items-center justify-between w-full">
                <div className="rounded-full bg-black/60 backdrop-blur-md border border-white/20 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-sm">
                  From <span className="text-[#F6B21A] font-extrabold text-xs">₹{stay.busPrice}</span>
                </div>

                <button
                  type="button"
                  onClick={(e) => toggleFavorite(e, stay.id)}
                  aria-label="Save route"
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white/85 backdrop-blur-md text-[#1D1A1C] shadow-xs transition-transform hover:scale-110 active:scale-90"
                >
                  <Heart
                    className={`h-3.5 w-3.5 transition-colors ${
                      isLiked ? "fill-[#FF4D5E] text-[#FF4D5E]" : "text-[#1D1A1C]"
                    }`}
                  />
                </button>
              </div>

              {/* Bottom Content: Route Title & Bus Count (Directly Matching AbhiBus style) */}
              <div className="relative z-10 p-3.5 pt-0 flex flex-col">
                {/* Route: e.g. "Chennai to Coimbatore" */}
                <h3 className="text-sm font-extrabold text-white leading-snug group-hover:text-[#F6B21A] transition-colors truncate">
                  {stay.name}
                </h3>

                {/* Subtext: "35+ Buses · 6h 30m" + Star rating */}
                <div className="mt-1 flex items-center justify-between text-[11px] text-white/85 font-medium">
                  <span className="flex items-center gap-1.5 truncate">
                    <span className="text-white/95 font-bold">{stay.busesCount || "30+ Buses"}</span>
                    <span className="text-white/40">·</span>
                    <span className="text-white/75">{stay.duration}</span>
                  </span>

                  <span className="flex items-center gap-0.5 text-[#F6B21A] font-extrabold text-[11px] shrink-0">
                    <Star className="h-3 w-3 fill-current" />
                    <span>{stay.rating}</span>
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── VIEW MORE BUTTON (FROM ABHIBUS SCREENSHOT) ── */}
      <div className="mt-10 flex justify-center">
        <button
          type="button"
          onClick={() => setShowAll(!showAll)}
          className="inline-flex items-center gap-2 rounded-full border border-[#1D1A1C]/15 bg-white hover:bg-[#FFF8EE] px-6 py-2.5 text-xs font-bold text-[#1D1A1C] shadow-sm transition-all hover:scale-105 active:scale-95"
        >
          <span>{showAll ? "Show Less" : "View more routes"}</span>
          <ChevronDown
            className={`h-4 w-4 text-[#F39419] transition-transform ${
              showAll ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>
    </section>
  );
}
