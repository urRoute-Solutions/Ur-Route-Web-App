"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Sparkles,
  MessageCircle,
  Search,
  ArrowRight,
  X,
} from "lucide-react";

interface FaqItem {
  id: string;
  category: "general" | "loyalty" | "booking" | "cancellation" | "operators";
  tag: string;
  tagTone: "neutral" | "blue" | "gold" | "emerald" | "rose" | "indigo";
  question: string;
  answer: string;
}

const FAQ_CATEGORIES = [
  { id: "all", label: "All Questions" },
  { id: "general", label: "General" },
  { id: "loyalty", label: "Loyalty & Rewards" },
  { id: "booking", label: "Booking & Seats" },
  { id: "cancellation", label: "Cancellation & Refund" },
  { id: "operators", label: "Bus Operators" },
];

const TAG_STYLES: Record<FaqItem["tagTone"], string> = {
  neutral: "bg-stone-100 text-stone-600 border-stone-200/80",
  blue: "bg-sky-50 text-sky-700 border-sky-200/80",
  gold: "bg-amber-50 text-amber-800 border-amber-300/80",
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
  rose: "bg-rose-50 text-rose-700 border-rose-200/80",
  indigo: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
};

const FAQS: FaqItem[] = [
  {
    id: "gen-1",
    category: "general",
    tag: "PLATFORM",
    tagTone: "neutral",
    question: "How is UrRoute different from other bus booking platforms like redBus or AbhiBus?",
    answer:
      "Unlike traditional aggregators that charge heavy middleman commissions and let loyalty points expire after 90 days, UrRoute connects you directly with bus operators. Every trip you complete earns permanent progress toward lifetime discounts (5% to 20%) that never expire. We also offer group travel multipliers and guaranteed sleeper berth locking.",
  },
  {
    id: "gen-2",
    category: "general",
    tag: "BOOKING",
    tagTone: "neutral",
    question: "Do I need to create an UrRoute account to book bus tickets?",
    answer:
      "You can search routes and select seats as a guest, but creating a free UrRoute account takes only 10 seconds and instantly grants you Tier 1 (Welcome Pass) with 5% direct operator discounts and permanent trip progress tracking.",
  },
  {
    id: "gen-3",
    category: "general",
    tag: "TRACKING",
    tagTone: "blue",
    question: "Can I track my bus in real time on the day of travel?",
    answer:
      "Yes! As soon as your coach departs the origin garage, live GPS tracking is activated. You will receive an SMS and WhatsApp alert with live vehicle coordinates, estimated arrival time at your boarding point, and the driver's contact number.",
  },
  {
    id: "loy-1",
    category: "loyalty",
    tag: "★ CORE GUARANTEE",
    tagTone: "gold",
    question: "What does 'Frozen Status Never Expires' mean?",
    answer:
      "On standard travel portals, points reset to zero at the end of the quarter or year. On UrRoute, your completed trips are monotonic — they never decrease. If you ride Jubile Travels today and don't travel again for six months, your accumulated trips and unlocked discounts with Jubile remain 100% frozen and waiting for you.",
  },
  {
    id: "loy-2",
    category: "loyalty",
    tag: "PRICING",
    tagTone: "emerald",
    question: "How do Direct Operator Discounts work?",
    answer:
      "Bus operators set their own discount tiers on UrRoute (L1: 5%, L2: 10%, L3: 15%, L4: Up to 20%). Because operators avoid high third-party commissions, they pass the savings straight to repeat travelers. Discounts are applied automatically at checkout without typing any coupon codes.",
  },
  {
    id: "loy-3",
    category: "loyalty",
    tag: "GROUP PERK",
    tagTone: "gold",
    question: "What is the Group Travel Multiplier bonus?",
    answer:
      "Traveling with family or college friends? Whenever you book multiple seats in a single PNR, UrRoute automatically multiplies your savings by adding an extra ₹40 to ₹180 discount per co-passenger, based on your current loyalty tier.",
  },
  {
    id: "loy-4",
    category: "loyalty",
    tag: "VIP TIER",
    tagTone: "gold",
    question: "What privileges unlock when reaching Tier 4 (Champion VIP)?",
    answer:
      "At 13 completed trips, you unlock permanent Champion VIP status. Perks include maximum route discounts across India, complimentary sleeper berth upgrades when available, VIP priority boarding at terminals, and complimentary snack & water amenity kits.",
  },
  {
    id: "book-1",
    category: "booking",
    tag: "SEAT LOCK",
    tagTone: "blue",
    question: "Can I lock single lower sleeper berths or window seats in advance?",
    answer:
      "Yes. Active travelers (Tier 2 and above) gain preferential berth access, allowing them to reserve prime single lower sleeper berths and panoramic front window seats before general public booking opens.",
  },
  {
    id: "book-2",
    category: "booking",
    tag: "TICKETS",
    tagTone: "neutral",
    question: "Are tickets sent immediately via WhatsApp and SMS?",
    answer:
      "Yes! As soon as your payment is confirmed, an m-ticket with a scannable QR code, boarding point landmark map, and operator support contact is sent instantly to your WhatsApp and email.",
  },
  {
    id: "book-3",
    category: "booking",
    tag: "MODIFICATION",
    tagTone: "neutral",
    question: "Can I change my boarding or dropping point after booking?",
    answer:
      "Yes, you can modify your pickup or drop location up to 2 hours before the scheduled departure time directly from your 'Manage Booking' dashboard or by contacting our 24/7 WhatsApp concierge.",
  },
  {
    id: "canc-1",
    category: "cancellation",
    tag: "REFUNDS",
    tagTone: "rose",
    question: "What is UrRoute's cancellation and refund policy?",
    answer:
      "Cancellation rules are clearly displayed on every bus card prior to payment. High-tier loyalty members enjoy 50% reduced cancellation fees, and Elite & VIP members can reschedule their journey once with zero penalty up to 6 hours before departure.",
  },
  {
    id: "canc-2",
    category: "cancellation",
    tag: "REFUNDS",
    tagTone: "rose",
    question: "How quickly are refunds credited to my account?",
    answer:
      "Refunds for UPI, debit/credit cards, and net banking are initiated instantly. UPI refunds typically reflect within 15 minutes, while card refunds may take 2–4 banking days depending on your bank.",
  },
  {
    id: "op-1",
    category: "operators",
    tag: "PARTNERSHIP",
    tagTone: "indigo",
    question: "How can private bus operators partner with UrRoute?",
    answer:
      "Fleet operators can click 'For Bus Operators' in the footer or register an operator account. Our operator dashboard allows you to configure custom loyalty tiers, manage seat allocations, review traveler analytics, and build direct customer loyalty without aggregator friction.",
  },
];

