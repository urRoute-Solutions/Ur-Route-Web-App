"use client";

import { useState, useEffect } from "react";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const STORIES = [
  {
    quote:
      "I commute between Chennai and Coimbatore twice every month. Climbing to Level 3 unlocked flat operator rebates that save me over ₹450 per trip. The luxury sleeper coaches are whisper quiet.",
    name: "Priya Nair",
    role: "Senior Consultant · Chennai",
    savings: "₹5,400 saved this year",
    rating: 5,
  },
  {
    quote:
      "The expressway journey between Bangalore and Mysore is a breeze. Live tracking was accurate to the minute, the seats reclined completely, and hitting Champion tier made every return journey practically half-price.",
    name: "Karthik Sundaram",
    role: "Tech Entrepreneur · Bangalore",
    savings: "₹3,200 saved",
    rating: 5,
  },
  {
    quote:
      "Traveling with family to Madurai for temple visits used to be exhausting. Booking four berths together on UrRoute took thirty seconds, and the operator treated us with royal hospitality.",
    name: "Ananya Krishnan",
    role: "Educator · Coimbatore",
    savings: "₹1,800 saved",
    rating: 5,
  },
];

export function StoriesSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % STORIES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  const story = STORIES[active]!;

  return (
    <section className="relative z-10 w-full py-16 sm:py-20 px-4 sm:px-10 max-w-5xl mx-auto">
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative rounded-3xl bg-white/85 backdrop-blur-xl p-6 sm:p-14 shadow-xl border border-white/90 text-center flex flex-col items-center overflow-hidden"
      >
        {/* Ambient background glow */}
        <div
          className="absolute -top-24 -right-24 w-72 h-72 rounded-full pointer-events-none opacity-40"
          style={{ background: "radial-gradient(circle, #F39419 0%, transparent 70%)" }}
        />
        <div
          className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full pointer-events-none opacity-30"
          style={{ background: "radial-gradient(circle, #F7D9C6 0%, transparent 70%)" }}
        />

        <Quote className="h-10 w-10 text-[#F39419] mb-6 opacity-90" />

        <div className="relative w-full min-h-[190px] sm:min-h-[170px] flex items-center justify-center">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center w-full"
            >
              <div className="flex items-center gap-1 text-[#FF4D5E] mb-4">
                {[...Array(story.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>

              <p className="font-editorial text-lg sm:text-3xl text-[#1D1A1C] leading-relaxed max-w-3xl font-normal">
                &ldquo;{story.quote}&rdquo;
              </p>

              <div className="mt-6 sm:mt-8">
                <p className="font-bold text-sm text-[#1D1A1C]">{story.name}</p>
                <p className="text-xs text-[#5C5156] mt-0.5">
                  {story.role} &nbsp;·&nbsp;{" "}
                  <span className="font-bold text-[#F39419]">{story.savings}</span>
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Indicators & Controls */}
        <div className="flex items-center gap-4 mt-8 sm:mt-10 relative z-10">
          <button
            type="button"
            onClick={() => setActive((prev) => (prev - 1 + STORIES.length) % STORIES.length)}
            aria-label="Previous testimonial"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#1D1A1C]/15 bg-white/80 hover:bg-white text-[#1D1A1C] transition-all hover:scale-105 active:scale-95"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2">
            {STORIES.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`View testimonial ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === active ? "w-8 bg-[#F39419]" : "w-2 bg-[#1D1A1C]/20 hover:bg-[#1D1A1C]/40"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setActive((prev) => (prev + 1) % STORIES.length)}
            aria-label="Next testimonial"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#1D1A1C]/15 bg-white/80 hover:bg-white text-[#1D1A1C] transition-all hover:scale-105 active:scale-95"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
