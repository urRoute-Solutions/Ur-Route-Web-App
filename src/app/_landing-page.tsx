"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { ArrowRight, ArrowLeftRight, MapPin, Calendar, Search, Users, ShieldCheck, Award, Zap, Gift, Bus, Trophy, Sparkles, Headphones, ChevronRight, TrendingUp, Star, CheckCircle2, MapPinned, Clock3, Banknote, Quote } from "lucide-react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

/* ─────────────────────────────────────────────────────────
   Animation Helpers
───────────────────────────────────────────────────────── */
function FadeUp({ children, delay = 0, className }: {
  children: React.ReactNode; delay?: number; className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}>
      {children}
    </motion.div>
  );
}

function FadeIn({ children, delay = 0, className }: {
  children: React.ReactNode; delay?: number; className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.7, delay }}
      className={className}>
      {children}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────
   Static Data
───────────────────────────────────────────────────────── */
const POPULAR_SEARCHES = [
  { from: "Chennai",   to: "Coimbatore" },
  { from: "Bangalore", to: "Mysore"     },
  { from: "Madurai",   to: "Trichy"     },
  { from: "Salem",     to: "Chennai"    },
];

const FEATURE_STRIP = [
  { icon: Trophy,      title: "Level Based",         sub: "Loyalty Program",   color: "#F6B21A", bg: "#FFF8EE" },
  { icon: Zap,         title: "Journey Challenges",  sub: "Earn More Rewards", color: "#E68A00", bg: "#FFF3E0" },
  { icon: Gift,        title: "Exclusive Offers",    sub: "For Every Level",   color: "#2FA84F", bg: "#F0FBF3" },
  { icon: ShieldCheck, title: "Secure Booking",      sub: "Safe & Easy",       color: "#08254B", bg: "#EEF2FF" },
  { icon: Headphones,  title: "24/7 Support",        sub: "We're Here",        color: "#7C3AED", bg: "#F5F3FF" },
];

const WHY_CARDS = [
  { img: "/why-journey-ladder.png",     title: "Journey Ladder",      desc: "Complete journeys, climb levels & unlock rewards.",     link: "/dashboard/journey-ladder", cta: "View Levels"     },
  { img: "/why-exclusive-discounts.png",title: "Exclusive Discounts",  desc: "Get better offers as you travel more.",                link: "/#offers",                  cta: "Know More"       },
  { img: "/why-custom-offers.png",      title: "Custom Offers",        desc: "Operators set their own offers & rewards.",             link: "/register/operator",        cta: "For Operators"   },
  { img: "/why-trusted-operators.png",  title: "Trusted Operators",    desc: "Verified operators for a safe journey.",               link: "/search",                   cta: "View Operators"  },
];

const POPULAR_ROUTES = [
  { from: "Chennai",   to: "Coimbatore", price: "₹499", trips: "30+ Buses", duration: "6h 30m"  },
  { from: "Bangalore", to: "Mysore",     price: "₹299", trips: "25+ Buses", duration: "3h 00m"  },
  { from: "Madurai",   to: "Trichy",     price: "₹349", trips: "18+ Buses", duration: "2h 30m"  },
  { from: "Salem",     to: "Chennai",    price: "₹399", trips: "22+ Buses", duration: "4h 45m"  },
];

const JOURNEY_LEVELS = [
  { n: "L1", name: "Welcome",  range: "Trips 1–4",  desc: "Start earning from your very first ride.",   grad: "from-slate-400 to-slate-500",   ring: "#94a3b8", perks: ["Entry rewards", "Platform benefits"] },
  { n: "L2", name: "Stay",     range: "Trips 5–8",  desc: "Better offers & group bonuses begin here.",  grad: "from-blue-500 to-blue-700",     ring: "#60a5fa", perks: ["Group bonuses", "Better discounts"]  },
  { n: "L3", name: "Loyalty",  range: "Trips 9–12", desc: "Flat rewards & priority perks unlock.",      grad: "from-violet-500 to-purple-700", ring: "#a78bfa", perks: ["Priority seating", "Flat rewards"]   },
  { n: "L4", name: "Champion", range: "Trips 13+",  desc: "Top-tier deals. Progress never resets.",    grad: "from-yellow-400 to-orange-500", ring: "#fbbf24", perks: ["Max discounts", "VIP treatment"]      },
];

