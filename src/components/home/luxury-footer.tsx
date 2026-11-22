"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck, Mail, MapPin } from "lucide-react";

export function LuxuryFooter() {
  return (
    <footer className="relative z-10 w-full bg-[#1D1A1C] text-white pt-20 pb-12 px-6 sm:px-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
        
        {/* Brand Col */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="font-editorial text-3xl font-bold tracking-tight text-white">
              urRoute
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full border border-[#F39419] text-[#F39419]">
              Luxe
            </span>
          </Link>
          <p className="text-xs text-white/70 max-w-sm leading-relaxed mt-1">
            Redefining intercity and regional travel across India. Luxury coaches, verified operators, curated stays, and tier-based loyalty rewards that never expire.
          </p>
          <div className="flex items-center gap-2 text-xs text-[#F39419] font-medium mt-2">
            <ShieldCheck className="h-4 w-4" /> 100% Verified Safe Fleets & Operators
          </div>
        </div>

        {/* Explore Col */}
        <div>
          <h4 className="font-bold text-xs uppercase tracking-wider text-white/50 mb-4">
            Curated Hubs
          </h4>
          <ul className="flex flex-col gap-2.5 text-xs text-white/80">
            <li><Link href="/search?origin=Chennai&destination=Coimbatore" className="hover:text-[#F39419] transition-colors">Chennai ↔ Coimbatore</Link></li>
            <li><Link href="/search?origin=Bangalore&destination=Mysore" className="hover:text-[#F39419] transition-colors">Bangalore ↔ Mysore</Link></li>
            <li><Link href="/search?origin=Madurai&destination=Trichy" className="hover:text-[#F39419] transition-colors">Madurai ↔ Trichy</Link></li>
            <li><Link href="/search?origin=Salem&destination=Chennai" className="hover:text-[#F39419] transition-colors">Salem ↔ Chennai</Link></li>
            <li><Link href="/search" className="hover:text-[#F39419] transition-colors">All 200+ Routes</Link></li>
          </ul>
        </div>

        {/* Company Col */}
        <div>
          <h4 className="font-bold text-xs uppercase tracking-wider text-white/50 mb-4">
            Platform
          </h4>
          <ul className="flex flex-col gap-2.5 text-xs text-white/80">
            <li><Link href="#loyalty" className="hover:text-[#F39419] transition-colors">Loyalty Rewards</Link></li>
            <li><Link href="/register/operator" className="hover:text-[#F39419] transition-colors">For Bus Operators</Link></li>
            <li><Link href="/about" className="hover:text-[#F39419] transition-colors">Our Story</Link></li>
            <li><Link href="/contact" className="hover:text-[#F39419] transition-colors">24/7 Support</Link></li>
            <li><Link href="/status" className="hover:text-[#F39419] transition-colors">Fleet Status</Link></li>
          </ul>
        </div>

        {/* Newsletter / Exclusive updates */}
        <div>
          <h4 className="font-bold text-xs uppercase tracking-wider text-white/50 mb-4">
            Exclusive Offers
          </h4>
          <p className="text-xs text-white/70 leading-relaxed mb-3">
            Receive private weekend stay deals and operator upgrade passes.
          </p>
          <div className="flex items-center rounded-full bg-white/10 border border-white/20 p-1.5 focus-within:border-[#F39419]">
            <input
              type="email"
              placeholder="Your email"
              className="w-full bg-transparent px-3 text-xs text-white outline-none placeholder:text-white/40"
            />
            <button
              type="button"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F39419] text-[#1D1A1C] hover:scale-105 transition-transform"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4">
        <p>© 2026 urRoute Technologies Ltd. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          <Link href="/contact" className="hover:text-white transition-colors">Security</Link>
        </div>
      </div>
    </footer>
  );
}
