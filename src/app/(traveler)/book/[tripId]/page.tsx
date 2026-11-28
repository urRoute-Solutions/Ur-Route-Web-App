"use client";

import { useState, useEffect, useMemo } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Bus, ArrowRight, Users, CheckCircle, Lock, ChevronRight, ArrowLeft, Gift, Trophy, Crown, Sparkles, CheckCircle2, ShieldCheck, Ticket, User, Star, MapPin, Clock, CircleDot } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatedRouteMapBg } from "@/components/ui/animated-route-map-bg";

// ── Types ────────────────────────────────────────────────────────────────────
interface SeatInfo { id: string; label: string; deck: string; isBooked: boolean; isLadies: boolean; priceMinor: number }
interface OfferInfo {
  id: string; level: string; title: string; description: string | null;
  discountType: string; percentage: number | null; flatAmountMinor: number | null;
  maxCapMinor: number | null; groupBonusPerHead: number; groupBonusMaxHeads: number;
  unlockTripNumber: number;
}
interface TripInfo {
  id: string; departureAt: string; arrivalAt: string; basePriceMinor: number;
  busName: string; seatType: string; layout: string; amenities: string[];
  route: { origin: string; destination: string; distanceKm: number | null; boardingPoints: unknown[]; droppingPoints: unknown[] };
  operator: { id: string; name: string; rating: number };
  seats: SeatInfo[];
}
interface RewardProgress { currentLevel: string; completedTrips: number }
interface Passenger { name: string; age: string; gender: string; seatLabel: string; phone: string }

// ── Level config matching UrRoute Luxury Editorial Palette ─────────────────────
const LEVEL_META: Record<string, { tag: string; label: string; color: string; bg: string; border: string; ring: string; isVip?: boolean }> = {
  LEVEL_1: { tag: "L1", label: "Level 1 · Welcome",   color: "text-[#1D1A1C]", bg: "bg-stone-100", border: "border-stone-200", ring: "ring-[#1D1A1C]" },
  LEVEL_2: { tag: "L2", label: "Level 2 · Explorer",  color: "text-[#B86800]", bg: "bg-[#FFF8EE]", border: "border-[#F39419]/30", ring: "ring-[#F39419]" },
  LEVEL_3: { tag: "L3", label: "Level 3 · Loyalty",   color: "text-[#E68A00]", bg: "bg-[#FFF3E0]", border: "border-[#E68A00]/30", ring: "ring-[#E68A00]" },
  LEVEL_4: { tag: "L4", label: "Level 4 · Champion VIP", color: "text-[#F6B21A]", bg: "bg-[#1D1A1C]", border: "border-[#F39419]", ring: "ring-[#F39419]", isVip: true },
};
const LEVEL_ORDER = ["LEVEL_1","LEVEL_2","LEVEL_3","LEVEL_4"];

function discountText(o: OfferInfo) {
  if (o.discountType === "PERCENTAGE" && o.percentage) return `${o.percentage}% off`;
  if (o.discountType === "FLAT" && o.flatAmountMinor) return `₹${(o.flatAmountMinor/100).toFixed(0)} off`;
  return "Special offer";
}

