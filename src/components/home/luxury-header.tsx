"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bus, Compass, Award, ShieldCheck, Phone } from "lucide-react";

export function LuxuryHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full h-[74px] z-[500] transition-all duration-500 px-6 sm:px-12 flex items-center justify-between ${
        scrolled
          ? "bg-[#F7D9C6]/85 backdrop-blur-md shadow-sm border-b border-[#1D1A1C]/10 text-[#1D1A1C]"
          : "bg-transparent text-white border-b border-white/20"
      }`}
    >
      {/* Brand Logo */}
      <div className="flex items-center gap-6">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="font-editorial text-2xl sm:text-3xl font-bold tracking-tight">
            urRoute
          </span>
          <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full border border-current opacity-80">
            Luxe
          </span>
        </Link>
      </div>

      {/* Middle Navigation Links */}
      <nav className="hidden lg:flex items-center gap-8 text-xs font-semibold tracking-wide">
        <Link
          href="#stays"
          className="hover:opacity-75 transition-opacity"
        >
          Journeys & Stays
        </Link>
        <Link
          href="#loyalty"
          className="hover:opacity-75 transition-opacity"
        >
          Loyalty Rewards
        </Link>
        <Link
          href="/search"
          className="hover:opacity-75 transition-opacity"
        >
          Explore Routes
        </Link>
        <Link
          href="/contact"
          className="hover:opacity-75 transition-opacity"
        >
          Contact Us
        </Link>
      </nav>

      {/* Right Side Actions */}
      <div className="flex items-center gap-3">
        <Link
          href="/bookings"
          className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
            scrolled
              ? "border border-[#1D1A1C]/20 text-[#1D1A1C] hover:bg-white"
              : "border border-white/40 text-white hover:bg-white/20"
          }`}
        >
          Track your Bus
        </Link>

        <Link
          href="/login"
          className="inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-bold bg-[#F39419] text-[#1D1A1C] hover:bg-white shadow-sm transition-all"
        >
          Sign In
        </Link>
      </div>
    </header>
  );
}