export function FaqSection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [openFaqId, setOpenFaqId] = useState<string | null>("loy-1");
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCategory = activeCategory === "all" || faq.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      q === "" ||
      faq.question.toLowerCase().includes(q) ||
      faq.answer.toLowerCase().includes(q) ||
      faq.tag.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="relative z-10 w-full py-20 px-4 sm:px-8 max-w-4xl mx-auto">
      {/* ── 1. EDITORIAL SECTION HEADER ── */}
      <div className="text-center max-w-2xl mx-auto mb-9">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#F39419]/30 bg-[#FFF6EA]/90 backdrop-blur-md px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#B86800] mb-4 shadow-2xs">
          <Sparkles className="h-3 w-3 text-[#F39419]" />
          <span>Concierge Assistance &amp; FAQ</span>
        </div>

        <h2 className="font-editorial text-3xl sm:text-5xl text-[#1D1A1C] font-normal tracking-tight leading-[1.12]">
          Everything You Need to Know About{" "}
          <span className="italic font-normal text-[#1D1A1C]">UrRoute</span>
        </h2>

        <p className="text-xs sm:text-sm text-[#5C5156] mt-3.5 font-medium leading-relaxed max-w-xl mx-auto">
          Explore guaranteed lifetime loyalty tiers, real-time sleeper berth locks, operator-direct pricing, and non-expiring status benefits.
        </p>
      </div>

      {/* ── 2. SEARCH BAR & CATEGORY PILLS ── */}
      <div className="mb-8 flex flex-col gap-5">
        {/* Elevated Search Input */}
        <div className="max-w-xl w-full mx-auto relative">
          <Search className="h-4 w-4 text-[#8A7F83] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions (e.g., frozen status, refund, berth lock, loyalty)..."
            aria-label="Search frequently asked questions"
            className="w-full rounded-full bg-white/95 backdrop-blur-md border border-[#1D1A1C]/10 pl-11 pr-24 py-3 text-xs sm:text-sm text-[#1D1A1C] placeholder:text-[#8A7F83] shadow-[0_4px_20px_-6px_rgba(29,26,28,0.08)] outline-none focus:border-[#F39419] focus:ring-2 focus:ring-[#F39419]/20 transition-all"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="flex h-6 w-6 items-center justify-center rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-stone-100 border border-stone-200/80 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-stone-500">
                ⌘K QUICK
              </span>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {FAQ_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.id);
                  setSearchQuery("");
                }}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 border ${
                  isActive
                    ? "bg-[#1D1A1C] text-white border-[#1D1A1C] shadow-md"
                    : "bg-white/90 hover:bg-white text-[#5C5156] hover:text-[#1D1A1C] border-[#1D1A1C]/10 shadow-2xs"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── 3. FLOATING FAQ ACCORDION CARDS ── */}
      <div className="flex flex-col gap-3">
        {filteredFaqs.length === 0 ? (
          <div className="rounded-2xl bg-white/90 border border-[#1D1A1C]/10 p-10 text-center text-xs sm:text-sm text-[#5C5156] shadow-sm">
            No questions found matching your search. Try another query or category.
          </div>
        ) : (
          filteredFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            const isCoreHighlight = faq.tagTone === "gold" && isOpen;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl bg-white/95 backdrop-blur-md transition-all duration-300 border ${
                  isOpen
                    ? isCoreHighlight
                      ? "border-[#F39419]/60 shadow-[0_10px_28px_-8px_rgba(243,148,25,0.22)] ring-1 ring-[#F39419]/20"
                      : "border-[#1D1A1C]/20 shadow-[0_8px_24px_-8px_rgba(29,26,28,0.12)]"
                    : "border-[#1D1A1C]/8 shadow-[0_2px_10px_-4px_rgba(29,26,28,0.06)] hover:border-[#1D1A1C]/20 hover:shadow-md"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full py-4 sm:py-4.5 px-4 sm:px-6 text-left flex items-start sm:items-center justify-between gap-3 sm:gap-4 cursor-pointer group"
                  aria-expanded={isOpen}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3.5 min-w-0 flex-1">
                    <span
                      className={`inline-flex items-center w-max shrink-0 rounded-md border px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider ${TAG_STYLES[faq.tagTone]}`}
                    >
                      {faq.tag}
                    </span>
                    <span
                      className={`text-sm sm:text-[15px] font-bold leading-snug transition-colors ${
                        isOpen
                          ? "text-[#1D1A1C]"
                          : "text-[#1D1A1C] group-hover:text-[#B86800]"
                      }`}
                    >
                      {faq.question}
                    </span>
                  </div>

                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 mt-0.5 sm:mt-0 ${
                      isOpen
                        ? "bg-[#1D1A1C] text-[#F6B21A] rotate-180"
                        : "text-[#8A7F83] group-hover:bg-stone-100 group-hover:text-[#1D1A1C]"
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                {/* Answer Accordion Content */}
                {isOpen && (
                  <div className="px-4 sm:px-6 pb-5 pt-0 text-xs sm:text-sm text-[#5C5156] leading-relaxed animate-in fade-in slide-in-from-top-1 duration-200">
                    <div className="pt-3 border-t border-stone-100">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* ── 4. BOTTOM CONCIERGE ASSIST CARD ── */}
      <div className="mt-8 rounded-2xl bg-gradient-to-r from-[#FFF9F1] to-[#FFF3E0] border border-[#F39419]/30 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-[0_6px_24px_-8px_rgba(243,148,25,0.18)]">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F39419] text-white shadow-sm">
            <MessageCircle className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-[#1D1A1C]">
              Have a specific question about your journey?
            </h4>
            <p className="text-xs text-[#5C5156] mt-0.5 leading-relaxed">
              Our 24/7 WhatsApp concierge and live agent team are ready to assist with seats, bookings &amp; operator queries.
            </p>
          </div>
        </div>

        <Link
          href="/contact"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#1D1A1C] text-white text-xs font-bold hover:bg-[#F39419] hover:text-[#1D1A1C] transition-all shadow-sm shrink-0"
        >
          <span>Chat with Concierge</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}