const TESTIMONIALS = [
  {
    name: "Priya Nair",      role: "Frequent Traveler · Chennai",      init: "PN",
    avatar: "from-purple-500 to-indigo-600",
    quote: "I travel Chennai–Bangalore every month. My operator's L3 reward saves me over ₹400 per trip. It adds up to thousands a year without any effort.",
    stars: 5, savings: "₹4,800 saved/year",
  },
  {
    name: "Karthik Sundaram", role: "Business Traveler · Bangalore",    init: "KS",
    avatar: "from-blue-500 to-cyan-600",
    quote: "Booking is instant, the seat I pick is always mine, and hitting Champion level genuinely changed how much I pay every single trip.",
    stars: 5, savings: "₹2,200 saved",
  },
  {
    name: "Ananya Krishnan",  role: "College Student · Coimbatore",     init: "AK",
    avatar: "from-emerald-500 to-teal-600",
    quote: "Group bonuses are real. My operator gives ₹60 per extra person — four of us on weekends is so much cheaper now.",
    stars: 5, savings: "₹1,440 saved",
  },
];

/* ─────────────────────────────────────────────────────────
   Main Component
───────────────────────────────────────────────────────── */
/* ─────────────────────────────────────────────────────────
   Route Carousel — horizontal scroll
───────────────────────────────────────────────────────── */

function RouteCarousel() {
  const repeatedRoutes = [...POPULAR_ROUTES, ...POPULAR_ROUTES, ...POPULAR_ROUTES, ...POPULAR_ROUTES, ...POPULAR_ROUTES, ...POPULAR_ROUTES];

  return (
    <div className="relative z-10 w-full overflow-hidden pb-10">
      <style>{`
        @keyframes slideMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: slideMarquee 45s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
      
      {/* Header */}
      <div className="container">
        <FadeUp className="flex items-end justify-between mb-10">
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left w-full sm:w-auto">
            <div className="inline-flex items-center gap-2 font-bold mb-3" style={{ color: "#08254B" }}>
              <Bus className="h-5 w-5 text-[#08254B]" />
              <h2 className="text-2xl font-black tracking-tight" style={{ color: "#08254B" }}>
                Popular Routes
              </h2>
            </div>
          </div>
          {/* Nav arrows / CTA */}
          <div className="hidden sm:flex items-center gap-4">
            <Link href="/search"
              className="inline-flex items-center gap-1.5 text-sm font-bold transition-all hover:gap-2"
              style={{ color: "#08254B" }}>
              View All Routes <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </FadeUp>
      </div>

      {/* Scroll track — edge fades */}
      <div className="relative border-b" style={{ borderColor: "#EAD8B6", paddingBottom: "3rem" }}>
        <div className="absolute left-0 inset-y-0 w-24 pointer-events-none z-10"
          style={{ background: "linear-gradient(90deg, #FDF4E6, transparent)" }} />
        <div className="absolute right-0 inset-y-0 w-24 pointer-events-none z-10"
          style={{ background: "linear-gradient(-90deg, #FDF4E6, transparent)" }} />

        <div className="overflow-hidden w-full flex">
          <div className="animate-marquee gap-6 px-4 pt-6 items-stretch">
            {repeatedRoutes.map((r, i) => (
              <Link key={`${r.from}-${r.to}-${i}`}
                href={`/search?origin=${encodeURIComponent(r.from)}&destination=${encodeURIComponent(r.to)}`}
                className="group shrink-0 block" style={{ width: 300 }}>
                <div
                  className="relative overflow-hidden rounded-2xl h-full flex flex-col transition-all duration-300 bg-white ease-out shadow-sm hover:shadow-[0_20px_40px_-10px_rgba(8,37,75,0.15)] hover:-translate-y-2 hover:scale-[1.02]"
                  style={{ border: "2px solid #EAD8B6" }}
                  onMouseEnter={(e) => {
                     e.currentTarget.style.borderColor = "#F6B21A";
                  }}
                  onMouseLeave={(e) => {
                     e.currentTarget.style.borderColor = "#EAD8B6";
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-[#FFF8EE]/0 to-[#F6B21A]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  <div className="p-6 flex flex-col flex-1 relative z-10">
                    {/* Cities */}
                    <div className="flex items-center gap-3 mb-6">
                      <p className="text-lg font-bold text-[#1B1B1B]">{r.from}</p>
                      <ArrowRight className="h-4 w-4 text-gray-400 shrink-0 group-hover:text-[#F6B21A] transition-colors" />
                      <p className="text-lg font-bold text-[#1B1B1B]">{r.to}</p>
                    </div>

                    {/* Footer Stats */}
                    <div className="mt-auto flex items-center justify-between">
                      <div>
                        <p className="text-[11px] font-semibold text-gray-500">From <span className="text-sm font-bold text-[#1B1B1B]">{r.price}</span></p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-gray-400">{r.trips}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile CTA */}
      <div className="container mt-6 sm:hidden flex justify-center">
        <Link href="/search"
          className="inline-flex items-center gap-1.5 text-sm font-bold"
          style={{ color: "#08254B" }}>
          View All Routes <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   Stories Slider — Auto advancing centered review
───────────────────────────────────────────────────────── */

function StoriesCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-4xl mx-auto rounded-[2rem] p-10 md:p-16 flex flex-col items-center text-center overflow-hidden bg-white" 
      style={{ border: "1px solid #EAD8B6" }}>
      {/* Background glow effects */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-30 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(246,178,26,0.15), transparent 70%)" }} />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-30 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(234,216,182,0.5), transparent 70%)" }} />

      <Quote className="h-10 w-10 mb-8 opacity-80" style={{ color: "#F6B21A" }} />
      
      <div className="relative w-full min-h-[160px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="absolute inset-0 flex flex-col items-center justify-center"
          >
            <p className="text-xl md:text-3xl font-medium leading-relaxed max-w-3xl" style={{ color: "#1B1B1B" }}>
              &ldquo;{TESTIMONIALS[activeIndex]!.quote}&rdquo;
            </p>
            <div className="mt-8 flex flex-col items-center gap-1.5">
              <p className="font-bold text-lg" style={{ color: "#08254B" }}>{TESTIMONIALS[activeIndex]!.name}</p>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
                {TESTIMONIALS[activeIndex]!.role} &nbsp;—&nbsp; <span style={{ color: "#F6B21A" }}>{TESTIMONIALS[activeIndex]!.savings}</span>
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Pagination dots */}
      <div className="mt-12 flex items-center justify-center gap-2 relative z-10">
        {TESTIMONIALS.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === activeIndex ? "w-6" : "w-1.5"}`}
            style={{ backgroundColor: i === activeIndex ? "#F6B21A" : "#E2E8F0" }}
          />
        ))}
      </div>
    </div>
  );
}


