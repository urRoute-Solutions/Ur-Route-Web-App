import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowLeft, Sparkles } from "lucide-react";
import { Logo } from "@/components/ui/logo";

export const metadata: Metadata = { title: "urRoute — Sign in" };

const HIGHLIGHTS = [
  "Search 200+ verified routes across India",
  "Earn lifetime loyalty rewards on every single trip",
  "Unlock up to 20% direct operator discounts",
  "Secure payments — powered by Razorpay",
];

const LEVELS = [
  { code: "L1", name: "Welcome", color: "bg-white/10 text-white/90 border-white/20" },
  { code: "L2", name: "Explorer", color: "bg-sky-400/10 text-sky-200 border-sky-400/30" },
  { code: "L3", name: "Elite", color: "bg-amber-400/10 text-amber-200 border-amber-400/30" },
  { code: "L4", name: "Champion", color: "bg-[#F39419]/20 text-[#F6B21A] border-[#F39419]/50" },
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="min-h-screen flex font-sans-luxury text-[#1D1A1C] selection:bg-[#F39419]/25"
      style={{
        background:
          "linear-gradient(180deg, #F7D9C6 0%, #FBE7DA 50%, #FDF0E7 100%)",
      }}
    >
      {/* ── Left panel: Espresso & Amber Luxury Brand ──────────────────────── */}
      <div
        className="hidden lg:flex lg:w-[44%] shrink-0 flex-col justify-between p-10 xl:p-12 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(155deg, #1D1A1C 0%, #2A2224 55%, #3B2B23 100%)",
        }}
      >
        {/* Warm ambient radial glow */}
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 w-96 h-96 rounded-full pointer-events-none opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, #F39419 0%, transparent 70%)" }}
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -left-24 w-96 h-96 rounded-full pointer-events-none opacity-15 blur-3xl"
          style={{ background: "radial-gradient(circle, #F7D9C6 0%, transparent 70%)" }}
        />

        {/* Subtle route-arc SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 900"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-15"
        >
          <path
            d="M-40 720 C 160 560, 420 620, 620 260"
            stroke="#F39419"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <circle cx="195" cy="603" r="4" fill="#F6B21A" />
          <circle cx="485" cy="410" r="4" fill="#F7D9C6" />
        </svg>

        {/* Top Bar: Logo + Back link */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <Link href="/" className="flex flex-col items-start gap-1.5 group w-max">
            <Logo size="lg" />
            <span className="text-[10px] font-bold tracking-[0.18em] text-[#F7D9C6]/65 uppercase">
              Every Journey Earns You More
            </span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 px-3.5 py-1.5 text-xs font-bold text-white/85 transition-all"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#F39419]" />
            <span>Home</span>
          </Link>
        </div>

        {/* Center content */}
        <div className="space-y-9 relative z-10 my-auto py-10">
          <div className="space-y-4">
            <p className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 w-max text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#F6B21A] backdrop-blur-md">
              <Sparkles className="h-3 w-3 text-[#F39419]" />
              <span>B2B2C Bus Loyalty Platform</span>
            </p>
            <h1 className="font-editorial text-4xl xl:text-5xl font-normal text-white leading-[1.08] tracking-tight">
              Book smarter.
              <span className="block bg-gradient-to-r from-[#F6B21A] via-[#F39419] to-[#E68A00] bg-clip-text text-transparent font-bold mt-1">
                Earn every mile.
              </span>
            </h1>
            <p className="text-[#F7D9C6]/75 text-sm xl:text-base font-normal leading-relaxed max-w-sm">
              Join thousands of travelers who earn lifetime loyalty rewards and unlock direct operator discounts on every journey across India.
            </p>
          </div>

          {/* Highlights */}
          <ul className="space-y-3.5">
            {HIGHLIGHTS.map((text) => (
              <li key={text} className="flex items-start gap-3">
                <CheckCircle2 className="h-4.5 w-4.5 shrink-0 mt-0.5 text-[#F39419]" />
                <span className="text-[#FDF0E7]/85 font-medium text-sm leading-snug">{text}</span>
              </li>
            ))}
          </ul>

          {/* Level pills */}
          <div className="pt-2">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#F7D9C6]/45 mb-3">
              Journey Ladder Tiers
            </p>
            <div className="flex flex-wrap gap-2">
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

        <p className="relative z-10 text-[#F7D9C6]/40 text-xs font-medium">
          © {new Date().getFullYear()} urRoute Technologies Ltd. All rights reserved.
        </p>
      </div>

      {/* ── Right panel: Warm Glassmorphic Form Card ─────────────────────────────────── */}
      <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8 lg:p-12 relative">
        {/* Mobile top bar */}
        <div className="w-full max-w-md flex lg:hidden items-center justify-between mb-6">
          <Link href="/" className="inline-flex items-center gap-1.5 rounded-full bg-white/80 backdrop-blur-md border border-[#1D1A1C]/10 px-3.5 py-1.5 text-xs font-bold text-[#1D1A1C] shadow-2xs">
            <ArrowLeft className="h-3.5 w-3.5 text-[#F39419]" />
            <span>Home</span>
          </Link>
          <Link href="/" className="inline-flex items-center">
            <Logo size="default" />
          </Link>
        </div>

        <div className="w-full max-w-md rounded-3xl bg-white/95 backdrop-blur-xl p-6 sm:p-9 shadow-[0_24px_60px_-15px_rgba(29,26,28,0.14)] border border-white">
          {children}
        </div>
      </div>
    </div>
  );
}
