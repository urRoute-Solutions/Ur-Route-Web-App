import type { Metadata } from "next";
import Link from "next/link";
import { Bus, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = { title: "urRoute — Sign in" };

const HIGHLIGHTS = [
  "Search 200+ verified routes across India",
  "Earn loyalty rewards on every single trip",
  "Unlock bigger discounts as you ride more",
  "Secure payments — powered by Razorpay",
];

const LEVELS = [
  { code: "L1", name: "Welcome", color: "bg-slate-400/10 text-slate-200 border-slate-400/30" },
  { code: "L2", name: "Stay",    color: "bg-blue-400/10 text-blue-300 border-blue-400/30" },
  { code: "L3", name: "Loyalty", color: "bg-purple-400/10 text-purple-300 border-purple-400/30" },
  { code: "L4", name: "Champion",color: "bg-orange-400/10 text-[#F6B21A] border-[#F6B21A]/40" },
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex bg-[#FFF8EE]">
      {/* ── Left panel: Premium Navy Brand ──────────────────────── */}
      <div className="hidden lg:flex lg:w-[45%] shrink-0 flex-col justify-between p-12 relative overflow-hidden" 
           style={{ backgroundColor: "#08254B" }}>
        
        {/* Subtle background texture */}
        <div className="absolute inset-0 pointer-events-none opacity-5"
          style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />

        {/* Logo */}
        <Link href="/" className="relative z-10 flex flex-col items-start gap-0 group w-max">
            <h1 className="text-3xl font-black tracking-tighter text-white" style={{ lineHeight: 0.9 }}>
              Ur<span style={{ color: "#F6B21A" }}>Route</span>
            </h1>
            <span className="text-[10px] font-bold tracking-widest text-[#FDF4E6]/60 uppercase mt-1">
              Every Journey Earns You More
            </span>
        </Link>

        {/* Center content */}
        <div className="space-y-10 relative z-10 my-auto py-10">
          {/* Heading */}
          <div className="space-y-5">
            <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 w-max text-[10px] font-bold uppercase tracking-[0.2em] text-[#F6B21A]">
              B2B2C Bus Loyalty Platform
            </p>
            <h1 className="text-4xl lg:text-[2.75rem] font-extrabold text-white leading-[1.1] tracking-tight">
              Book smarter.<br />
              <span style={{ color: "#F6B21A" }}>Earn every mile.</span>
            </h1>
            <p className="text-[#FDF4E6]/70 text-base font-medium leading-relaxed max-w-sm">
              Join thousands of travelers who earn loyalty rewards and unlock exclusive discounts with every journey across India.
            </p>
          </div>

          {/* Highlights */}
          <ul className="space-y-4">
            {HIGHLIGHTS.map((text) => (
              <li key={text} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" style={{ color: "#F6B21A" }} />
                <span className="text-[#FDF4E6]/80 font-medium text-sm leading-snug">{text}</span>
              </li>
            ))}
          </ul>

          {/* Level pills */}
          <div className="pt-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#FDF4E6]/40 mb-3">
              Journey Ladder Tiers
            </p>
            <div className="flex flex-wrap gap-2.5">
              {LEVELS.map((l) => (
                <span
                  key={l.code}
                  className={`text-[11px] font-bold px-3.5 py-1.5 rounded-full border ${l.color}`}
                >
                  {l.code} · {l.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        <p className="relative z-10 text-[#FDF4E6]/30 text-xs font-medium">
          © {new Date().getFullYear()} UrRoute. All rights reserved.
        </p>
      </div>

      {/* ── Right panel: form ─────────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <Link href="/" className="flex lg:hidden flex-col items-center gap-0 group mb-10 w-max mx-auto">
              <h1 className="text-3xl font-black tracking-tighter" style={{ color: "#08254B", lineHeight: 0.9 }}>
                Ur<span style={{ color: "#F6B21A" }}>Route</span>
              </h1>
              <span className="text-[9px] font-bold tracking-widest text-[#1B1B1B]/40 uppercase mt-1">
                Every Journey Earns You More
              </span>
          </Link>
          {children}
        </div>
      </div>
    </div>
  );
}