export function LandingPage() {
  const [from, setFrom]           = useState("");
  const [to,   setTo]             = useState("");
  const [date, setDate]           = useState("");
  const [passengers, setPassengers] = useState(1);

  function swap() { setFrom(to); setTo(from); }

  const searchHref = `/search?${new URLSearchParams({
    ...(from                 ? { origin: from }               : {}),
    ...(to                   ? { destination: to }             : {}),
    ...(date                 ? { date }                        : {}),
    ...(passengers > 1       ? { passengers: String(passengers) } : {}),
  }).toString()}`;

  return (
    <div className="flex min-h-screen flex-col" style={{ backgroundColor: "#FFF8EE" }}>
      <SiteHeader dashboardHref={null} />

      {/* ═══════════════════════ HERO ═══════════════════════ */}
      <section className="relative min-h-screen flex flex-col overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/hero-bg.png" alt="Indian bus terminal golden hour" fill priority
            className="object-cover object-center" sizes="100vw" />
          <div className="absolute inset-0"
            style={{ background: "linear-gradient(to right, rgba(6,26,53,0.88) 0%, rgba(6,26,53,0.65) 55%, rgba(6,26,53,0.30) 100%)" }} />
          <div className="absolute inset-0"
            style={{ background: "linear-gradient(to top, rgba(6,26,53,0.85) 0%, transparent 50%)" }} />
        </div>

        <div className="relative z-10 flex flex-1 flex-col">
          <div className="pt-20 md:pt-24" />
          <div className="container flex-1 flex flex-col justify-center py-10">
            <div className="max-w-2xl">
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white/80 backdrop-blur-sm mb-6">
                <Bus className="h-3.5 w-3.5 text-[#F6B21A]" />
                50+ Operators · 200+ Routes across India
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="text-5xl font-black leading-[1.05] tracking-tight text-white md:text-6xl xl:text-7xl">
                Your Journey.<br /><span style={{ color: "#F6B21A" }}>Your Rewards.</span>
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-5 max-w-md text-base leading-relaxed text-white/70 md:text-lg">
                Book trusted buses. Earn rewards.<br />Unlock loyalty benefits. Travel smarter.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.3 }}
                className="mt-8 flex flex-wrap items-center gap-3">
                <Link href={searchHref}
                  className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold shadow-lg transition-all hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
                  style={{ backgroundColor: "#F6B21A", color: "#08254B" }}>
                  <Search className="h-4 w-4" /> Search Buses
                </Link>
                <Link href="/#offers"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20">
                  Explore Rewards <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.45 }}
                className="mt-10 flex gap-8">
                {[{ v: "10,000+", l: "Happy Riders" }, { v: "4.8 / 5", l: "Avg Rating" }, { v: "50+", l: "Operators" }].map((s) => (
                  <div key={s.l}>
                    <p className="text-2xl font-black text-white">{s.v}</p>
                    <p className="text-xs font-medium text-white/50">{s.l}</p>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Floating Search Card */}
          <div className="container pb-0">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border backdrop-blur-md shadow-2xl overflow-hidden"
              style={{ backgroundColor: "rgba(255,255,255,0.97)", borderColor: "#EAD8B6" }}>
              <div className="p-3">
                <div className="flex flex-col gap-2 md:flex-row md:items-stretch">
                  <label className="flex flex-1 cursor-pointer items-center gap-3 rounded-xl px-4 py-3.5 transition-colors hover:bg-[#FFF8EE]">
                    <MapPin className="h-5 w-5 shrink-0" style={{ color: "#08254B" }} />
                    <span className="flex flex-col text-left">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#08254B]/50">From</span>
                      <input value={from} onChange={(e) => setFrom(e.target.value)} placeholder="City / Bus Stand"
                        className="w-full bg-transparent text-sm font-semibold text-[#1B1B1B] outline-none placeholder:text-gray-400" />
                    </span>
                  </label>
                  <div className="relative hidden self-stretch md:flex items-center">
                    <div className="w-px bg-[#EAD8B6] self-stretch" />
                    <button type="button" onClick={swap} aria-label="Swap origin and destination"
                      className="absolute left-1/2 -translate-x-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-[#EAD8B6] bg-white text-[#08254B] shadow-sm transition-transform hover:scale-110 hover:border-[#F6B21A] hover:text-[#E68A00] active:scale-95">
                      <ArrowLeftRight className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="flex justify-center md:hidden">
                    <button type="button" onClick={swap} aria-label="Swap origin and destination"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#EAD8B6] bg-white text-[#08254B] shadow-sm">
                      <ArrowLeftRight className="h-4 w-4" />
                    </button>
                  </div>
                  <label className="flex flex-1 cursor-pointer items-center gap-3 rounded-xl px-4 py-3.5 transition-colors hover:bg-[#FFF8EE]">
                    <MapPin className="h-5 w-5 shrink-0" style={{ color: "#E68A00" }} />
                    <span className="flex flex-col text-left">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#08254B]/50">To</span>
                      <input value={to} onChange={(e) => setTo(e.target.value)} placeholder="City / Bus Stand"
                        className="w-full bg-transparent text-sm font-semibold text-[#1B1B1B] outline-none placeholder:text-gray-400" />
                    </span>
                  </label>
                  <div className="hidden self-stretch w-px bg-[#EAD8B6] md:block" />
                  <label className="flex cursor-pointer items-center gap-3 rounded-xl px-4 py-3.5 transition-colors hover:bg-[#FFF8EE] md:max-w-[180px]">
                    <Calendar className="h-5 w-5 shrink-0 text-gray-400" />
                    <span className="flex flex-col text-left">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#08254B]/50">Journey Date</span>
                      <input type="date" value={date} min={new Date().toISOString().slice(0, 10)}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-transparent text-sm font-semibold text-[#1B1B1B] outline-none" />
                    </span>
                  </label>
                  <div className="hidden self-stretch w-px bg-[#EAD8B6] md:block" />
                  <label className="flex cursor-pointer items-center gap-3 rounded-xl px-4 py-3.5 transition-colors hover:bg-[#FFF8EE] md:max-w-[160px]">
                    <Users className="h-5 w-5 shrink-0 text-gray-400" />
                    <span className="flex flex-col text-left">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#08254B]/50">Passengers</span>
                      <select value={passengers} onChange={(e) => setPassengers(Number(e.target.value))}
                        className="w-full bg-transparent text-sm font-semibold text-[#1B1B1B] outline-none">
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                          <option key={n} value={n}>{n} Passenger{n > 1 ? "s" : ""}</option>
                        ))}
                      </select>
                    </span>
                  </label>
                  <Link href={searchHref}
                    className="flex shrink-0 items-center justify-center gap-2 rounded-xl px-8 py-4 text-base font-bold shadow-md transition-all hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
                    style={{ backgroundColor: "#F6B21A", color: "#08254B" }}>
                    <Search className="h-5 w-5" /> Search Buses
                  </Link>
                </div>
              </div>
              <div className="px-5 py-3 flex flex-wrap items-center gap-2"
                style={{ backgroundColor: "#FDF4E6", borderTop: "1px solid #EAD8B6" }}>
                <span className="text-xs font-semibold text-[#08254B]/50">Popular Searches:</span>
                {POPULAR_SEARCHES.map((r) => (
                  <button key={`${r.from}-${r.to}`}
                    onClick={() => { setFrom(r.from); setTo(r.to); }}
                    className="rounded-full border px-3 py-1 text-xs font-semibold transition-all hover:border-[#F6B21A] hover:text-[#08254B]"
                    style={{ borderColor: "#EAD8B6", color: "#08254B", backgroundColor: "white" }}>
                    {r.from} to {r.to}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Wave transition */}
        <div className="relative z-10 -mb-1" style={{ height: 60 }}>
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full" preserveAspectRatio="none">
            <path d="M0,40 C360,0 1080,60 1440,20 L1440,60 L0,60 Z" fill="#FFF8EE" />
          </svg>
        </div>
      </section>

      {/* ═══════════════════════ FEATURE STRIP ═══════════════════════ */}
      <section style={{ backgroundColor: "#FFF8EE" }} className="pb-16 pt-4">
        <div className="container">
          <div className="rounded-2xl border shadow-sm overflow-hidden divide-y md:divide-y-0 md:divide-x md:flex"
            style={{ backgroundColor: "#FFFFFF", borderColor: "#EAD8B6" }}>
            {FEATURE_STRIP.map((f, i) => (
              <FadeIn key={f.title} delay={i * 0.07}
                className="flex flex-1 items-center gap-4 px-6 py-5 hover:bg-[#FFF8EE] transition-colors cursor-default">
                <div className="shrink-0 flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{ backgroundColor: f.bg }}>
                  <f.icon className="h-5 w-5" style={{ color: f.color }} />
                </div>
                <div>
                  <p className="text-sm font-bold leading-tight" style={{ color: "#1B1B1B" }}>{f.title}</p>
                  <p className="text-xs mt-0.5" style={{ color: "#666" }}>{f.sub}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════ WHY CHOOSE URROUTE ═══════════════════════ */}
      <section style={{ backgroundColor: "#FDF4E6" }} className="py-20">
        <div className="container">
          <FadeUp className="text-center mb-12">
            <h2 className="text-3xl font-black tracking-tight" style={{ color: "#1B1B1B" }}>
              Why Choose UrRoute?
            </h2>
          </FadeUp>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CARDS.map((card, i) => (
              <FadeUp key={card.title} delay={i * 0.1}>
                <motion.div whileHover={{ y: -4, boxShadow: "0 12px 24px rgba(8,37,75,0.06)" }}
                  className="group flex flex-col rounded-2xl border bg-white overflow-hidden transition-all h-full"
                  style={{ borderColor: "#EAD8B6" }}>
                  <div className="relative overflow-hidden flex items-center justify-center p-6" style={{ height: 160 }}>
                    {/* Simplified placeholders for illustration based on the mockup */}
                    <Image src={card.img} alt={card.title} width={120} height={120}
                      className="object-contain transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-col flex-1 px-6 pb-6">
                    <h3 className="text-base font-bold" style={{ color: "#1B1B1B" }}>{card.title}</h3>
                    <p className="mt-1.5 flex-1 text-xs leading-relaxed" style={{ color: "#666" }}>{card.desc}</p>
                    <Link href={card.link}
                      className="mt-4 inline-flex items-center gap-1 text-xs font-bold transition-all hover:gap-2"
                      style={{ color: "#08254B" }}>
                      {card.cta} <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </motion.div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          POPULAR ROUTES
      ═══════════════════════════════════════════════════════════ */}
      <section id="routes" className="pb-20 scroll-mt-20 relative overflow-hidden"
        style={{ backgroundColor: "#FDF4E6" }}>

        <RouteCarousel />
      </section>

      {/* ═══════════════════════════════════════════════════════════
          JOURNEY LADDER — Premium Progression
      ═══════════════════════════════════════════════════════════ */}
      <section id="loyalty" className="py-24 scroll-mt-20 relative overflow-hidden bg-white border-t border-b"
        style={{ borderColor: "#EAD8B6" }}>
        
        {/* Subtle background texture */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{ backgroundImage: "radial-gradient(#08254b 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

        <div className="container relative z-10">
          <div className="flex flex-col items-center text-center mb-20 max-w-3xl mx-auto">
            <FadeUp>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF8EE] border mb-6" style={{ borderColor: "#EAD8B6" }}>
                 <Trophy className="h-4 w-4 text-[#E68A00]" />
                 <span className="text-[11px] font-bold uppercase tracking-wider text-[#E68A00]">Loyalty Program</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-black text-[#08254B] leading-tight tracking-tight">
                Journey Ladder
              </h2>
              <p className="mt-6 leading-relaxed text-lg text-gray-500">
                Every trip moves you up. Earn exclusive operator rewards that never expire — they freeze when you pause and resume when you return.
              </p>
            </FadeUp>
          </div>

          {/* Horizontal progress track */}
          <FadeUp delay={0.1}>
            <div className="relative mb-16 hidden lg:flex items-center w-full max-w-5xl mx-auto px-8">
              {JOURNEY_LEVELS.map((lvl, i) => (
                <div key={lvl.n} className="flex items-center flex-1 last:flex-none">
                  {/* Node */}
                  <div className="relative shrink-0 z-10 group">
                    {/* Outer glow ring on hover */}
                    <div className={`absolute inset-0 rounded-full bg-gradient-to-tr ${lvl.grad} blur-md opacity-20 scale-150 transition-all duration-500 group-hover:opacity-60`} />
                    
                    <div className={`relative flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm border-[4px] text-lg font-black transition-transform duration-300 group-hover:scale-110`}
                      style={{ borderColor: lvl.ring, color: "#1B1B1B" }}>
                      {lvl.n}
                    </div>
                  </div>
                  {/* Connector */}
                  {i < JOURNEY_LEVELS.length - 1 && (
                    <div className="flex-1 relative -mx-1 z-0">
                      <div className="h-[3px] w-full rounded-full"
                           style={{ background: `linear-gradient(to right, ${JOURNEY_LEVELS[i]!.ring}, ${JOURNEY_LEVELS[i+1]!.ring})`, opacity: 0.3 }} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </FadeUp>

          {/* Level cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
            {JOURNEY_LEVELS.map((lvl, i) => (
              <FadeUp key={lvl.name} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group relative rounded-3xl p-7 flex flex-col gap-5 transition-all duration-300 h-full bg-white hover:shadow-[0_20px_40px_-5px_rgba(0,0,0,0.08)]"
                  style={{ border: "1px solid #EAD8B6" }}>
                  
                  {/* Top colored accent line */}
                  <div className={`absolute top-0 left-0 w-full h-1.5 rounded-t-3xl bg-gradient-to-r ${lvl.grad} opacity-80`} />

                  {/* Badge + level name row */}
                  <div className="flex items-center gap-4 mt-2">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl text-white font-black shadow-sm bg-gradient-to-tr ${lvl.grad}`}>
                      {lvl.n}
                    </div>
                    <div>
                      <p className="text-lg font-bold text-[#08254B]">{lvl.name}</p>
                      <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: lvl.ring }}>
                        {lvl.range}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-gray-500">{lvl.desc}</p>

                  <div className="w-full h-px bg-gray-100 my-1" />

                  {/* Perks */}
                  <div className="space-y-3 flex-1 mt-1">
                    {lvl.perks.map((perk) => (
                      <div key={perk} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" style={{ color: lvl.ring }} />
                        <span className="text-xs font-medium text-gray-600 leading-snug">{perk}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </FadeUp>
            ))}
          </div>

          {/* CTA row */}
          <FadeUp delay={0.3} className="mt-16 flex justify-center">
            <Link href="/register"
              className="inline-flex items-center gap-2 rounded-full px-10 py-4 text-base font-bold transition-all hover:scale-[1.03] shadow-lg hover:shadow-xl"
              style={{ backgroundColor: "#08254B", color: "white" }}>
              Start Earning Rewards <ArrowRight className="h-5 w-5" />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          TRAVEL STORIES — Sleek Slided Deck
      ═══════════════════════════════════════════════════════════ */}
      <section className="py-24 relative overflow-hidden" style={{ backgroundColor: "#FDF4E6" }}>
        <div className="container relative z-10 flex flex-col items-center">
          <FadeUp className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] mb-5"
              style={{ color: "#F6B21A" }}>
              Traveler Signal
            </div>
            <h2 className="text-4xl font-black tracking-tight md:text-5xl max-w-2xl mx-auto leading-tight" style={{ color: "#1B1B1B" }}>
              Real stories from riders with serious savings.
            </h2>
          </FadeUp>

          <FadeUp delay={0.1} className="w-full">
            <StoriesCarousel />
          </FadeUp>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          EXCLUSIVE REWARDS — Solid Yellow Banner
      ═══════════════════════════════════════════════════════════ */}
      <section id="offers" className="pb-24 pt-12 overflow-hidden relative" style={{ backgroundColor: "#FDF4E6" }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="flex flex-col lg:flex-row rounded-[2.5rem] overflow-hidden shadow-2xl relative"
            style={{ backgroundColor: "#F6B21A", border: "1px solid rgba(0,0,0,0.05)" }}
          >
            {/* Subtle glow / pattern in the background of the yellow area */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] opacity-10 pointer-events-none mix-blend-overlay"
              style={{ background: "radial-gradient(circle, #ffffff 0%, transparent 70%)" }} />

            {/* Left — content */}
            <div className="lg:w-[55%] relative flex flex-col justify-center px-10 py-16 lg:pl-20 lg:pr-12 lg:py-24" style={{ zIndex: 10 }}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/20 w-max mb-6 shadow-sm">
                 <Sparkles className="h-4 w-4 text-[#08254B]" />
                 <span className="text-[11px] font-bold uppercase tracking-wider text-[#08254B]">UrRoute Rewards</span>
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-black text-[#08254B] leading-[1.05] tracking-tight">
                Travel More.<br />Earn More.
              </h2>
              <p className="mt-6 text-[#08254B]/80 font-medium text-lg max-w-sm leading-relaxed">
                Unlock exclusive perks, priority boarding, and major discounts with every journey you take across India.
              </p>
              
              <div className="mt-10">
                <Link href="/#loyalty"
                  className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-bold transition-all hover:scale-[1.03] hover:shadow-[0_10px_20px_-10px_rgba(8,37,75,0.4)]"
                  style={{ backgroundColor: "#08254B", color: "white" }}>
                  Explore Offers <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right — bus photograph blending in */}
            <div className="lg:w-[45%] relative min-h-[350px] lg:min-h-full">
              {/* Fade masks so the photo seamlessly blends into the yellow background */}
              <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#F6B21A] to-transparent z-10 hidden lg:block" />
              <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#F6B21A] to-transparent z-10 lg:hidden" />
              
              <Image src="/urroute-bus.png" alt="UrRoute premium bus" fill priority
                className="object-cover object-center" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          DUAL CTA — Premium Membership Cards
      ═══════════════════════════════════════════════════════════ */}
      <section className="py-20" style={{ backgroundColor: "#FFF8EE" }}>
        <div className="container">
          <FadeUp className="text-center mb-12">
            <h2 className="text-3xl font-black" style={{ color: "#08254B" }}>Ready to Get Started?</h2>
            <p className="mt-2 text-base" style={{ color: "#666" }}>Join as a traveler or grow your fleet as an operator.</p>
          </FadeUp>

          <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
            {/* Traveler card — premium navy membership */}
            <FadeUp>
              <motion.div whileHover={{ y: -8, boxShadow: "0 32px 64px rgba(8,37,75,0.25)" }}
                className="relative overflow-hidden rounded-3xl p-8 lg:p-10 flex flex-col transition-all"
                style={{ background: "linear-gradient(145deg, #09275A 0%, #061A35 100%)" }}>
                {/* Pattern */}
                <div className="absolute inset-0 pointer-events-none opacity-[0.05]"
                  style={{ backgroundImage: "radial-gradient(#F6B21A 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
                {/* Glow */}
                <div className="absolute top-0 right-0 w-48 h-48 opacity-10 pointer-events-none"
                  style={{ background: "radial-gradient(circle at top right, #F6B21A, transparent 70%)" }} />

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-start justify-between mb-8">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl"
                      style={{ background: "linear-gradient(135deg, #F6B21A, #E68A00)", boxShadow: "0 8px 24px rgba(246,178,26,0.3)" }}>
                      <Award className="h-8 w-8 text-[#08254B]" />
                    </div>
                    <span className="rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider"
                      style={{ backgroundColor: "rgba(246,178,26,0.12)", color: "#F6B21A", border: "1px solid rgba(246,178,26,0.2)" }}>
                      Free Forever
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-white mb-2">Ready to Travel Smarter?</h3>
                  <p className="text-sm leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.55)" }}>
                    Join thousands of travelers earning exclusive operator rewards on every route across India.
                  </p>

                  <div className="space-y-3 mb-8">
                    {["Earn rewards on every trip", "Loyalty tiers that never expire", "Instant seat confirmation", "Exclusive member discounts"].map((f) => (
                      <div key={f} className="flex items-center gap-3">
                        <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: "#F6B21A" }} />
                        <span className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.7)" }}>{f}</span>
                      </div>
                    ))}
                  </div>

                  <Link href="/register"
                    className="mt-auto inline-flex items-center justify-center gap-2 rounded-2xl py-4 text-base font-bold transition-all hover:scale-[1.02] hover:shadow-lg"
                    style={{ backgroundColor: "#F6B21A", color: "#08254B" }}>
                    Sign Up Free <ArrowRight className="h-5 w-5" />
                  </Link>
                </div>
              </motion.div>
            </FadeUp>

            {/* Operator card — clean white premium */}
            <FadeUp delay={0.1}>
              <motion.div whileHover={{ y: -8, boxShadow: "0 32px 64px rgba(8,37,75,0.12)" }}
                className="relative overflow-hidden rounded-3xl p-8 lg:p-10 flex flex-col bg-white transition-all"
                style={{ border: "2px solid #EAD8B6" }}>
                {/* Accent corner */}
                <div className="absolute top-0 right-0 w-32 h-32 pointer-events-none opacity-[0.06]"
                  style={{ background: "radial-gradient(circle at top right, #E68A00, transparent 70%)" }} />

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-start justify-between mb-8">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl"
                      style={{ background: "linear-gradient(135deg, #E68A00, #c47000)", boxShadow: "0 8px 24px rgba(230,138,0,0.25)" }}>
                      <TrendingUp className="h-8 w-8 text-white" />
                    </div>
                    <span className="rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider"
                      style={{ backgroundColor: "rgba(230,138,0,0.08)", color: "#E68A00", border: "1px solid rgba(230,138,0,0.2)" }}>
                      Operator Portal
                    </span>
                  </div>

                  <h3 className="text-2xl font-black mb-2" style={{ color: "#08254B" }}>Running a Fleet?</h3>
                  <p className="text-sm leading-relaxed mb-8" style={{ color: "#666" }}>
                    Set custom loyalty rewards per tier, manage your bookings, and grow passenger retention — all from one powerful dashboard.
                  </p>

                  <div className="space-y-3 mb-8">
                    {["Custom loyalty rewards per tier", "Real-time booking dashboard", "Passenger retention analytics", "Verified operator badge"].map((f) => (
                      <div key={f} className="flex items-center gap-3">
                        <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: "#E68A00" }} />
                        <span className="text-sm font-medium" style={{ color: "#555" }}>{f}</span>
                      </div>
                    ))}
                  </div>

                  <Link href="/register/operator"
                    className="mt-auto inline-flex items-center justify-center gap-2 rounded-2xl py-4 text-base font-bold text-white transition-all hover:scale-[1.02] hover:shadow-md"
                    style={{ backgroundColor: "#E68A00" }}>
                    Register as Operator <ArrowRight className="h-5 w-5" />
                  </Link>
                </div>
              </motion.div>
            </FadeUp>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
