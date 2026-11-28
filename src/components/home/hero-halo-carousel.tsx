"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { HERO_SLIDES } from "./home-data";
import { MapPin, ArrowRight, Bus } from "lucide-react";

interface HeroHaloCarouselProps {
  onSelectRoute?: (origin: string, destination: string) => void;
}

export function HeroHaloCarousel({ onSelectRoute }: HeroHaloCarouselProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  // Auto advance slides every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((curr) => (curr + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[activeSlide]!;

  return (
    <section className="relative w-full min-h-[80vh] sm:min-h-[88vh] lg:min-h-[92vh] flex flex-col justify-between overflow-hidden pt-24 sm:pt-32">
      {/* ── 1. PRELOADED PARALLEL SLIDE STACK (INSTANT 0MS TRANSITIONS) ── */}
      <div className="absolute inset-0 z-0">
        {HERO_SLIDES.map((s, idx) => {
          const isActive = idx === activeSlide;
          return (
            <div
              key={s.bgImage}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out will-change-[opacity] ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <Image
                src={s.bgImage}
                alt={s.heading}
                fill
                priority={idx === 0}
                loading={idx === 0 ? "eager" : "eager"}
                sizes="100vw"
                quality={85}
                className="object-cover object-center brightness-95"
              />
              {/* Dark & Warm Atmospheric Gradients for High Readability */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to right, rgba(29,26,28,0.88) 0%, rgba(29,26,28,0.60) 45%, rgba(29,26,28,0.2) 100%)",
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, #F7D9C6 0%, rgba(247,217,198,0.4) 18%, transparent 50%)",
                }}
              />
            </div>
          );
        })}

        {/* Ambient Mist & Fog Particles */}
        <div
          className="absolute inset-x-0 bottom-0 h-72 pointer-events-none opacity-40 mix-blend-screen animate-drift-slow z-15"
          style={{
            background:
              "radial-gradient(ellipse at 50% 100%, rgba(255,255,255,0.7) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* ── 2. HERO CONTENT CONTAINER ── */}
      <div className="container relative z-20 mx-auto px-6 sm:px-10 flex-1 flex flex-col justify-center py-6 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left: Professional, Crisp Typography */}
          <div className="lg:col-span-8 max-w-2xl text-white">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Category Micro-Pill */}
                <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.15em] uppercase text-white/95 backdrop-blur-md mb-4 sm:mb-6 shadow-sm">
                  <MapPin className="h-3 w-3 text-[#F39419]" />
                  <span>{slide.tagline}</span>
                </div>

                {/* Main Headline with High-End Styling */}
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-white leading-[1.08] drop-shadow-md">
                  <span className="font-editorial block text-white">
                    {slide.titlePrimary || slide.heading}
                  </span>
                  {slide.titleAccent && (
                    <span className="font-editorial block bg-gradient-to-r from-[#F6B21A] via-[#F39419] to-[#E68A00] bg-clip-text text-transparent font-bold mt-1">
                      {slide.titleAccent}
                    </span>
                  )}
                </h1>

                {/* Subtitle */}
                <p className="mt-4 sm:mt-6 text-sm sm:text-base text-white/85 leading-relaxed font-normal max-w-xl drop-shadow-sm">
                  {slide.subheading}
                </p>

                {/* Glassmorphic Corridor Strip */}
                <div className="mt-6 sm:mt-8 inline-flex flex-wrap items-center gap-3.5 sm:gap-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 px-4 sm:px-5 py-3 shadow-lg max-w-full">
                  <div className="flex flex-col min-w-0">
                    <span className="text-[9px] font-bold uppercase tracking-widest text-white/70">
                      Signature Corridor
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold text-white flex items-center gap-1.5 sm:gap-2 mt-0.5 flex-wrap">
                      <Bus className="h-3.5 w-3.5 text-[#F39419] shrink-0" />
                      <span>{slide.origin}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#F39419] shrink-0" />
                      <span>{slide.destination}</span>
                    </span>
                  </div>

                  <div className="hidden xs:block sm:block h-8 w-px bg-white/20" />

                  <div className="flex flex-col">
                    <span className="text-[9px] font-bold uppercase tracking-widest text-white/70">
                      Starts From
                    </span>
                    <span className="text-base sm:text-lg font-bold text-[#F39419]">
                      {slide.startingFare}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Mobile & Tablet Slide Switcher */}
            <div className="mt-6 flex lg:hidden items-center gap-2 flex-wrap">
              {HERO_SLIDES.map((s, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={s.landmark}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`View ${s.origin} to ${s.destination} corridor`}
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-bold transition-all backdrop-blur-md border ${
                      isActive
                        ? "bg-[#F39419] text-[#1D1A1C] border-[#F39419] shadow-md"
                        : "bg-white/10 text-white/85 border-white/20 hover:bg-white/20"
                    }`}
                  >
                    <span className="relative h-4 w-4 rounded-full overflow-hidden shrink-0 ring-1 ring-white/40">
                      <Image src={s.thumb} alt={s.landmark} fill sizes="16px" className="object-cover" />
                    </span>
                    <span>{s.destination}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Circular Halo Rail Preview (Direct from Reference) */}
          <div className="hidden lg:flex lg:col-span-4 flex-col items-center justify-center relative min-h-[380px]">
            {/* Concentric Halo Rings */}
            <div className="absolute right-12 w-48 h-48 rounded-full border border-white/20 pointer-events-none animate-pulse-halo" />
            <div className="absolute right-8 w-56 h-56 rounded-full border border-white/10 pointer-events-none" />

            {/* Thumbs Vertical Stack with active connector */}
            <div className="relative z-10 flex flex-col items-center gap-5">
              {HERO_SLIDES.map((s, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <div key={idx} className="relative flex items-center">
                    {/* Active Caption connector */}
                    {isActive && (
                      <motion.div
                        layoutId="active-connector"
                        className="absolute right-full mr-4 hidden xl:flex items-center gap-2 pr-2"
                        transition={{ duration: 0.4 }}
                      >
                        <div className="text-right">
                          <p className="text-xs font-bold text-white whitespace-nowrap drop-shadow-sm">{s.landmark}</p>
                          <p className="text-[10px] text-white/80 whitespace-nowrap">{s.origin} → {s.destination}</p>
                        </div>
                        <div className="w-8 h-px bg-[#F39419]" />
                      </motion.div>
                    )}

                    {/* Circular Thumb */}
                    <button
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Select ${s.landmark} (${s.origin} to ${s.destination})`}
                      className={`rail-thumb relative rounded-full overflow-hidden transition-all duration-300 ${
                        isActive
                          ? "w-20 h-20 ring-4 ring-[#F39419] shadow-2xl scale-105"
                          : "w-14 h-14 opacity-75 hover:opacity-100 hover:scale-105 ring-2 ring-white/40"
                      }`}
                    >
                      <Image
                        src={s.thumb}
                        alt={s.heading}
                        fill
                        sizes="80px"
                        loading="eager"
                        className="object-cover"
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>

      {/* Hero Bottom Padding to host the floating search pill */}
      <div className="h-10 md:h-16" />
    </section>
  );
}