// ── Step indicator ────────────────────────────────────────────────────────────
function StepBar({ step }: { step: number }) {
  const steps = ["Your Deal", "Choose Seats", "Passenger Details"];
  return (
    <div className="flex items-center gap-0 mb-8 max-w-xl mx-auto">
      {steps.map((s, i) => {
        const isDone = i < step;
        const isCurrent = i === step;
        return (
          <div key={s} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1.5 relative">
              <div className={cn(
                "w-9 h-9 rounded-full flex items-center justify-center text-xs font-extrabold transition-all duration-300 shadow-sm",
                isDone ? "bg-[#1D1A1C] text-[#F6B21A]" :
                isCurrent ? "bg-[#F39419] text-[#1D1A1C] ring-4 ring-[#F39419]/25 scale-110 shadow-md" :
                "bg-white/90 text-[#8A7F83] border border-[#EAD8B6]"
              )}>
                {isDone ? <CheckCircle2 className="h-5 w-5 text-[#F6B21A]" /> : i + 1}
              </div>
              <span className={cn(
                "text-xs font-extrabold whitespace-nowrap tracking-tight",
                isCurrent ? "text-[#1D1A1C]" : isDone ? "text-[#1D1A1C]/80" : "text-[#8A7F83]"
              )}>
                {s}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={cn(
                "h-[2px] flex-1 mx-3 -mt-5 rounded-full transition-all duration-300",
                i < step ? "bg-[#1D1A1C]" : "bg-[#EAD8B6]"
              )} />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ── Step 1: Your Deal ─────────────────────────────────────────────────────────
function StepDeal({
  trip, offers, progress, onNext,
}: {
  trip: TripInfo;
  offers: OfferInfo[];
  progress: RewardProgress | null;
  onNext: () => void;
}) {
  const dep = new Date(trip.departureAt);
  const arr = new Date(trip.arrivalAt);
  const durMins = Math.round((arr.getTime() - dep.getTime()) / 60000);
  const depStr = dep.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false });
  const arrStr = arr.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false });
  const isNextDay =
    arr.getFullYear() !== dep.getFullYear() ||
    arr.getMonth() !== dep.getMonth() ||
    arr.getDate() !== dep.getDate();

  const userLevel = progress?.currentLevel ?? "LEVEL_1";
  const completedTrips = progress?.completedTrips ?? 0;
  const activeOffer = offers.find((o) => o.level === userLevel) ?? offers[0];
  const levelMeta = LEVEL_META[userLevel] ?? LEVEL_META["LEVEL_1"]!;

  return (
    <div className="space-y-6">
      {/* Trip summary banner */}
      <div className="flex items-center gap-4 bg-white/95 backdrop-blur-md rounded-3xl p-4 sm:p-5 shadow-xs border border-[#1D1A1C]/8">
        <div className="w-12 h-12 rounded-2xl bg-[#1D1A1C] flex items-center justify-center shrink-0 shadow-sm">
          <Bus className="h-5.5 w-5.5 text-[#F6B21A]" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="font-extrabold text-sm sm:text-base text-[#1D1A1C] uppercase tracking-wide">
              {trip.route.origin} → {trip.route.destination}
            </p>
            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#FFF8EE] text-[#B86800] border border-[#F39419]/30">
              {trip.operator.name}
            </span>
          </div>
          <p className="text-xs font-medium text-[#5C5156] mt-0.5 truncate">
            {depStr} – {arrStr}
            {isNextDay && <span className="text-[#E68A00] font-bold ml-1">+1 Day</span>} · {Math.floor(durMins/60)}h {durMins%60}m · {trip.busName}
          </p>
        </div>
        <div className="text-right shrink-0">
          <p className="font-extrabold text-xl sm:text-2xl text-[#1D1A1C]">₹{(trip.basePriceMinor/100).toFixed(0)}</p>
          <p className="text-[9px] font-bold text-[#8A7F83] uppercase tracking-wider">Per seat · Inclusive of taxes</p>
        </div>
      </div>

      {/* Royal Deal Hero Card (Stitch Redesigned Espresso-Charcoal & Editorial) */}
      {activeOffer && (
        <div
          className="relative overflow-hidden rounded-3xl p-6 sm:p-8 text-white shadow-[0_20px_50px_-15px_rgba(29,26,28,0.38)] border border-[#F39419]/30"
          style={{
            background: "linear-gradient(135deg, #161415 0%, #241E20 55%, #332520 100%)",
          }}
        >
          {/* Top golden hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#F39419]/75 to-transparent"
          />
          <AnimatedRouteMapBg className="opacity-35" />
          <div className="absolute -top-12 -right-12 w-56 h-56 rounded-full bg-[#F39419]/15 blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm">
                <Gift className="h-3.5 w-3.5 text-[#F6B21A]" />
                <span className="text-[#FFF8EE] text-[10px] font-extrabold uppercase tracking-widest">Your Personal Deal</span>
              </div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[#F39419] text-[#1D1A1C]">
                {levelMeta.label.replace(" · ", " • ")}
              </span>
            </div>

            <p className="font-editorial text-5xl sm:text-6xl text-[#F6B21A] leading-none mb-2 tracking-tight font-normal">
              {activeOffer.discountType === "PERCENTAGE"
                ? `${activeOffer.percentage}% OFF`
                : `₹${((activeOffer.flatAmountMinor ?? 0)/100).toFixed(0)} OFF`}
            </p>

            <p className="text-white font-extrabold text-lg sm:text-xl mt-1">{activeOffer.title}</p>
            <p className="text-[#F7D9C6]/85 text-xs sm:text-sm mt-1 font-medium leading-relaxed">
              Applies directly to your seat · Travel companions receive {activeOffer.groupBonusPerHead}% off each
            </p>

            {activeOffer.description && (
              <p className="text-[#F7D9C6]/65 text-xs mt-1.5 italic">{activeOffer.description}</p>
            )}

            <div className="flex items-center gap-2 mt-5 flex-wrap">
              {activeOffer.maxCapMinor && (
                <span className="bg-[#F39419]/20 text-[#F6B21A] border border-[#F39419]/35 text-[11px] font-bold px-3 py-1 rounded-lg">
                  Max saving ₹{(activeOffer.maxCapMinor/100).toFixed(0)}
                </span>
              )}
              {activeOffer.groupBonusPerHead > 0 && (
                <span className="bg-white/10 text-white border border-white/15 text-[11px] font-bold px-3 py-1 rounded-lg">
                  Colleagues: {activeOffer.groupBonusPerHead}% off each (up to {activeOffer.groupBonusMaxHeads})
                </span>
              )}
              <span className="inline-flex items-center gap-1 bg-white/10 text-white/90 border border-white/15 text-[11px] font-bold px-3 py-1 rounded-lg">
                <Lock className="h-3 w-3 text-[#F6B21A]" /> Single Berth Lock Included
              </span>
              <span className="inline-flex items-center gap-1 bg-white/10 text-white/90 border border-white/15 text-[11px] font-bold px-3 py-1 rounded-lg">
                <ShieldCheck className="h-3 w-3 text-[#F6B21A]" /> Zero Expiration Guarantee
              </span>
            </div>

            {/* Bottom inline action bar */}
            <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-[11px] text-[#F7D9C6]/75 leading-relaxed">
                <p className="font-bold text-white/90 flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#F6B21A]" /> No promo code required
                </p>
                <p className="mt-0.5">Discount is automatically calculated at seat allocation step.</p>
              </div>

              <button
                type="button"
                onClick={onNext}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#F39419] hover:bg-[#F6B21A] text-[#1D1A1C] px-6 py-3 text-xs sm:text-sm font-extrabold shadow-lg transition-all hover:scale-[1.02] shrink-0"
              >
                <span>Proceed to Choose Seats</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Your level + progress */}
      <div className="rounded-3xl bg-white/95 backdrop-blur-md border border-[#1D1A1C]/8 overflow-hidden shadow-xs">
        <div className="px-5 py-4 bg-[#FFF9F2] border-b border-stone-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="h-4 w-4 text-[#F39419]" />
            <p className="text-sm font-extrabold text-[#1D1A1C]">Your Loyalty Journey</p>
          </div>
          <span className="text-xs font-bold text-[#8A7F83]">{completedTrips} trip{completedTrips !== 1 ? "s" : ""} completed</span>
        </div>

        <div className="divide-y divide-stone-100">
          {offers.map((offer) => {
            const meta = LEVEL_META[offer.level] ?? LEVEL_META["LEVEL_1"]!;
            const isActive = offer.level === userLevel;
            const isUnlocked = LEVEL_ORDER.indexOf(offer.level) <= LEVEL_ORDER.indexOf(userLevel);
            const isNext = LEVEL_ORDER.indexOf(offer.level) === LEVEL_ORDER.indexOf(userLevel) + 1;
            const tripsNeeded = offer.unlockTripNumber - completedTrips;

            return (
              <div key={offer.level} className={cn(
                "flex items-start gap-4 px-5 py-4 transition-colors",
                meta.isVip && isActive ? "bg-[#1D1A1C] text-white" : isActive ? "bg-[#FFF8EE]/80" : "bg-transparent"
              )}>
                <div className={cn(
                  "shrink-0 w-11 h-11 rounded-2xl flex items-center justify-center text-xs font-extrabold shadow-2xs mt-0.5 border",
                  meta.isVip ? "bg-[#F39419] text-[#1D1A1C] border-[#F39419]" : `${meta.bg} ${meta.border}`,
                  !isUnlocked && "opacity-50"
                )}>
                  {meta.isVip ? <Crown className="h-5.5 w-5.5 text-[#1D1A1C]" /> : <span className={meta.color}>{meta.tag}</span>}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={cn(
                      "text-xs font-extrabold uppercase tracking-wider",
                      meta.isVip && isActive ? "text-[#F6B21A]" : meta.color
                    )}>
                      {meta.label}
                    </span>
                    {isActive && (
                      <span className="text-[9px] font-extrabold bg-[#1D1A1C] text-[#F6B21A] px-2.5 py-0.5 rounded-full">
                        YOU ARE HERE
                      </span>
                    )}
                    {isNext && tripsNeeded > 0 && (
                      <span className="text-[9px] font-extrabold bg-[#FFF3E0] text-[#B86800] border border-[#F39419]/30 px-2.5 py-0.5 rounded-full">
                        {tripsNeeded} trip{tripsNeeded !== 1 ? "s" : ""} away!
                      </span>
                    )}
                  </div>

                  <p className={cn(
                    "text-sm font-extrabold mt-0.5",
                    meta.isVip && isActive ? "text-white" : "text-[#1D1A1C]"
                  )}>
                    {discountText(offer)}
                  </p>

                  {offer.description && (
                    <p className={cn("text-xs mt-0.5 leading-relaxed", meta.isVip && isActive ? "text-[#F7D9C6]/75" : "text-[#5C5156]")}>
                      {offer.description}
                    </p>
                  )}

                  {offer.groupBonusPerHead > 0 && isUnlocked && (
                    <p className={cn(
                      "flex items-center gap-1.5 text-xs font-bold mt-1.5",
                      meta.isVip && isActive ? "text-[#F6B21A]" : "text-[#B86800]"
                    )}>
                      <Users className="h-3.5 w-3.5 shrink-0" /> +{offer.groupBonusPerHead}% per extra traveller
                    </p>
                  )}
                </div>

                <div className="shrink-0 mt-1">
                  {isUnlocked
                    ? <CheckCircle2 className="h-5 w-5 text-[#F39419]" />
                    : <Lock className="h-5 w-5 text-stone-300" />
                  }
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Button
        onClick={onNext}
        size="lg"
        className="w-full font-extrabold text-sm sm:text-base gap-2 rounded-full py-6 transition-all hover:scale-[1.01] shadow-lg bg-[#1D1A1C] hover:bg-[#F39419] text-white hover:text-[#1D1A1C]"
      >
        Select Seats <ChevronRight className="h-5 w-5" />
      </Button>

      {/* 3-Column Trust Footer Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#EAD8B6]/60 text-center">
        <div className="px-2 py-2">
          <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-xl bg-white/80 border border-[#EAD8B6] text-[#B86800]">
            <Sparkles className="h-4 w-4" />
          </div>
          <p className="text-xs font-extrabold text-[#1D1A1C]">Instant WhatsApp Confirmation</p>
          <p className="text-[11px] text-[#5C5156] mt-1 leading-relaxed">
            E-tickets, live driver contact, and GPS boarding telemetry sent straight to your phone.
          </p>
        </div>
        <div className="px-2 py-2">
          <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-xl bg-white/80 border border-[#EAD8B6] text-[#B86800]">
            <Trophy className="h-4 w-4" />
          </div>
          <p className="text-xs font-extrabold text-[#1D1A1C]">Monotonic Tier Points</p>
          <p className="text-[11px] text-[#5C5156] mt-1 leading-relaxed">
            Loyalty status that never demotes. Your rank is secured for all future travel.
          </p>
        </div>
        <div className="px-2 py-2">
          <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-xl bg-white/80 border border-[#EAD8B6] text-[#B86800]">
            <ShieldCheck className="h-4 w-4" />
          </div>
          <p className="text-xs font-extrabold text-[#1D1A1C]">Zero Hidden Cancellation</p>
          <p className="text-[11px] text-[#5C5156] mt-1 leading-relaxed">
            Flexible refund guarantee up to 6 hours before departure, credited instantaneously.
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Step 2: Seat Map ──────────────────────────────────────────────────────────
function seatNum(label: string): number {
  const m = label.match(/\d+/);
  return m ? parseInt(m[0], 10) : 0;
}

function chunkRows<T>(arr: T[], size = 3): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < arr.length; i += size) rows.push(arr.slice(i, i + size));
  return rows;
}

function StepSeats({
  trip, selectedSeats, offers, progress, onToggle, onNext, onBack,
}: {
  trip: TripInfo;
  selectedSeats: string[];
  offers: OfferInfo[];
  progress: RewardProgress | null;
  onToggle: (label: string) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const isSleeper = trip.seatType === "SLEEPER";
  const bySeatNum = (a: SeatInfo, b: SeatInfo) => seatNum(a.label) - seatNum(b.label);
  const lower = trip.seats.filter((s) => s.deck === "LOWER").sort(bySeatNum);
  const upper = trip.seats.filter((s) => s.deck === "UPPER").sort(bySeatNum);
  const seaterSeats = [...trip.seats].sort(bySeatNum);
  const available = trip.seats.filter((s) => !s.isBooked).length;

  // A single "berth" — tall pod for sleeper decks, a shorter chair-like
  // block for seaters. The physical shape is the whole point of this
  // redesign: travelers should recognize it as an actual bus interior,
  // not a generic grid of buttons.
  function SeatPod({ seat, seater = false }: { seat: SeatInfo; seater?: boolean }) {
    const sel = selectedSeats.includes(seat.label);
    const priceRupees = Math.round(seat.priceMinor / 100);
    return (
      <button
        disabled={seat.isBooked}
        onClick={() => !seat.isBooked && onToggle(seat.label)}
        title={`${seat.label} · ₹${priceRupees}${seat.isLadies ? " · Ladies reserved" : ""}`}
        className={cn(
          "group relative flex shrink-0 flex-col items-center justify-between overflow-hidden transition-all duration-200",
          seater ? "w-14 h-12 rounded-lg" : "w-11 h-[4.5rem] rounded-t-2xl rounded-b-md",
          "border-2 shadow-sm",
          seat.isBooked
            ? "cursor-not-allowed border-gray-200 bg-gray-100"
            : sel
            ? "border-[#F6B21A] bg-[#FFF8EE] shadow-md -translate-y-0.5 ring-2 ring-[#F6B21A]/40"
            : seat.isLadies
            ? "border-pink-300 bg-pink-50 hover:-translate-y-0.5 hover:shadow-md"
            : "border-[#EAD8B6] bg-white hover:border-[#1D1A1C] hover:-translate-y-0.5 hover:shadow-md"
        )}
      >
        {/* "Pillow" cap — only on sleeper berths, purely decorative */}
        {!seater && (
          <div className={cn(
            "h-3 w-full shrink-0 border-b",
            seat.isBooked ? "bg-gray-200 border-gray-300" :
            sel ? "bg-[#F6B21A] border-[#E68A00]" :
            seat.isLadies ? "bg-pink-200 border-pink-300" :
            "bg-[#FFF8EE] border-[#EAD8B6]"
          )} />
        )}

        {/* Booked seats get a diagonal "sold" texture instead of a price */}
        {seat.isBooked && (
          <div className="absolute inset-0 opacity-40" style={{
            backgroundImage: "repeating-linear-gradient(135deg, #d1d5db 0 2px, transparent 2px 7px)",
          }} />
        )}

        <span className={cn(
          "relative z-10 text-[11px] font-black leading-none",
          seat.isBooked ? "text-gray-300" : sel ? "text-[#1D1A1C]" : seat.isLadies ? "text-pink-700" : "text-[#1D1A1C]"
        )}>
          {seat.label}
        </span>

        {!seat.isBooked ? (
          <span className={cn(
            "relative z-10 text-[9px] font-extrabold leading-none pb-1.5",
            sel ? "text-[#E68A00]" : "text-gray-400"
          )}>
            ₹{priceRupees}
          </span>
        ) : (
          <span className="relative z-10 text-[8px] font-bold leading-none pb-1.5 text-gray-300">SOLD</span>
        )}

        {seat.isLadies && !seat.isBooked && (
          <span className="absolute top-0.5 right-0.5 z-10 text-[7px] leading-none">♀</span>
        )}
        {sel && (
          <span className="absolute top-0.5 right-0.5 z-10 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#1D1A1C]">
            <CheckCircle className="h-2.5 w-2.5 text-[#F6B21A]" />
          </span>
        )}
      </button>
    );
  }

  // Renders one deck as a bus interior: a driver-end header, then rows built
  // from the route's own layout (e.g. "2+1") — two berths, an aisle gap,
  // then the remainder — with an Emergency Exit break partway down.
  function DeckInterior({ label, seats }: { label: string; seats: SeatInfo[] }) {
    const leftCount = parseInt(trip.layout.split("+")[0] ?? "2", 10) || 2;
    const rowSize = leftCount + (parseInt(trip.layout.split("+")[1] ?? "1", 10) || 1);
    const rows = chunkRows(seats, rowSize);
    const exitAfterRow = Math.floor(rows.length / 2) - 1;

    return (
      <div className="rounded-3xl bg-white/95 border border-[#1D1A1C]/10 overflow-hidden shadow-xs">
        {/* Driver end */}
        <div className="flex items-center justify-between px-5 py-3 bg-[#1D1A1C]">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#F6B21A]">{label}</p>
          <span className="flex items-center gap-1.5 text-[10px] font-bold text-white/65 uppercase tracking-wide">
            <Bus className="h-3.5 w-3.5 text-[#F39419]" /> Driver end
          </span>
        </div>

        <div className="p-5 space-y-2.5" style={{ backgroundColor: "#FFFDF8" }}>
          {rows.map((row, i) => (
            <div key={i}>
              <div className="flex items-end justify-center gap-3">
                <div className="flex items-end gap-2">
                  {row.slice(0, leftCount).map((s) => <SeatPod key={s.id} seat={s} />)}
                </div>
                {/* Aisle */}
                <div className="w-6 shrink-0" />
                <div className="flex items-end gap-2">
                  {row.slice(leftCount).map((s) => <SeatPod key={s.id} seat={s} />)}
                </div>
              </div>
              {i === exitAfterRow && rows.length > 3 && (
                <div className="flex items-center gap-2 my-2.5 px-1">
                  <div className="flex-1 border-t border-dashed border-[#EAD8B6]" />
                  <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Emergency Exit</span>
                  <div className="flex-1 border-t border-dashed border-[#EAD8B6]" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  const userLevel = progress?.currentLevel ?? "LEVEL_1";
  const activeOffer = offers.find((o) => o.level === userLevel) ?? offers[0];
  const selectedSeatObjs = selectedSeats
    .map((label) => trip.seats.find((s) => s.label === label))
    .filter(Boolean) as SeatInfo[];
  const baseTotalMinor = selectedSeatObjs.reduce((sum, s) => sum + s.priceMinor, 0);
  const primarySeatPrice = selectedSeatObjs[0]?.priceMinor ?? trip.basePriceMinor;
  const guestCount = Math.max(0, selectedSeats.length - 1);

  let estDiscountMinor = 0;
  if (selectedSeats.length > 0 && activeOffer) {
    let pDisc = 0;
    if (activeOffer.discountType === "PERCENTAGE" && activeOffer.percentage) {
      pDisc = Math.round(primarySeatPrice * (activeOffer.percentage / 100));
    } else if (activeOffer.discountType === "FLAT" && activeOffer.flatAmountMinor) {
      pDisc = activeOffer.flatAmountMinor;
    }
    const cRate = activeOffer.groupBonusPerHead > 0 ? activeOffer.groupBonusPerHead : 2;
    const heads = activeOffer.groupBonusMaxHeads ? Math.min(guestCount, activeOffer.groupBonusMaxHeads) : guestCount;
    const cDisc = guestCount > 0 ? Math.round(primarySeatPrice * (cRate / 100) * heads) : 0;
    const raw = pDisc + cDisc;
    estDiscountMinor = activeOffer.maxCapMinor !== null ? Math.min(raw, activeOffer.maxCapMinor) : raw;
  }
  const estNetMinor = Math.max(0, baseTotalMinor - estDiscountMinor);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* ── LEFT COLUMN: LEGEND + SIDE-BY-SIDE DECKS ── */}
      <div className="lg:col-span-8 space-y-5">
        {/* Legend */}
        <div className="flex items-center gap-4 text-xs font-bold text-[#5C5156] flex-wrap bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-[#1D1A1C]/8 shadow-xs">
          <span className="flex items-center gap-2"><span className="w-4 h-5 rounded-t-md rounded-b-sm border-2 border-[#EAD8B6] bg-white" />Available ({available})</span>
          <span className="flex items-center gap-2"><span className="w-4 h-5 rounded-t-md rounded-b-sm border-2 border-[#F6B21A] bg-[#FFF8EE]" />Selected ({selectedSeats.length})</span>
          <span className="flex items-center gap-2"><span className="w-4 h-5 rounded-t-md rounded-b-sm bg-gray-100 border-2 border-gray-200" />Booked</span>
          <span className="flex items-center gap-2"><span className="w-4 h-5 rounded-t-md rounded-b-sm border-2 border-pink-300 bg-pink-50" />Ladies Reserved</span>
        </div>

        {/* Deck layout: Side-by-side Lower & Upper on md+ */}
        {isSleeper ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <DeckInterior label="Lower Deck" seats={lower} />
            <DeckInterior label="Upper Deck" seats={upper} />
          </div>
        ) : (
          <div className="rounded-3xl bg-white/95 border border-[#1D1A1C]/10 overflow-hidden shadow-xs">
            <div className="flex items-center justify-between px-5 py-3 bg-[#1D1A1C]">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#F6B21A]">Seater Layout</p>
              <span className="flex items-center gap-1.5 text-[10px] font-bold text-white/65 uppercase tracking-wide">
                <Bus className="h-3.5 w-3.5 text-[#F39419]" /> Driver end
              </span>
            </div>
            <div className="p-5 space-y-2.5" style={{ backgroundColor: "#FFFDF8" }}>
              {chunkRows(seaterSeats, 4).map((row, i) => (
                <div key={i} className="flex items-center justify-center gap-3">
                  <div className="flex items-center gap-2">
                    {row.slice(0, 2).map((s) => <SeatPod key={s.id} seat={s} seater />)}
                  </div>
                  <div className="w-6 shrink-0" />
                  <div className="flex items-center gap-2">
                    {row.slice(2).map((s) => <SeatPod key={s.id} seat={s} seater />)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── RIGHT STICKY COLUMN: TRIP + SELECTED SEATS + CONTINUE ── */}
      <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
        <div className="rounded-3xl bg-white/95 backdrop-blur-md border border-[#1D1A1C]/10 shadow-sm overflow-hidden">
          <div className="px-5 py-4 bg-[#1D1A1C] text-white flex items-center justify-between">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#F6B21A]">
                {trip.operator.name}
              </p>
              <p className="text-sm font-extrabold mt-0.5">
                {trip.route.origin} → {trip.route.destination}
              </p>
            </div>
            <Ticket className="h-5 w-5 text-[#F39419] shrink-0" />
          </div>

          <div className="p-5 space-y-4">
            {selectedSeats.length === 0 ? (
              <div className="rounded-2xl bg-[#FFFDF9] border border-dashed border-[#EAD8B6] p-5 text-center">
                <p className="text-xs font-extrabold text-[#1D1A1C]">No seats selected yet</p>
                <p className="text-[11px] text-[#8A7F83] mt-1">
                  Tap any available berth on the Lower or Upper deck to reserve your seat.
                </p>
              </div>
            ) : (
              <>
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#8A7F83] mb-2">
                    Selected Berths ({selectedSeats.length})
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedSeatObjs.map((s) => (
                      <span
                        key={s.id}
                        className="inline-flex items-center gap-1 rounded-full bg-[#FFF8EE] border border-[#F39419]/40 px-3 py-1 text-xs font-extrabold text-[#1D1A1C]"
                      >
                        {s.label} <span className="text-[#B86800]">₹{Math.round(s.priceMinor / 100)}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-stone-100 space-y-2 text-xs">
                  <div className="flex justify-between text-[#5C5156] font-medium">
                    <span>Base Fare ({selectedSeats.length} seat{selectedSeats.length > 1 ? "s" : ""})</span>
                    <span className="font-bold text-[#1D1A1C]">₹{Math.round(baseTotalMinor / 100)}</span>
                  </div>
                  {estDiscountMinor > 0 && (
                    <div className="flex justify-between text-emerald-700 font-bold">
                      <span>Loyalty Deal ({activeOffer?.title})</span>
                      <span>− ₹{Math.round(estDiscountMinor / 100)}</span>
                    </div>
                  )}
                  <div className="pt-2 border-t border-stone-100 flex justify-between items-baseline">
                    <span className="font-extrabold text-sm text-[#1D1A1C]">Estimated Net</span>
                    <span className="font-extrabold text-2xl text-[#E68A00]">₹{Math.round(estNetMinor / 100)}</span>
                  </div>
                </div>
              </>
            )}

            <div className="flex flex-col gap-2.5 pt-2">
              <Button
                onClick={onNext}
                disabled={selectedSeats.length === 0}
                className="w-full font-extrabold text-sm gap-2 rounded-full py-5.5 shadow-md bg-[#1D1A1C] hover:bg-[#F39419] text-white hover:text-[#1D1A1C]"
              >
                Continue to Details <ChevronRight className="h-4 w-4" />
              </Button>
              <Button
                onClick={onBack}
                variant="outline"
                className="w-full rounded-full py-5 font-bold bg-white border-[#1D1A1C]/15 text-[#1D1A1C] hover:bg-[#FFF8EE]"
              >
                ← Back to Your Deal
              </Button>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

// ── Step 3: Passenger Details + Fare Summary ──────────────────────────────────
function StepPassengers({
  trip, selectedSeats, passengers, offers, progress,
  onChange, onSubmit, onBack, submitting,
}: {
  trip: TripInfo;
  selectedSeats: string[];
  passengers: Passenger[];
  offers: OfferInfo[];
  progress: RewardProgress | null;
  onChange: (idx: number, field: keyof Passenger, value: string) => void;
  onSubmit: () => void;
  onBack: () => void;
  submitting: boolean;
}) {
  const userLevel = progress?.currentLevel ?? "LEVEL_1";
  const activeOffer = offers.find((o) => o.level === userLevel) ?? offers[0];
  const pricePerSeat = trip.basePriceMinor;
  const guestCount = Math.max(0, selectedSeats.length - 1);
  const baseTotalMinor = pricePerSeat * selectedSeats.length;

  let primaryDiscountMinor = 0;
  if (activeOffer) {
    if (activeOffer.discountType === "PERCENTAGE" && activeOffer.percentage) {
      primaryDiscountMinor = Math.round(pricePerSeat * (activeOffer.percentage / 100));
    } else if (activeOffer.discountType === "FLAT" && activeOffer.flatAmountMinor) {
      primaryDiscountMinor = activeOffer.flatAmountMinor;
    }
  }

  const colleagueRate = activeOffer && activeOffer.groupBonusPerHead > 0 ? activeOffer.groupBonusPerHead : 2;
  let colleagueDiscountMinor = 0;
  if (guestCount > 0) {
    const heads = activeOffer?.groupBonusMaxHeads ? Math.min(guestCount, activeOffer.groupBonusMaxHeads) : guestCount;
    colleagueDiscountMinor = Math.round(pricePerSeat * (colleagueRate / 100) * heads);
  }

  const rawDiscountMinor = primaryDiscountMinor + colleagueDiscountMinor;
  const maxCapMinor = activeOffer?.maxCapMinor ?? null;
  const totalDiscountMinor = maxCapMinor !== null ? Math.min(rawDiscountMinor, maxCapMinor) : rawDiscountMinor;
  const capApplied = maxCapMinor !== null && rawDiscountMinor > maxCapMinor;
  const estimatedTotal = Math.max(0, baseTotalMinor - totalDiscountMinor);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Passenger forms */}
      <div className="lg:col-span-7 rounded-3xl bg-white/95 backdrop-blur-md border border-[#1D1A1C]/8 overflow-hidden shadow-xs">
        <div className="px-5 py-4 bg-[#FFF9F2] border-b border-stone-100 flex items-center gap-2">
          <Users className="h-5 w-5 text-[#F39419]" />
          <p className="text-sm font-extrabold text-[#1D1A1C]">Passenger Details</p>
        </div>
        <div className="divide-y divide-stone-100">
          {passengers.map((p, i) => (
            <div key={i} className="p-5 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-[#1D1A1C] text-[#F6B21A] text-xs font-extrabold flex items-center justify-center shrink-0">
                  {i+1}
                </span>
                <p className="text-sm font-extrabold text-[#1D1A1C]">Seat {p.seatLabel}</p>
                {i === 0 && <span className="text-[10px] bg-[#1D1A1C]/10 text-[#1D1A1C] font-extrabold px-2.5 py-0.5 rounded-full">Primary Traveller</span>}
                {i > 0 && <span className="text-[10px] bg-[#FFF3E0] text-[#B86800] font-extrabold px-2.5 py-0.5 rounded-full">Guest</span>}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 space-y-1.5">
                  <Label className="text-xs font-bold text-gray-700">Full name (as on ID)</Label>
                  <Input value={p.name} onChange={(e) => onChange(i, "name", e.target.value)} placeholder="Full name" className="h-10 rounded-xl border-[#EAD8B6]" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-gray-700">Age</Label>
                  <Input value={p.age} onChange={(e) => onChange(i, "age", e.target.value)} placeholder="Age" type="number" min="1" max="120" className="h-10 rounded-xl border-[#EAD8B6]" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-gray-700">Gender</Label>
                  <Select value={p.gender} onValueChange={(v) => onChange(i, "gender", v)}>
                    <SelectTrigger className="h-10 rounded-xl border-[#EAD8B6]"><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="MALE">Male</SelectItem>
                      <SelectItem value="FEMALE">Female</SelectItem>
                      <SelectItem value="OTHER">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="col-span-2 space-y-1.5">
                  <Label className="text-xs font-bold text-gray-700">Mobile number</Label>
                  <Input value={p.phone} onChange={(e) => onChange(i, "phone", e.target.value)} placeholder="10-digit mobile number" type="tel" maxLength={10} className="h-10 rounded-xl border-[#EAD8B6]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Sticky: Fare breakdown & Pay CTA */}
      <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
        <div className="rounded-3xl bg-white/95 backdrop-blur-md border border-[#1D1A1C]/8 overflow-hidden shadow-xs">
        <div className="px-5 py-4 bg-[#FFF9F2] border-b border-stone-100 flex items-center justify-between">
          <p className="text-sm font-extrabold text-[#1D1A1C]">Fare Summary</p>
          <Ticket className="h-4 w-4 text-[#F39419]" />
        </div>
        <div className="px-5 py-4 space-y-3 text-sm">
          <div className="flex justify-between text-[#5C5156] font-medium">
            <span>1 primary seat × ₹{(pricePerSeat/100).toFixed(0)}</span>
            <span className="font-bold text-[#1D1A1C]">₹{(pricePerSeat/100).toFixed(0)}</span>
          </div>
          {guestCount > 0 && (
            <div className="flex justify-between text-[#5C5156] font-medium">
              <span>{guestCount} colleague seat{guestCount>1?"s":""} × ₹{(pricePerSeat/100).toFixed(0)}</span>
              <span className="font-bold text-[#1D1A1C]">₹{(pricePerSeat * guestCount / 100).toFixed(0)}</span>
            </div>
          )}

          {!capApplied ? (
            <>
              {primaryDiscountMinor > 0 && (
                <div className="flex justify-between text-[#E68A00] font-extrabold">
                  <span className="flex items-center gap-1.5"><Gift className="h-4 w-4 shrink-0 text-[#F6B21A]" /> Your deal — {activeOffer?.title} ({discountText(activeOffer!)})</span>
                  <span>− ₹{(primaryDiscountMinor/100).toFixed(0)}</span>
                </div>
              )}
              {colleagueDiscountMinor > 0 && (
                <div className="flex justify-between text-[#E68A00] font-extrabold">
                  <span className="flex items-center gap-1.5"><Users className="h-4 w-4 shrink-0 text-[#F6B21A]" /> {guestCount} colleague{guestCount>1?"s":""} × {colleagueRate}% off</span>
                  <span>− ₹{(colleagueDiscountMinor/100).toFixed(0)}</span>
                </div>
              )}
            </>
          ) : (
            <div className="flex justify-between text-[#E68A00] font-extrabold">
              <span className="flex items-center gap-1.5">
                <Gift className="h-4 w-4 shrink-0 text-[#F6B21A]" />
                {activeOffer?.title}
                <span className="text-[9px] font-black bg-[#FFF8EE] text-[#E68A00] border border-[#EAD8B6] px-2 py-0.5 rounded-full">
                  Max ₹{((maxCapMinor ?? 0)/100).toFixed(0)} cap
                </span>
              </span>
              <span>− ₹{(totalDiscountMinor/100).toFixed(0)}</span>
            </div>
          )}

          <div className="border-t border-stone-100 pt-3 flex justify-between items-center font-extrabold text-lg text-[#1D1A1C]">
            <span>Estimated Total</span>
            <span className="text-2xl text-[#E68A00]">₹{(estimatedTotal/100).toFixed(0)}</span>
          </div>
          <p className="text-[11px] text-[#8A7F83] font-medium">* Your loyalty deal applies to your seat only. Final amount confirmed at payment.</p>
        </div>
      </div>

      <div className="flex gap-3 sm:gap-4">
        <Button onClick={onBack} variant="outline" className="flex-1 rounded-full py-6 font-extrabold bg-white/90 border-[#1D1A1C]/15 text-[#1D1A1C] hover:bg-white">
          ← Back
        </Button>
        <Button
          onClick={onSubmit}
          disabled={submitting}
          className="flex-[2] font-extrabold text-sm sm:text-base gap-2 rounded-full py-6 shadow-lg bg-[#1D1A1C] hover:bg-[#F39419] text-white hover:text-[#1D1A1C]"
        >
          {submitting ? "Creating booking…" : `Confirm & Pay ₹${(estimatedTotal/100).toFixed(0)}`}
          {!submitting && <ArrowRight className="h-5 w-5" />}
        </Button>
      </div>
      </div>
    </div>
  );
}

// ── Celebration overlay ───────────────────────────────────────────────────────
const CONFETTI_COLORS = ["bg-[#F6B21A]", "bg-[#08254B]", "bg-[#E68A00]", "bg-emerald-400", "bg-purple-400"];

function CelebrationOverlay({
  savingsMinor,
  offerTitle,
  onView,
}: {
  savingsMinor: number;
  offerTitle: string;
  onView: () => void;
}) {
  const [displayCount, setDisplayCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(5);
  const target = Math.round(savingsMinor / 100);

  useEffect(() => {
    if (target === 0) return;
    let start: number | null = null;
    const duration = 1200;
    function step(ts: number) {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, [target]);

  useEffect(() => {
    if (timeLeft === 0) { onView(); return; }
    const t = setTimeout(() => setTimeLeft((p) => p - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, onView]);

  const particles = useMemo(() =>
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: `${((i * 3.7 + Math.sin(i * 1.3) * 8 + 50) % 100).toFixed(1)}%`,
      delay: `${((i * 0.07) % 1.6).toFixed(2)}s`,
      duration: `${(2.2 + (i % 5) * 0.3).toFixed(1)}s`,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length]!,
      small: i % 3 === 0,
    })), []);

  return (
    <>
      <style>{`
        @keyframes confetti-fall {
          0%   { transform: translateY(-20px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
        }
        @keyframes celebration-pop {
          0%   { transform: scale(0.55) translateY(24px); opacity: 0; }
          70%  { transform: scale(1.04) translateY(0); opacity: 1; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }
      `}</style>

      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-[#1D1A1C]/85 backdrop-blur-md" />

        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
          {particles.map((p) => (
            <div
              key={p.id}
              className={cn("absolute rounded-full", p.color, p.small ? "w-2 h-2" : "w-3 h-3")}
              style={{
                left: p.left,
                top: "-12px",
                animation: `confetti-fall ${p.duration} ${p.delay} ease-in both`,
              }}
            />
          ))}
        </div>

        <div
          className="relative z-10 w-full max-w-sm rounded-3xl bg-white border border-[#F39419] shadow-2xl overflow-hidden text-center"
          style={{ animation: "celebration-pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both" }}
        >
          <div className="h-2 bg-gradient-to-r from-[#1D1A1C] via-[#F39419] to-[#F6B21A]" />

          <div className="px-8 pt-8 pb-7 space-y-5">
            <div className="mx-auto w-20 h-20 rounded-full bg-[#1D1A1C] border-2 border-[#F39419] flex items-center justify-center shadow-lg">
              <Gift className="h-10 w-10 text-[#F6B21A]" />
            </div>

            <div>
              <p className="text-xs font-extrabold text-[#B86800] uppercase tracking-widest">Congratulations!</p>
              <p className="text-lg font-extrabold text-[#1D1A1C] mt-2">You saved</p>
              <p className="text-6xl font-extrabold text-[#F39419] leading-none mt-1 tabular-nums">
                ₹{displayCount}
              </p>
              <p className="text-sm font-medium text-[#5C5156] mt-2">
                with your <span className="font-extrabold text-[#1D1A1C]">{offerTitle}</span>
              </p>
            </div>

            <div className="space-y-2">
              <div className="h-2 rounded-full bg-[#FFF8EE] border border-[#EAD8B6] overflow-hidden">
                <div
                  className="h-full bg-[#F39419] rounded-full"
                  style={{ width: `${(timeLeft / 5) * 100}%`, transition: "width 1s linear" }}
                />
              </div>
              <p className="text-xs text-[#8A7F83] font-medium">Taking you to your booking in {timeLeft}s</p>
            </div>

            <Button
              onClick={onView}
              className="w-full font-extrabold text-base gap-2 rounded-full py-6 shadow-lg bg-[#1D1A1C] hover:bg-[#F39419] text-white hover:text-[#1D1A1C]"
            >
              View My Booking <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function BookTripPage() {
  const { tripId } = useParams<{ tripId: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [step, setStep] = useState(0);
  const [trip, setTrip] = useState<TripInfo | null>(null);
  const [offers, setOffers] = useState<OfferInfo[]>([]);
  const [progress, setProgress] = useState<RewardProgress | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [passengers, setPassengers] = useState<Passenger[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [celebration, setCelebration] = useState<{ savingsMinor: number; offerTitle: string; bookingId: string } | null>(null);

  useEffect(() => {
    const seatsParam = searchParams.get("seats");
    if (seatsParam) {
      const initial = seatsParam.split(",").map((s) => s.trim()).filter(Boolean);
      if (initial.length > 0) {
        setSelectedSeats(initial);
      }
    }
  }, [searchParams]);

  useEffect(() => {
    Promise.all([
      fetch(`/api/trips/${tripId}`).then((r) => r.json()),
    ]).then(([tripJson]) => {
      const t = tripJson.data?.trip ?? null;
      setTrip(t);
      if (t?.operator?.id) {
        Promise.all([
          fetch(`/api/operators/${t.operator.id}/offer-templates`).then((r) => r.ok ? r.json() : null),
          fetch(`/api/rewards/progress?operatorId=${t.operator.id}`).then((r) => r.ok ? r.json() : null),
        ]).then(([offersJson, progressJson]) => {
          if (offersJson?.data?.templates) setOffers(offersJson.data.templates);
          if (progressJson?.data?.progress) setProgress(progressJson.data.progress);
        }).catch(() => {});
      }
      setLoading(false);
    });
  }, [tripId]);

  useEffect(() => {
    if (step !== 1) return;
    const interval = setInterval(() => {
      fetch(`/api/trips/${tripId}`)
        .then((r) => r.json())
        .then((json) => {
          const fresh = json.data?.trip;
          if (fresh) setTrip((prev) => prev ? { ...prev, seats: fresh.seats, availableSeats: fresh.availableSeats } : prev);
        })
        .catch(() => {});
    }, 15000);
    return () => clearInterval(interval);
  }, [tripId, step]);

  function toggleSeat(label: string) {
    setSelectedSeats((prev) =>
      prev.includes(label) ? prev.filter((s) => s !== label) : [...prev, label],
    );
  }

  useEffect(() => {
    setPassengers((prev) =>
      selectedSeats.map(
        (label) =>
          prev.find((p) => p.seatLabel === label) ?? { name: "", age: "", gender: "", seatLabel: label, phone: "" },
      ),
    );
  }, [selectedSeats]);

  function updatePassenger(idx: number, field: keyof Passenger, value: string) {
    setPassengers((ps) => ps.map((p, i) => i === idx ? { ...p, [field]: value } : p));
  }

  async function handleSubmit() {
    const valid = passengers.every((p) => p.name && p.age && p.gender && /^[6-9]\d{9}$/.test(p.phone));
    if (!valid) { toast.error("Fill in all passenger details including a valid 10-digit mobile number"); return; }
    if (!trip) return;
    const seatIds = selectedSeats
      .map((label) => trip.seats.find((s) => s.label === label)?.id)
      .filter(Boolean) as string[];
    if (seatIds.length !== selectedSeats.length) {
      toast.error("Seat selection error, please try again");
      return;
    }
    const activeOffer = offers.find((o) => o.level === (progress?.currentLevel ?? "LEVEL_1")) ?? offers[0];
    setSubmitting(true);
    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tripId,
        seatIds,
        passengers: passengers.map((p) => ({ name: p.name, age: parseInt(p.age), gender: p.gender, seatLabel: p.seatLabel, phone: p.phone })),
        ...(activeOffer ? { appliedOfferId: activeOffer.id } : {}),
      }),
    });
    const json = await res.json();
    setSubmitting(false);
    if (res.ok) {
      const pricePerSeat = trip.basePriceMinor;
      const guestCount = Math.max(0, selectedSeats.length - 1);
      let primaryDiscountMinor = 0;
      if (activeOffer) {
        if (activeOffer.discountType === "PERCENTAGE" && activeOffer.percentage) {
          primaryDiscountMinor = Math.round(pricePerSeat * (activeOffer.percentage / 100));
        } else if (activeOffer.discountType === "FLAT" && activeOffer.flatAmountMinor) {
          primaryDiscountMinor = activeOffer.flatAmountMinor;
        }
      }
      const colleagueRate = activeOffer && activeOffer.groupBonusPerHead > 0 ? activeOffer.groupBonusPerHead : 2;
      let colleagueDiscountMinor = 0;
      if (guestCount > 0) {
        const heads = activeOffer?.groupBonusMaxHeads ? Math.min(guestCount, activeOffer.groupBonusMaxHeads) : guestCount;
        colleagueDiscountMinor = Math.round(pricePerSeat * (colleagueRate / 100) * heads);
      }
      const rawSaved = primaryDiscountMinor + colleagueDiscountMinor;
      const totalSaved = activeOffer?.maxCapMinor ? Math.min(rawSaved, activeOffer.maxCapMinor) : rawSaved;
      if (totalSaved > 0) {
        setCelebration({ savingsMinor: totalSaved, offerTitle: activeOffer?.title ?? "Loyalty Deal", bookingId: json.data.booking.id });
      } else {
        toast.success("Booking created!");
        router.push(`/bookings/${json.data.booking.id}`);
      }
    } else {
      toast.error(json.error?.message ?? "Booking failed");
    }
  }

  if (celebration) {
    return (
      <CelebrationOverlay
        savingsMinor={celebration.savingsMinor}
        offerTitle={celebration.offerTitle}
        onView={() => router.push(`/bookings/${celebration.bookingId}`)}
      />
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen py-10">
        <div className="mx-auto w-full max-w-2xl px-4 sm:px-6 space-y-4">
          <Skeleton className="h-8 w-48 rounded-xl bg-white/60" />
          <Skeleton className="h-3 w-full rounded-full bg-white/60" />
          <Skeleton className="h-64 w-full rounded-3xl bg-white/60" />
          <Skeleton className="h-64 w-full rounded-3xl bg-white/60" />
        </div>
      </div>
    );
  }
  if (!trip) return <div className="p-10 text-[#1D1A1C] font-bold">Trip not found.</div>;

  const stepLabels = ["Your Deal", "Choose Seats", "Passenger Details"];

  return (
    <div className="min-h-screen relative overflow-hidden pb-24">
      <div className={cn(
        "mx-auto w-full px-4 sm:px-6 py-8 relative z-10 transition-all",
        step === 0 ? "max-w-3xl" : "max-w-6xl"
      )}>
        {/* Back to search */}
        <button
          onClick={() => {
            if (typeof window !== "undefined" && window.history.length > 1) {
              router.back();
            } else {
              router.push("/search");
            }
          }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 text-xs font-bold text-[#1D1A1C] border border-[#1D1A1C]/10 shadow-2xs hover:bg-white transition-colors mb-6"
        >
          <ArrowLeft className="h-3.5 w-3.5 shrink-0 text-[#F39419]" />
          Back to search
        </button>

        {/* Header */}
        <div className="mb-7 text-center">
          <h1 className="font-editorial text-4xl sm:text-5xl font-normal text-[#1D1A1C] tracking-tight">{stepLabels[step]}</h1>
          <p className="text-xs sm:text-sm font-medium text-[#5C5156] mt-1.5">
            <span className="text-[#1D1A1C] font-extrabold uppercase tracking-wider">{trip.route.origin} → {trip.route.destination}</span> · {new Date(trip.departureAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
          </p>
        </div>

        <StepBar step={step} />

        {step === 0 && (
          <StepDeal
            trip={trip}
            offers={offers}
            progress={progress}
            onNext={() => setStep(1)}
          />
        )}
        {step === 1 && (
          <StepSeats
            trip={trip}
            selectedSeats={selectedSeats}
            offers={offers}
            progress={progress}
            onToggle={toggleSeat}
            onNext={() => setStep(2)}
            onBack={() => setStep(0)}
          />
        )}
        {step === 2 && (
          <StepPassengers
            trip={trip}
            selectedSeats={selectedSeats}
            passengers={passengers}
            offers={offers}
            progress={progress}
            onChange={updatePassenger}
            onSubmit={handleSubmit}
            onBack={() => setStep(1)}
            submitting={submitting}
          />
        )}
      </div>
    </div>
  );
}
