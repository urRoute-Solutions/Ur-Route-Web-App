"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Compass, Award, MapPin, Phone, Ticket } from "lucide-react";
import { Logo } from "@/components/ui/logo";

export function LuxuryHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#stays", label: "Journeys & Stays", icon: MapPin },
    { href: "#loyalty", label: "Loyalty Rewards", icon: Award },
    { href: "/search", label: "Explore Routes", icon: Compass },
    { href: "/contact", label: "Contact Us", icon: Phone },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full h-[70px] sm:h-[74px] z-[500] transition-all duration-500 px-4 sm:px-8 lg:px-12 flex items-center justify-between ${
          scrolled || mobileMenuOpen
            ? "bg-[#F7D9C6]/90 backdrop-blur-xl shadow-sm border-b border-[#1D1A1C]/10 text-[#1D1A1C]"
            : "bg-gradient-to-b from-black/35 to-transparent text-white border-b border-white/15"
        }`}
      >
        {/* Brand Logo */}
        <div className="flex items-center gap-4 sm:gap-6">
          <Link href="/" className="flex items-center group" onClick={() => setMobileMenuOpen(false)}>
            <Logo size="default" />
          </Link>
        </div>

        {/* Middle Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-8 text-xs font-semibold tracking-wide">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative py-1 hover:opacity-80 transition-opacity after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#F39419] after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/bookings"
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
              scrolled || mobileMenuOpen
                ? "border border-[#1D1A1C]/20 text-[#1D1A1C] hover:bg-white"
                : "border border-white/40 text-white hover:bg-white/20"
            }`}
          >
            Track your Bus
          </Link>

          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 sm:px-5 py-2 text-xs font-bold bg-[#F39419] text-[#1D1A1C] hover:bg-white shadow-sm transition-all whitespace-nowrap shrink-0"
          >
            Sign In
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className={`lg:hidden flex h-9 w-9 items-center justify-center rounded-full border transition-all ${
              scrolled || mobileMenuOpen
                ? "border-[#1D1A1C]/20 text-[#1D1A1C] hover:bg-white"
                : "border-white/35 text-white hover:bg-white/15"
            }`}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-[70px] sm:top-[74px] z-[490] lg:hidden bg-[#FDF0E7]/95 backdrop-blur-xl border-b border-[#1D1A1C]/10 shadow-xl px-4 py-5 animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col gap-1.5 max-w-md mx-auto">
            {navLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-[#1D1A1C] hover:bg-white/80 transition-colors"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F39419]/15 text-[#E68A00]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <Link
              href="/bookings"
              onClick={() => setMobileMenuOpen(false)}
              className="sm:hidden flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-[#1D1A1C] hover:bg-white/80 transition-colors"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#1D1A1C]/10 text-[#1D1A1C]">
                <Ticket className="h-4 w-4" />
              </span>
              <span>Track your Bus</span>
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
