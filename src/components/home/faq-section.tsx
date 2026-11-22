"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  HelpCircle,
  Sparkles,
  MessageCircle,
  PhoneCall,
  Search,
  CheckCircle2,
} from "lucide-react";

interface FaqItem {
  id: string;
  category: "general" | "loyalty" | "booking" | "cancellation" | "operators";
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

const FAQS: FaqItem[] = [
  {
    id: "gen-1",
    category: "general",
    question: "How is UrRoute different from other bus booking platforms like redBus or AbhiBus?",
    answer:
      "Unlike traditional aggregators that charge heavy middleman commissions and let loyalty points expire after 90 days, UrRoute connects you directly with bus operators. Every trip you complete earns permanent progress toward lifetime discounts (5% to 20%) that never expire. We also offer group travel multipliers and guaranteed sleeper berth locking.",
  },
  {
    id: "gen-2",
    category: "general",
    question: "Do I need to create an UrRoute account to book bus tickets?",
    answer:
      "You can search routes and select seats as a guest, but creating a free UrRoute account takes only 10 seconds and instantly grants you Tier 1 (Welcome Pass) with 5% direct operator discounts and permanent trip progress tracking.",
  },
  {
    id: "gen-3",
    category: "general",
    question: "Can I track my bus in real time on the day of travel?",
    answer:
      "Yes! As soon as your coach departs the origin garage, live GPS tracking is activated. You will receive an SMS and WhatsApp alert with live vehicle coordinates, estimated arrival time at your boarding point, and the driver's contact number.",
  },
  {
    id: "loy-1",
    category: "loyalty",
    question: "What does 'Frozen Status Never Expires' mean?",
    answer:
      "On standard travel portals, points reset to zero at the end of the quarter or year. On UrRoute, your completed trips are monotonic — they never decrease. If you ride Jubile Travels today and don't travel again for six months, your accumulated trips and unlocked discounts with Jubile remain 100% frozen and waiting for you.",
  },
  {
    id: "loy-2",
    category: "loyalty",
    question: "How do Direct Operator Discounts work?",
    answer:
      "Bus operators set their own discount tiers on UrRoute (L1: 5%, L2: 10%, L3: 15%, L4: Up to 20%). Because operators avoid high third-party commissions, they pass the savings straight to repeat travelers. Discounts are applied automatically at checkout without typing any coupon codes.",
  },
  {
    id: "loy-3",
    category: "loyalty",
    question: "What is the Group Travel Multiplier bonus?",
    answer:
      "Traveling with family or college friends? Whenever you book multiple seats in a single PNR, UrRoute automatically multiplies your savings by adding an extra ₹40 to ₹180 discount per co-passenger, based on your current loyalty tier.",
  },
  {
    id: "loy-4",
    category: "loyalty",
    question: "What privileges unlock when reaching Tier 4 (Champion VIP)?",
    answer:
      "At 13 completed trips, you unlock permanent Champion VIP status. Perks include maximum route discounts across India, complimentary sleeper berth upgrades when available, VIP priority boarding at terminals, and complimentary snack & water amenity kits.",
  },
  {
    id: "book-1",
    category: "booking",
    question: "Can I lock single lower sleeper berths or window seats in advance?",
    answer:
      "Yes. Active travelers (Tier 2 and above) gain preferential berth access, allowing them to reserve prime single lower sleeper berths and panoramic front window seats before general public booking opens.",
  },
  {
    id: "book-2",
    category: "booking",
    question: "Are tickets sent immediately via WhatsApp and SMS?",
    answer:
      "Yes! As soon as your payment is confirmed, an m-ticket with a scannable QR code, boarding point landmark map, and operator support contact is sent instantly to your WhatsApp and email.",
  },
  {
    id: "book-3",
    category: "booking",
    question: "Can I change my boarding or dropping point after booking?",
    answer:
      "Yes, you can modify your pickup or drop location up to 2 hours before the scheduled departure time directly from your 'Manage Booking' dashboard or by contacting our 24/7 WhatsApp concierge.",
  },
  {
    id: "canc-1",
    category: "cancellation",
    question: "What is UrRoute's cancellation and refund policy?",
    answer:
      "Cancellation rules are clearly displayed on every bus card prior to payment. High-tier loyalty members enjoy 50% reduced cancellation fees, and Elite & VIP members can reschedule their journey once with zero penalty up to 6 hours before departure.",
  },
  {
    id: "canc-2",
    category: "cancellation",
    question: "How quickly are refunds credited to my account?",
    answer:
      "Refunds for UPI, debit/credit cards, and net banking are initiated instantly. UPI refunds typically reflect within 15 minutes, while card refunds may take 2–4 banking days depending on your bank.",
  },
  {
    id: "op-1",
    category: "operators",
    question: "How can private bus operators partner with UrRoute?",
    answer:
      "Fleet operators can click 'Become an Operator' in the top header. Our operator dashboard allows you to configure custom loyalty tiers, manage seat allocations, review traveler analytics, and build direct customer loyalty without aggregator friction.",
  },
];

export function FaqSection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [openFaqId, setOpenFaqId] = useState<string | null>("loy-1"); // default first loyalty open
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCategory = activeCategory === "all" || faq.category === activeCategory;
    const matchesSearch =
      searchQuery.trim() === "" ||
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="relative z-10 w-full py-20 px-4 sm:px-8 max-w-5xl mx-auto">
      {/* ── 1. SECTION HEADER ── */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#F6B21A]/40 bg-white/90 backdrop-blur-md px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#E68A00] mb-4 shadow-2xs">
          <HelpCircle className="h-3.5 w-3.5 text-[#F6B21A]" />
          UrRoute Travel Knowledge Hub
        </div>

        <h2 className="font-editorial text-4xl sm:text-5xl text-[#1D1A1C] font-normal tracking-tight leading-[1.1]">
          Online Bus Booking <br className="hidden sm:inline" />
          <span className="font-bold bg-gradient-to-r from-[#1D1A1C] via-[#E68A00] to-[#F6B21A] bg-clip-text text-transparent">
            Frequently Asked Questions
          </span>
        </h2>

        <p className="text-xs sm:text-sm text-[#5C5156] mt-3 font-medium leading-relaxed max-w-xl mx-auto">
          Everything you need to know about UrRoute's direct operator discounts, never-expiring loyalty tiers, seat reservations, and cancellation policies.
        </p>
      </div>

      {/* ── 2. SEARCH & CATEGORY PILLS FILTER (AbhiBus Style) ── */}
      <div className="mb-8 flex flex-col gap-4">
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
                    : "bg-white/80 hover:bg-white text-[#5C5156] hover:text-[#1D1A1C] border-gray-200"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── 3. ACCORDION LIST ── */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-white/90 shadow-xl overflow-hidden divide-y divide-gray-100">
        {filteredFaqs.length === 0 ? (
          <div className="p-10 text-center text-xs text-[#5C5156]">
            No questions found matching your search. Try another query or category.
          </div>
        ) : (
          filteredFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id} className="transition-colors hover:bg-amber-50/20">
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full py-4.5 px-6 sm:px-8 text-left flex items-center justify-between gap-4 cursor-pointer group"
                  aria-expanded={isOpen}
                >
                  <span
                    className={`text-sm sm:text-[15px] font-bold transition-colors ${
                      isOpen
                        ? "text-[#E68A00]"
                        : "text-[#1D1A1C] group-hover:text-[#E68A00]"
                    }`}
                  >
                    {faq.question}
                  </span>
                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "bg-[#1D1A1C] text-[#F6B21A] border-[#1D1A1C] rotate-180"
                        : "bg-gray-50 text-gray-500 border-gray-200 group-hover:border-gray-300"
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                {/* Answer Accordion Content */}
                {isOpen && (
                  <div className="px-6 sm:px-8 pb-5 pt-1 text-xs sm:text-sm text-[#5C5156] leading-relaxed animate-in fade-in slide-in-from-top-1 duration-200">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* ── 4. BOTTOM SUPPORT ASSIST CARD ── */}
      <div className="mt-8 rounded-2xl bg-[#FFF8EE] border border-[#F6B21A]/30 p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F6B21A] text-[#1D1A1C] font-bold shadow-xs">
            <MessageCircle className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-[#1D1A1C]">
              Have a specific question about your journey?
            </h4>
            <p className="text-xs text-[#5C5156] mt-0.5">
              Our 24/7 WhatsApp concierge and live agent team are ready to assist with seats, bookings & operator queries.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            href="/contact"
            className="px-5 py-2.5 rounded-full bg-[#1D1A1C] text-white text-xs font-bold hover:bg-[#2C272A] transition-colors shadow-xs"
          >
            Chat with Concierge
          </Link>
        </div>
      </div>
    </section>
  );
}
