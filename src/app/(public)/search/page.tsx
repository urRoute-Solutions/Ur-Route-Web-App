"use client";

import { Suspense } from "react";
import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Bus, ArrowRight, Star, ArrowLeftRight, SlidersHorizontal, X, Gift, Clock, Sparkles } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { AnimatedRouteMapBg } from "@/components/ui/animated-route-map-bg";
import type { TripSearchItem, TripOffer } from "@/usecases/trips/search-trips.usecase";

type SortKey = "price-asc" | "price-desc" | "best-offer" | "duration" | "earliest" | "rating";
type SimLevel = "LEVEL_1" | "LEVEL_2" | "LEVEL_3" | "LEVEL_4";
type DepartureWindow = "morning" | "afternoon" | "evening" | "night";
type FleetFilter = "sleeper" | "seater" | "volvo" | "bharatbenz";
type AmenityFilter = "wifi" | "blanket" | "usb" | "tracking";

const SIM_LEVELS: { key: SimLevel; short: string; label: string }[] = [
  { key: "LEVEL_1", short: "L1", label: "L1 · Welcome" },
  { key: "LEVEL_2", short: "L2", label: "L2 · Explorer" },
  { key: "LEVEL_3", short: "L3", label: "L3 · Loyalty" },
  { key: "LEVEL_4", short: "L4", label: "L4 · VIP" },
];

function normalizeSimLevel(raw: string | null): SimLevel {
  if (!raw) return "LEVEL_1";
  const upper = raw.toUpperCase();
  if (upper === "L1" || upper === "LEVEL_1") return "LEVEL_1";
  if (upper === "L2" || upper === "LEVEL_2") return "LEVEL_2";
  if (upper === "L3" || upper === "LEVEL_3") return "LEVEL_3";
  if (upper === "L4" || upper === "LEVEL_4") return "LEVEL_4";
  return "LEVEL_1";
}

function computeOfferForLevel(trip: TripSearchItem, simLevel: SimLevel): {
  offer: TripOffer | undefined;
  baseRupees: number;
  savingsRupees: number;
  netRupees: number;
} {
  const baseRupees = Math.round(trip.basePriceMinor / 100);
  const offer = trip.offers.find((o) => o.level === simLevel) ?? trip.offers[0];
  let savingsRupees = 0;
  if (offer) {
    if (offer.discountType === "PERCENTAGE" && offer.percentage) {
      const rawDisc = Math.round((baseRupees * offer.percentage) / 100);
      const cap = offer.maxCapMinor ? Math.round(offer.maxCapMinor / 100) : rawDisc;
      savingsRupees = Math.min(rawDisc, cap);
    } else if (offer.discountType === "FLAT" && offer.flatAmountMinor) {
      savingsRupees = Math.round(offer.flatAmountMinor / 100);
    }
  }
  const netRupees = Math.max(0, baseRupees - savingsRupees);
  return { offer, baseRupees, savingsRupees, netRupees };
}

const DEP_WINDOWS: { key: DepartureWindow; label: string; range: string }[] = [
  { key: "morning",   label: "Morning",   range: "06:00 – 12:00" },
  { key: "afternoon", label: "Afternoon", range: "12:00 – 18:00" },
  { key: "evening",   label: "Evening",   range: "18:00 – 22:00" },
  { key: "night",     label: "Night",     range: "22:00 – 06:00" },
];

const FLEET_FILTERS: { key: FleetFilter; label: string }[] = [
  { key: "sleeper",    label: "AC Sleeper (2+1)" },
  { key: "seater",     label: "AC Seater" },
  { key: "volvo",      label: "Volvo Multi-Axle" },
  { key: "bharatbenz", label: "BharatBenz Executive" },
];

const AMENITY_FILTERS: { key: AmenityFilter; label: string; match: string[] }[] = [
  { key: "wifi",     label: "Wi-Fi",        match: ["wi-fi", "wifi"] },
  { key: "blanket",  label: "Blankets",     match: ["blanket"] },
  { key: "usb",      label: "USB / Type-C", match: ["usb", "charging", "type-c"] },
  { key: "tracking", label: "Live GPS",     match: ["live tracking", "gps", "tracking"] },
];

function inWindow(iso: string, window: DepartureWindow) {
  const h = new Date(iso).getHours();
  if (window === "morning")   return h >= 6  && h < 12;
  if (window === "afternoon") return h >= 12 && h < 18;
  if (window === "evening")   return h >= 18 && h < 22;
  return h >= 22 || h < 6;
}

function normalizeIsoDate(raw: string | null): string {
  const fallback = new Date().toISOString().slice(0, 10);
  if (!raw) return fallback;
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
  const parsed = new Date(raw);
  if (!Number.isNaN(parsed.getTime())) {
    const y = parsed.getFullYear();
    const m = String(parsed.getMonth() + 1).padStart(2, "0");
    const d = String(parsed.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }
  return fallback;
}

function PlaceInput({
  value, onChange, placeholder, places, icon,
}: {
  value: string; onChange: (v: string) => void; placeholder: string;
  places: string[]; icon?: "origin" | "destination";
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const suggestions = useMemo(() => {
    if (!value.trim()) return places.slice(0, 8);
    const q = value.toLowerCase();
    return places.filter((p) => p.toLowerCase().includes(q)).slice(0, 8);
  }, [value, places]);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative flex-1 w-full min-w-[150px]">
      <MapPin className={cn(
        "absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none",
        icon === "origin" ? "text-[#E68A00]" : "text-[#1D1A1C]"
      )} />
      <Input
        placeholder={placeholder} value={value}
        onChange={(e) => { onChange(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        className="pl-10 h-12 rounded-2xl md:rounded-full bg-[#FFFDF9] border border-[#EAD8B6]/70 focus-visible:ring-[#F39419] focus-visible:border-[#F39419] text-sm font-extrabold text-[#1D1A1C] placeholder:text-[#8A7F83]" required autoComplete="off"
      />
      {open && suggestions.length > 0 && (
        <div className="absolute top-[calc(100%+8px)] left-0 right-0 z-50 bg-white border border-[#EAD8B6] rounded-2xl shadow-2xl overflow-hidden">
          {suggestions.map((place) => (
            <button key={place} type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => { onChange(place); setOpen(false); }}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 text-xs sm:text-sm font-bold text-left transition-colors",
                value === place ? "bg-[#FFF8EE] text-[#E68A00]" : "hover:bg-[#FFF8EE]/60 text-[#5C5156] hover:text-[#1D1A1C]"
              )}>
              <MapPin className="h-3.5 w-3.5 text-[#8A7F83] shrink-0" />
              {place}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function discountText(o: TripOffer): string {
  if (o.discountType === "PERCENTAGE" && o.percentage) return `${o.percentage}% off every booking`;
  if (o.discountType === "FLAT" && o.flatAmountMinor) return `₹${(o.flatAmountMinor / 100).toFixed(0)} flat off every booking`;
  return "Special offer";
}

function OperatorAvatar({ name, logoUrl }: { name: string; logoUrl?: string | null }) {
  if (logoUrl) return <img src={logoUrl} alt={name} className="w-12 h-12 rounded-2xl object-contain bg-white shrink-0 shadow-xs border border-[#EAD8B6]" />;
  const initials = name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
  return (
    <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-inner bg-[#1D1A1C]">
      <span className="text-sm font-black text-[#F6B21A]">{initials}</span>
    </div>
  );
}

function WaitlistButton({ tripId }: { tripId: string }) {
  const [joined, setJoined] = useState(false);
  const [loading, setLoading] = useState(false);

  async function join() {
    setLoading(true);
    const res = await fetch(`/api/trips/${tripId}/waitlist`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ seats: 1 }),
    });
    setLoading(false);
    if (res.status === 401) {
      window.location.href = `/login?next=${encodeURIComponent(window.location.pathname + window.location.search)}`;
      return;
    }
    if (res.ok) {
      setJoined(true);
      toast.success("You're on the waitlist — we'll notify you if a seat opens.");
    } else {
      const j = await res.json();
      toast.error(j.error?.message ?? "Could not join waitlist");
    }
  }

  if (joined) return (
    <div className="flex items-center gap-1.5 text-sm font-extrabold text-[#1D1A1C] bg-[#F6B21A]/20 px-4 py-2 rounded-full border border-[#F6B21A]/40">
      <Clock className="h-4 w-4 text-[#E68A00]" /> On waitlist
    </div>
  );

  return (
    <Button variant="outline" size="lg" onClick={join} disabled={loading} className="font-extrabold gap-2 px-6 h-12 rounded-full hover:bg-[#FFF8EE] border-[#EAD8B6] text-[#1D1A1C]">
      <Clock className="h-4 w-4" /> {loading ? "Joining..." : "Join Waitlist"}
    </Button>
  );
}

function TripCard({
  trip,
  simLevel,
  isBestDeal,
  seatsParam,
}: {
  trip: TripSearchItem;
  simLevel: SimLevel;
  isBestDeal: boolean;
  seatsParam: string;
}) {
  const dep = new Date(trip.departureAt);
  const arr = new Date(trip.arrivalAt);
  const durMins = Math.round((arr.getTime() - dep.getTime()) / 60000);
  const hours = Math.floor(durMins / 60);
  const mins  = durMins % 60;
  const depStr = dep.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false });
  const arrStr = arr.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false });
  const isNextDay =
    arr.getFullYear() !== dep.getFullYear() ||
    arr.getMonth() !== dep.getMonth() ||
    arr.getDate() !== dep.getDate();

  const amenities = Array.isArray(trip.amenities) ? (trip.amenities as string[]) : [];
  const boardingPoints = Array.isArray(trip.route.boardingPoints)
    ? (trip.route.boardingPoints as { name?: string }[])
    : [];
  const droppingPoints = Array.isArray(trip.route.droppingPoints)
    ? (trip.route.droppingPoints as { name?: string }[])
    : [];
  const firstBoarding = boardingPoints[0]?.name;
  const mainDropping = droppingPoints[droppingPoints.length - 1]?.name;

  const seatsLeft  = trip.availableSeats;
  const seatsTotal = trip.totalSeats;
  const seatsPct   = Math.round((seatsLeft / seatsTotal) * 100);
  const seatsUrgent = seatsLeft <= 5;

  const { offer: activeOffer, baseRupees, savingsRupees, netRupees } = computeOfferForLevel(trip, simLevel);
  const anchorRupees = Math.round((baseRupees * 1.18) / 10) * 10;
  const simShort = SIM_LEVELS.find((l) => l.key === simLevel)?.short ?? "L1";

  return (
    <div className="bg-white/95 backdrop-blur-md rounded-3xl overflow-hidden hover:shadow-xl transition-all group duration-300 relative border border-[#1D1A1C]/10 shadow-sm flex flex-col lg:flex-row">
      {/* ── LEFT MAIN TICKET BODY ── */}
      <div className="flex-1 min-w-0 p-5 sm:p-6 flex flex-col justify-between gap-5">
        {/* Top Row: Operator + Punctuality Pill + E-Ticket & Rating */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="flex items-start gap-3.5">
            <OperatorAvatar name={trip.operator.name} logoUrl={trip.operator.logoUrl} />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-extrabold text-base sm:text-lg text-[#1D1A1C] leading-tight">
                  {trip.operator.name}
                </p>
                <span className="text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-stone-100 text-stone-600 border border-stone-200/80">
                  {trip.operator.rating >= 4.8 ? "ON-TIME 98%" : "PRIME LUXURY"}
                </span>
              </div>
              <p className="text-[11px] font-bold text-[#8A7F83] uppercase tracking-wider mt-0.5">
                {trip.seatType === "SLEEPER" ? "AC Sleeper" : "AC Seater"} · {trip.layout} · {trip.busName}
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <span className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#5C5156] bg-stone-100/90 px-2.5 py-0.5 rounded-md border border-stone-200/80">
                  E-Ticket
                </span>
                <span className="inline-flex items-center gap-1 bg-[#FFF8EE] px-2.5 py-0.5 rounded-md border border-[#F39419]/30">
                  <Star className="h-3 w-3 fill-[#F39419] text-[#F39419]" />
                  <span className="text-[11px] font-extrabold text-[#1D1A1C]">{trip.operator.rating.toFixed(1)}</span>
                </span>
                {isBestDeal && savingsRupees > 0 && (
                  <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider">
                    <Sparkles className="h-3 w-3" /> Best Offer · Save ₹{savingsRupees}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Route Timeline */}
        <div className="flex items-center gap-2 sm:gap-3 md:gap-5 min-w-0">
          <div className="text-left min-w-0 shrink">
            <p className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-[#1D1A1C]">{depStr}</p>
            <p className="text-[10px] sm:text-[11px] font-extrabold text-[#1D1A1C] uppercase tracking-wider mt-0.5 truncate">{trip.route.origin}</p>
            {firstBoarding && (
              <p className="text-[10px] font-medium text-[#8A7F83] truncate max-w-[100px] sm:max-w-[140px]">{firstBoarding}</p>
            )}
          </div>

          <div className="flex-1 min-w-[60px] flex flex-col items-center gap-1.5">
            <p className="text-[11px] sm:text-xs font-bold text-[#5C5156] whitespace-nowrap">{hours}h {String(mins).padStart(2, "0")}m</p>
            <div className="relative w-full flex items-center">
              <div className="h-2 w-2 rounded-full bg-[#1D1A1C] shrink-0" />
              <div className="h-[1.5px] flex-1 border-t border-dashed border-[#EAD8B6]" />
              <div className="mx-1 sm:mx-1.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#FFF8EE] flex items-center justify-center shrink-0 z-10 shadow-2xs border border-[#F39419]/40">
                <Bus className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#F39419]" />
              </div>
              <div className="h-[1.5px] flex-1 border-t border-dashed border-[#EAD8B6]" />
              <div className="h-2 w-2 rounded-full bg-[#F39419] shrink-0" />
            </div>
            {trip.route.distanceKm && (
              <p className="text-[10px] font-bold text-[#8A7F83] whitespace-nowrap">{trip.route.distanceKm} km · Direct</p>
            )}
          </div>

          <div className="text-right min-w-0 shrink">
            <div className="inline-flex items-baseline justify-end gap-1 sm:gap-1.5 flex-wrap">
              <p className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-[#1D1A1C]">{arrStr}</p>
              {isNextDay && (
                <span className="text-[10px] font-extrabold text-[#E68A00] whitespace-nowrap">+1 Day</span>
              )}
            </div>
            <p className="text-[10px] sm:text-[11px] font-extrabold text-[#1D1A1C] uppercase tracking-wider mt-0.5 truncate">{trip.route.destination}</p>
            {mainDropping && (
              <p className="text-[10px] font-medium text-[#8A7F83] truncate max-w-[100px] sm:max-w-[140px] ml-auto">{mainDropping}</p>
            )}
          </div>
        </div>

        {/* Seat availability bar */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className={cn("text-[11px] font-extrabold uppercase tracking-wider",
              seatsUrgent ? "text-red-600" : seatsLeft <= 15 ? "text-[#E68A00]" : "text-emerald-700"
            )}>
              {seatsUrgent ? `Hurry! Only ${seatsLeft} seat${seatsLeft !== 1 ? "s" : ""} left` : `${seatsLeft} available / ${seatsTotal} total`}
            </span>
            <span className="text-[11px] font-bold text-emerald-700">{seatsPct}% Free Berths</span>
          </div>
          <div className="h-2 rounded-full bg-stone-100 overflow-hidden relative">
            <div className={cn("absolute top-0 bottom-0 left-0 rounded-full transition-all duration-1000",
              seatsUrgent ? "bg-red-500" : seatsLeft <= 15 ? "bg-[#F39419]" : "bg-emerald-600"
            )} style={{ width: `${seatsPct}%` }} />
          </div>
        </div>

        {/* Amenities */}
        {amenities.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap">
            {amenities.slice(0, 6).map((a) => (
              <span key={a} className="text-[11px] font-semibold text-[#5C5156] px-2.5 py-1 rounded-lg bg-[#FFFDF9] border border-stone-200/80">
                {a}
              </span>
            ))}
          </div>
        )}

        {/* Dark Espresso Loyalty Deal Strip */}
        {activeOffer && (
          <div
            className="relative overflow-hidden rounded-2xl py-3 px-4 sm:px-5 flex items-center justify-between gap-3 shadow-inner border border-[#F39419]/25"
            style={{ background: "linear-gradient(135deg, #1D1A1C 0%, #2B2224 100%)" }}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F39419]/20 text-[#F6B21A]">
                <Gift className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#F6B21A]">
                  UrRoute {simShort} Loyalty Deal
                </p>
                <p className="text-white font-extrabold text-xs sm:text-sm leading-snug truncate mt-0.5">
                  {activeOffer.discountType === "PERCENTAGE"
                    ? `${activeOffer.percentage}% OFF`
                    : `₹${((activeOffer.flatAmountMinor ?? 0) / 100).toFixed(0)} OFF`}{" "}
                  <span className="font-medium text-[#F7D9C6]/80">
                    {activeOffer.title}
                    {activeOffer.maxCapMinor ? ` · up to ₹${(activeOffer.maxCapMinor / 100).toFixed(0)}` : ""}
                  </span>
                </p>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-1 shrink-0">
              {SIM_LEVELS.map(({ key, short }) => (
                <div
                  key={key}
                  className={cn(
                    "rounded-md text-[9px] font-extrabold px-2 py-0.5 transition-colors",
                    key === simLevel ? "bg-[#F39419] text-[#1D1A1C]" : "bg-white/10 text-white/55"
                  )}
                >
                  {short}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── PERFORATED TICKET TEAR-LINE WITH NOTCHES ── */}
      <div className="relative flex lg:flex-col items-center justify-center shrink-0">
        {/* Mobile left & right notches + horizontal dashed line */}
        <div className="lg:hidden w-full border-t-2 border-dashed border-[#EAD8B6]" />
        <div className="lg:hidden absolute -left-3 top-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-[#FBE7DA] border border-[#1D1A1C]/10" />
        <div className="lg:hidden absolute -right-3 top-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-[#FBE7DA] border border-[#1D1A1C]/10" />

        {/* Desktop top & bottom notches + vertical dashed line */}
        <div className="hidden lg:block h-full border-l-2 border-dashed border-[#EAD8B6]" />
        <div className="hidden lg:block absolute -top-3 left-1/2 -translate-x-1/2 h-6 w-6 rounded-full bg-[#FBE7DA] border border-[#1D1A1C]/10 z-20" />
        <div className="hidden lg:block absolute -bottom-3 left-1/2 -translate-x-1/2 h-6 w-6 rounded-full bg-[#FBE7DA] border border-[#1D1A1C]/10 z-20" />
      </div>

      {/* ── RIGHT TICKET STUB (FARE & BOOKING CTA) ── */}
      <div className="lg:w-64 shrink-0 bg-[#FFFDF9] p-5 sm:p-6 flex flex-col justify-between gap-4">
        <div className="flex flex-row lg:flex-col items-center lg:items-center justify-between gap-2 lg:text-center lg:my-auto">
          <div>
            <span className="inline-block text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#8A7F83] mb-1">
              Ticket Fare
            </span>
            <div className="flex items-baseline lg:justify-center gap-1.5">
              <span className="text-xs font-bold text-[#8A7F83] line-through">₹{anchorRupees}</span>
              <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1D1A1C]">
                ₹{baseRupees}
              </p>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#8A7F83]">/ seat</p>
            </div>
            <p className="text-[11px] font-bold text-emerald-700 mt-1">
              {netRupees < baseRupees ? `With ${simShort} deal: ₹${netRupees} net` : "Before loyalty rebates"}
            </p>
          </div>

          {/* Decorative Ticket Barcode + Single Berth Lock label */}
          <div className="hidden lg:flex flex-col items-center mt-4">
            <div aria-hidden="true" className="flex items-end justify-center gap-[2.5px] h-6 opacity-30">
              {[16, 22, 12, 24, 18, 10, 22, 16, 24, 14, 20, 12, 24, 18, 14, 22, 16].map((h, i) => (
                <span key={i} className="w-[2px] bg-[#1D1A1C] rounded-full" style={{ height: `${h}px` }} />
              ))}
            </div>
            <span className="text-[9px] font-extrabold uppercase tracking-wider text-[#8A7F83] mt-1.5">
              {trip.seatType === "SLEEPER" ? "Single Berth Lock Available" : "Instant Seat Confirmation"}
            </span>
          </div>
        </div>

        <div className="w-full">
          {seatsLeft > 0 ? (
            <Link
              href={`/book/${trip.id}?level=${simLevel}${seatsParam ? `&seats=${encodeURIComponent(seatsParam)}` : ""}`}
              className="block w-full"
            >
              <Button className="w-full font-extrabold gap-2 px-6 h-12 shadow-md hover:shadow-xl transition-all rounded-xl text-xs sm:text-sm uppercase tracking-wider bg-[#1D1A1C] hover:bg-[#F39419] text-white hover:text-[#1D1A1C]">
                Book Now <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          ) : (
            <WaitlistButton tripId={trip.id} />
          )}
          <div className="mt-2.5 flex items-center justify-between text-[10px] font-semibold text-[#8A7F83]">
            <span>Free Cancellation</span>
            <span>Instant M-Ticket</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function FavoriteRouteButton({
  origin, destination, favorites, onToggle,
}: {
  origin: string; destination: string;
  favorites: Set<string>; onToggle: (origin: string, destination: string, add: boolean) => void;
}) {
  const key = `${origin}|${destination}`;
  const isFav = favorites.has(key);
  const [busy, setBusy] = useState(false);

  async function toggle() {
    setBusy(true);
    try {
      if (isFav) {
        const r = await fetch(`/api/favorites/routes?origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}`, { method: "DELETE" });
        if (r.status === 401) { toast.error("Sign in to manage saved routes"); return; }
        onToggle(origin, destination, false);
        toast.success("Route removed from favourites");
      } else {
        const r = await fetch("/api/favorites/routes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ origin, destination }),
        });
        if (r.status === 401) { toast.error("Sign in to save routes"); return; }
        if (!r.ok) { const d = await r.json(); throw new Error(d.error?.message); }
        onToggle(origin, destination, true);
        toast.success("Route saved to favourites");
      }
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <button onClick={toggle} disabled={busy} title={isFav ? "Remove from favourites" : "Save route"}
      className="p-2 rounded-full transition-all hover:bg-[#FFF8EE] shadow-sm bg-white" style={{ border: "1px solid #EAD8B6" }}>
      <Star className={cn("h-4 w-4 transition-colors", isFav ? "fill-[#F6B21A] text-[#F6B21A]" : "text-gray-300 hover:text-[#F6B21A]")} />
    </button>
  );
}

function SearchPageInner() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [origin, setOrigin]           = useState(searchParams.get("origin") ?? searchParams.get("from") ?? "");
  const [destination, setDestination] = useState(searchParams.get("destination") ?? searchParams.get("to") ?? "");
  const [date, setDate]               = useState(normalizeIsoDate(searchParams.get("date")));
  const seatsParam                    = searchParams.get("seats") ?? "";

  const [results, setResults]   = useState<TripSearchItem[]>([]);
  const [loading, setLoading]   = useState(false);
  const [searched, setSearched] = useState(false);
  const [places, setPlaces]     = useState<{ origins: string[]; destinations: string[] }>({ origins: [], destinations: [] });
  const [favoriteRoutes, setFavoriteRoutes] = useState<Set<string>>(new Set());
  const [sortKey, setSortKey]       = useState<SortKey>("price-asc");
  const [simLevel, setSimLevel]     = useState<SimLevel>(() => normalizeSimLevel(searchParams.get("level")));
  const [bestOffersOnly, setBestOffersOnly] = useState(false);
  const [operatorFilters, setOperatorFilters] = useState<Set<string>>(() => {
    const op = searchParams.get("operator");
    return op ? new Set([op.trim()]) : new Set();
  });
  const [depWindows, setDepWindows] = useState<Set<DepartureWindow>>(new Set());
  const [fleetFilters, setFleetFilters] = useState<Set<FleetFilter>>(new Set());
  const [amenityFilters, setAmenityFilters] = useState<Set<AmenityFilter>>(new Set());
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    fetch("/api/places")
      .then((r) => r.json())
      .then((j) => { if (j.data) setPlaces(j.data); })
      .catch(() => {});

    fetch("/api/favorites/routes")
      .then((r) => r.ok ? r.json() : null)
      .then((j) => {
        if (j?.data?.favorites) {
          setFavoriteRoutes(new Set(j.data.favorites.map((f: { origin: string; destination: string }) => `${f.origin}|${f.destination}`)));
        }
      })
      .catch(() => {});
  }, []);

  const handleFavToggle = useCallback((orig: string, dest: string, add: boolean) => {
    const key = `${orig}|${dest}`;
    setFavoriteRoutes((prev) => {
      const next = new Set(prev);
      add ? next.add(key) : next.delete(key);
      return next;
    });
  }, []);

  async function doSearch(org: string, dest: string, dt: string, updateUrl = false) {
    if (!org || !dest) return;
    if (updateUrl) {
      router.replace(`/search?origin=${encodeURIComponent(org)}&destination=${encodeURIComponent(dest)}&date=${dt}`);
    }
    setLoading(true);
    setSearched(true);
    const params = new URLSearchParams({ origin: org, destination: dest, date: dt, pageSize: "40" });
    const res  = await fetch(`/api/trips?${params}`);
    const json = await res.json();
    setResults(json.data?.items ?? []);
    setLoading(false);
  }

  useEffect(() => {
    const org  = searchParams.get("origin") ?? searchParams.get("from") ?? "";
    const dest = searchParams.get("destination") ?? searchParams.get("to") ?? "";
    const dt   = normalizeIsoDate(searchParams.get("date"));
    if (org && dest) doSearch(org, dest, dt);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleSearch(e: React.FormEvent) { e.preventDefault(); doSearch(origin, destination, date, true); }
  function handleSwap() { setOrigin(destination); setDestination(origin); }
  function toggleWindow(w: DepartureWindow) {
    setDepWindows((prev) => { const next = new Set(prev); if (next.has(w)) next.delete(w); else next.add(w); return next; });
  }
  function toggleFleet(f: FleetFilter) {
    setFleetFilters((prev) => { const next = new Set(prev); if (next.has(f)) next.delete(f); else next.add(f); return next; });
  }
  function toggleAmenity(a: AmenityFilter) {
    setAmenityFilters((prev) => { const next = new Set(prev); if (next.has(a)) next.delete(a); else next.add(a); return next; });
  }

  function toggleOperator(opName: string) {
    setOperatorFilters((prev) => {
      const next = new Set(prev);
      if (next.has(opName)) next.delete(opName);
      else next.add(opName);
      return next;
    });
  }

  const availableOperators = useMemo(() => {
    const counts = new Map<string, number>();
    for (const t of results) {
      counts.set(t.operator.name, (counts.get(t.operator.name) ?? 0) + 1);
    }
    return [...counts.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [results]);

  const filtered = useMemo(() => {
    let arr = [...results];
    if (operatorFilters.size > 0) {
      const wanted = [...operatorFilters].map((o) => o.toLowerCase().replace(/[^a-z0-9]/g, ""));
      arr = arr.filter((t) => {
        const opNorm = t.operator.name.toLowerCase().replace(/[^a-z0-9]/g, "");
        return wanted.some((w) => opNorm.includes(w) || w.includes(opNorm));
      });
    }
    if (depWindows.size > 0) arr = arr.filter((t) => [...depWindows].some((w) => inWindow(t.departureAt, w)));
    if (fleetFilters.size > 0) {
      arr = arr.filter((t) =>
        [...fleetFilters].some((f) => {
          const name = t.busName.toLowerCase();
          if (f === "sleeper") return t.seatType === "SLEEPER";
          if (f === "seater") return t.seatType === "SEATER";
          if (f === "volvo") return name.includes("volvo");
          if (f === "bharatbenz") return name.includes("bharatbenz");
          return true;
        })
      );
    }
    if (amenityFilters.size > 0) {
      arr = arr.filter((t) => {
        const list = Array.isArray(t.amenities) ? (t.amenities as string[]).map((x) => x.toLowerCase()) : [];
        return [...amenityFilters].every((aKey) => {
          const spec = AMENITY_FILTERS.find((x) => x.key === aKey);
          return spec ? list.some((item) => spec.match.some((m) => item.includes(m))) : true;
        });
      });
    }
    if (bestOffersOnly) {
      arr = arr.filter((t) => computeOfferForLevel(t, simLevel).savingsRupees > 0);
    }
    if (sortKey === "best-offer") {
      arr.sort((a, b) => {
        const sa = computeOfferForLevel(a, simLevel);
        const sb = computeOfferForLevel(b, simLevel);
        if (sb.savingsRupees !== sa.savingsRupees) return sb.savingsRupees - sa.savingsRupees;
        return sa.netRupees - sb.netRupees;
      });
    }
    if (sortKey === "price-asc")  arr.sort((a, b) => computeOfferForLevel(a, simLevel).netRupees - computeOfferForLevel(b, simLevel).netRupees);
    if (sortKey === "price-desc") arr.sort((a, b) => computeOfferForLevel(b, simLevel).netRupees - computeOfferForLevel(a, simLevel).netRupees);
    if (sortKey === "duration")   arr.sort((a, b) => (new Date(a.arrivalAt).getTime() - new Date(a.departureAt).getTime()) - (new Date(b.arrivalAt).getTime() - new Date(b.departureAt).getTime()));
    if (sortKey === "earliest")   arr.sort((a, b) => new Date(a.departureAt).getTime() - new Date(b.departureAt).getTime());
    if (sortKey === "rating")     arr.sort((a, b) => b.operator.rating - a.operator.rating);
    return arr;
  }, [results, sortKey, simLevel, bestOffersOnly, operatorFilters, depWindows, fleetFilters, amenityFilters]);

  const maxSavingsRupees = useMemo(() => {
    if (filtered.length === 0) return 0;
    return Math.max(...filtered.map((t) => computeOfferForLevel(t, simLevel).savingsRupees));
  }, [filtered, simLevel]);

  const allPlaces = useMemo(() => [...new Set([...places.origins, ...places.destinations])].sort(), [places]);
  const filterCount =
    depWindows.size +
    fleetFilters.size +
    amenityFilters.size +
    operatorFilters.size +
    (bestOffersOnly ? 1 : 0) +
    (sortKey !== "price-asc" ? 1 : 0);

  const lowestFareHint = useMemo(() => {
    if (results.length === 0) return "";
    const min = Math.min(...results.map((r) => Math.round(r.basePriceMinor / 100)));
    return `₹${min}+`;
  }, [results]);

  const shortestDurHint = useMemo(() => {
    if (results.length === 0) return "";
    const minMins = Math.min(
      ...results.map((r) => Math.round((new Date(r.arrivalAt).getTime() - new Date(r.departureAt).getTime()) / 60000))
    );
    return `${Math.floor(minMins / 60)}h ${String(minMins % 60).padStart(2, "0")}m`;
  }, [results]);

  const topRatingHint = useMemo(() => {
    if (results.length === 0) return "";
    const maxR = Math.max(...results.map((r) => r.operator.rating));
    return `★ ${maxR.toFixed(1)}`;
  }, [results]);

  const FilterPanel = () => (
    <div className="space-y-6">
      {/* SORT BY */}
      <div>
        <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#B86800] mb-3">Sort by</p>
        <div className="space-y-2">
          {(
            [
              { k: "price-asc", label: "Price: Low to High", hint: lowestFareHint },
              { k: "best-offer", label: "Best Offer: Highest Savings", hint: maxSavingsRupees > 0 ? `Save ₹${maxSavingsRupees}` : "" },
              { k: "price-desc", label: "Price: High to Low", hint: "" },
              { k: "duration", label: "Duration: Shortest", hint: shortestDurHint },
              { k: "earliest", label: "Departure: Earliest", hint: "" },
              { k: "rating", label: "Rating: Highest", hint: topRatingHint },
            ] as { k: SortKey; label: string; hint: string }[]
          ).map(({ k, label, hint }) => (
            <label key={k} className="flex items-center justify-between cursor-pointer text-xs sm:text-sm font-bold text-[#5C5156] hover:text-[#1D1A1C] transition-colors py-1">
              <span className="flex items-center gap-2.5">
                <input type="radio" name="sort" checked={sortKey === k} onChange={() => setSortKey(k)} className="w-4 h-4 accent-[#F39419]" />
                <span>{label}</span>
              </span>
              {hint && <span className="text-[11px] font-bold text-[#B86800]">{hint}</span>}
            </label>
          ))}
        </div>
      </div>

      {/* OPERATOR */}
      {availableOperators.length > 0 && (
        <div className="pt-5 border-t border-stone-100">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#B86800] mb-3">Operator</p>
          <div className="space-y-2">
            {availableOperators.map(({ name, count }) => {
              const opNorm = name.toLowerCase().replace(/[^a-z0-9]/g, "");
              const checked = [...operatorFilters].some((o) => {
                const w = o.toLowerCase().replace(/[^a-z0-9]/g, "");
                return opNorm.includes(w) || w.includes(opNorm);
              });
              return (
                <label key={name} className="flex items-center justify-between cursor-pointer text-xs sm:text-sm font-bold text-[#5C5156] hover:text-[#1D1A1C] transition-colors py-1">
                  <span className="flex items-center gap-2.5 min-w-0">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => {
                        if (checked) {
                          setOperatorFilters((prev) => {
                            const next = new Set(prev);
                            for (const item of prev) {
                              const w = item.toLowerCase().replace(/[^a-z0-9]/g, "");
                              if (opNorm.includes(w) || w.includes(opNorm)) next.delete(item);
                            }
                            return next;
                          });
                        } else {
                          toggleOperator(name);
                        }
                      }}
                      className="w-4 h-4 rounded-sm accent-[#F39419] shrink-0"
                    />
                    <span className="truncate">{name}</span>
                  </span>
                  <span className="rounded-md bg-stone-50 border border-stone-200/80 px-2 py-0.5 text-[10px] font-mono text-stone-500 shrink-0">
                    {count}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* DEPARTURE TIME */}
      <div className="pt-5 border-t border-stone-100">
        <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#B86800] mb-3">Departure Time</p>
        <div className="space-y-2">
          {DEP_WINDOWS.map(({ key, label, range }) => (
            <label key={key} className="flex items-center justify-between cursor-pointer text-xs sm:text-sm font-bold text-[#5C5156] hover:text-[#1D1A1C] transition-colors py-1">
              <span className="flex items-center gap-2.5">
                <input type="checkbox" checked={depWindows.has(key)} onChange={() => toggleWindow(key)} className="w-4 h-4 rounded-sm accent-[#F39419]" />
                <span>{label}</span>
              </span>
              <span className="rounded-md bg-stone-50 border border-stone-200/80 px-2 py-0.5 text-[10px] font-mono text-stone-500">
                {range}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* BUS FLEET TYPE */}
      <div className="pt-5 border-t border-stone-100">
        <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#B86800] mb-3">Bus Fleet Type</p>
        <div className="space-y-2">
          {FLEET_FILTERS.map(({ key, label }) => (
            <label key={key} className="flex items-center gap-2.5 cursor-pointer text-xs sm:text-sm font-bold text-[#5C5156] hover:text-[#1D1A1C] transition-colors py-1">
              <input type="checkbox" checked={fleetFilters.has(key)} onChange={() => toggleFleet(key)} className="w-4 h-4 rounded-sm accent-[#F39419]" />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* PREMIUM AMENITIES */}
      <div className="pt-5 border-t border-stone-100">
        <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#B86800] mb-3">Premium Amenities</p>
        <div className="grid grid-cols-2 gap-2">
          {AMENITY_FILTERS.map(({ key, label }) => {
            const active = amenityFilters.has(key);
            return (
              <button
                key={key}
                type="button"
                onClick={() => toggleAmenity(key)}
                className={cn(
                  "rounded-xl px-2.5 py-2 text-[11px] font-bold border text-left transition-all flex items-center gap-1.5",
                  active
                    ? "bg-[#FFF8EE] border-[#F39419] text-[#1D1A1C] shadow-2xs"
                    : "bg-[#FFFDF9] border-stone-200/80 text-[#5C5156] hover:border-[#EAD8B6]"
                )}
              >
                <span className={cn("text-xs", active ? "text-[#E68A00]" : "text-stone-400")}>
                  {active ? "✓" : "+"}
                </span>
                <span className="truncate">{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div
      className="min-h-screen font-sans-luxury text-[#1D1A1C] pb-24 overflow-x-clip"
      style={{
        background:
          "linear-gradient(180deg, #F7D9C6 0%, #FBE7DA 45%, #FDF0E7 100%)",
      }}
    >
      {/* Espresso-Charcoal Search Hero Banner */}
      <div
        className="relative z-20 pb-10 pt-24 sm:pt-28 shadow-xl border-b border-[#F39419]/20 overflow-visible"
        style={{
          background:
            "linear-gradient(135deg, #1D1A1C 0%, #2A2224 55%, #3B2B23 100%)",
        }}
      >
        {/* Warm ambient glow + animated map & moving bus setup (clipped to hero bounds) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute -top-24 left-1/2 -translate-x-1/2 h-64 w-[520px] rounded-full opacity-20 blur-3xl"
            style={{ background: "radial-gradient(circle, #F39419 0%, transparent 70%)" }}
          />
          <AnimatedRouteMapBg />
        </div>

        <div className="container relative z-10 px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#F6B21A] mb-2.5">
              <Bus className="h-3 w-3 text-[#F39419]" />
              200+ Verified Corridors · Direct Operator Rewards
            </span>
            <h1 className="font-editorial text-3xl sm:text-4xl font-normal text-white tracking-tight">
              Search Your <span className="text-[#F6B21A]">Next Journey</span>
            </h1>
          </div>

          <form
            onSubmit={handleSearch}
            className="flex flex-col md:flex-row gap-2.5 md:gap-2 items-center justify-center p-3 rounded-3xl md:rounded-full bg-white/95 backdrop-blur-2xl shadow-[0_20px_50px_-10px_rgba(0,0,0,0.35)] border border-white max-w-5xl mx-auto"
          >
            <PlaceInput value={origin} onChange={setOrigin} placeholder="From City" places={allPlaces} icon="origin" />
            <button
              type="button"
              onClick={handleSwap}
              aria-label="Swap origin and destination"
              className="h-9 w-9 shrink-0 rounded-full border border-[#EAD8B6] bg-white flex items-center justify-center text-[#1D1A1C] hover:bg-[#F39419] hover:border-[#F39419] transition-all shadow-xs"
            >
              <ArrowLeftRight className="h-3.5 w-3.5" />
            </button>
            <PlaceInput value={destination} onChange={setDestination} placeholder="To City" places={allPlaces} icon="destination" />
            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="h-12 rounded-2xl md:rounded-full bg-[#FFFDF9] border border-[#EAD8B6]/70 text-sm font-extrabold text-[#1D1A1C] w-full md:w-44 focus-visible:ring-[#F39419] focus-visible:border-[#F39419]"
              required
            />
            <Button
              type="submit"
              disabled={loading}
              className="w-full md:w-auto h-12 px-7 rounded-2xl md:rounded-full font-extrabold bg-[#1D1A1C] hover:bg-[#F39419] text-white hover:text-[#1D1A1C] shadow-md hover:shadow-xl transition-all text-sm shrink-0"
            >
              <Search className="h-4 w-4 mr-1.5" /> {loading ? "Searching…" : "Search Buses"}
            </Button>

            <button
              type="button"
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className={cn(
                "md:hidden h-11 w-full rounded-2xl border flex items-center justify-center gap-2 font-extrabold transition-all text-xs",
                filterCount > 0
                  ? "border-[#F39419] text-[#B86800] bg-[#FFF8EE]"
                  : "border-[#EAD8B6] text-[#1D1A1C] bg-[#FFFDF9]"
              )}
            >
              <SlidersHorizontal className="h-4 w-4" /> Filters
              {filterCount > 0 && (
                <span className="bg-[#F39419] text-[#1D1A1C] rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-black">
                  {filterCount}
                </span>
              )}
            </button>
          </form>
        </div>
      </div>

      <div className="container py-8 sm:py-10 px-4 md:px-8">
        <div className="flex gap-8 items-start">
          <aside className="hidden md:block w-72 shrink-0 sticky top-24">
            <div className="bg-white/95 backdrop-blur-md rounded-3xl p-7 shadow-sm border border-[#1D1A1C]/8">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-stone-100">
                <p className="font-editorial text-2xl font-normal text-[#1D1A1C]">Filters</p>
                {filterCount > 0 && (
                  <button
                    onClick={() => {
                      setSortKey("price-asc");
                      setBestOffersOnly(false);
                      setOperatorFilters(new Set());
                      setDepWindows(new Set());
                      setFleetFilters(new Set());
                      setAmenityFilters(new Set());
                    }}
                    className="text-xs font-bold underline text-[#B86800] hover:text-[#1D1A1C]"
                  >
                    Reset all
                  </button>
                )}
              </div>
              <FilterPanel />
            </div>
          </aside>

          <div className="flex-1 min-w-0 space-y-6">
            {showMobileFilters && (
              <div className="md:hidden bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-xl mb-6 border border-[#1D1A1C]/10">
                <div className="flex items-center justify-between mb-5">
                  <p className="font-editorial text-2xl text-[#1D1A1C]">Filters</p>
                  <button onClick={() => setShowMobileFilters(false)} className="text-[#5C5156] hover:text-[#1D1A1C] p-2 bg-stone-100 rounded-full">
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <FilterPanel />
              </div>
            )}

            {loading && (
              <div className="flex justify-center py-24">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 bg-white/95 rounded-2xl flex items-center justify-center animate-bounce shadow-md border border-[#1D1A1C]/8">
                    <Bus className="h-8 w-8 text-[#F39419]" />
                  </div>
                  <span className="text-xs font-extrabold text-[#1D1A1C] uppercase tracking-widest animate-pulse">Finding best routes...</span>
                </div>
              </div>
            )}

            {!loading && !searched && (
              <div className="text-center py-24 sm:py-28 px-6 space-y-4 bg-white/95 backdrop-blur-md rounded-3xl shadow-sm flex flex-col items-center justify-center border border-dashed border-[#EAD8B6]">
                <div className="w-16 h-16 bg-[#FFF8EE] rounded-2xl flex items-center justify-center border border-[#F39419]/25">
                  <Bus className="h-8 w-8 text-[#F39419]" />
                </div>
                <div>
                  <p className="font-editorial text-3xl text-[#1D1A1C] mb-2">Ready to roll?</p>
                  <p className="text-xs sm:text-sm font-medium text-[#5C5156] max-w-sm mx-auto leading-relaxed">
                    Enter an origin, destination, and date above to explore luxury buses and direct operator loyalty deals.
                  </p>
                </div>
              </div>
            )}

            {!loading && searched && results.length === 0 && (
              <div className="text-center py-24 sm:py-28 px-6 space-y-4 bg-white/95 backdrop-blur-md rounded-3xl shadow-sm flex flex-col items-center justify-center border border-dashed border-[#EAD8B6]">
                <div className="w-16 h-16 bg-[#FFF8EE] rounded-2xl flex items-center justify-center border border-[#EAD8B6]">
                  <Search className="h-8 w-8 text-[#8A7F83]" />
                </div>
                <div>
                  <p className="font-editorial text-3xl text-[#1D1A1C] mb-2">No buses found</p>
                  <p className="text-xs sm:text-sm font-medium text-[#5C5156] max-w-sm mx-auto leading-relaxed">
                    Looks like there are no buses for this route on the selected date. Try searching a different date!
                  </p>
                </div>
              </div>
            )}

            {!loading && results.length > 0 && (
              <div className="space-y-3">
                {/* Interactive Level Simulator + Best Offer Filter Bar */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 rounded-2xl bg-white/95 backdrop-blur-md border border-[#1D1A1C]/10 px-4 sm:px-5 py-3 shadow-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#B86800] mr-1">
                      Simulate Level:
                    </span>
                    {SIM_LEVELS.map(({ key, short, label }) => {
                      const active = simLevel === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setSimLevel(key)}
                          className={cn(
                            "px-3 py-1.5 rounded-full text-xs font-extrabold transition-all border",
                            active
                              ? "bg-[#1D1A1C] text-[#F6B21A] border-[#1D1A1C] shadow-sm"
                              : "bg-[#FFFDF9] text-[#5C5156] border-[#EAD8B6] hover:border-[#F39419] hover:text-[#1D1A1C]"
                          )}
                          title={label}
                        >
                          {short}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const next = !bestOffersOnly;
                        setBestOffersOnly(next);
                        if (next) setSortKey("best-offer");
                        else if (sortKey === "best-offer") setSortKey("price-asc");
                      }}
                      className={cn(
                        "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all border",
                        bestOffersOnly || sortKey === "best-offer"
                          ? "bg-[#F39419] text-[#1D1A1C] border-[#F39419] shadow-sm"
                          : "bg-[#FFF8EE] text-[#B86800] border-[#F39419]/40 hover:bg-[#F39419]/15"
                      )}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Best Offers{maxSavingsRupees > 0 ? ` · Up to ₹${maxSavingsRupees} Off` : ""}
                    </button>

                    {operatorFilters.size > 0 && (
                      <button
                        type="button"
                        onClick={() => setOperatorFilters(new Set())}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-stone-100 text-[#1D1A1C] hover:bg-stone-200 transition-colors"
                      >
                        <span>{[...operatorFilters].join(", ")}</span>
                        <X className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-2xl bg-[#FFFDF9] border border-[#EAD8B6]/80 px-4 sm:px-5 py-2.5 text-xs">
                  <div className="flex items-center gap-2 text-[#5C5156]">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFF8EE] border border-[#F39419]/30 text-[10px] font-extrabold text-[#B86800]">
                      i
                    </span>
                    <span>
                      All buses on this corridor offer <strong className="text-[#1D1A1C]">GPS live tracking</strong> and sanitized berths.
                    </span>
                  </div>
                  <span className="text-[11px] font-bold text-[#B86800] shrink-0">
                    Sanitization standards
                  </span>
                </div>

                <div className="flex items-center justify-between bg-white/95 backdrop-blur-md px-5 sm:px-6 py-3.5 rounded-2xl shadow-xs border border-[#1D1A1C]/8">
                  <div className="flex items-center gap-3">
                    <div className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-extrabold px-3.5 py-1 rounded-full">
                      {filtered.length} Bus{filtered.length !== 1 ? "es" : ""} Available
                    </div>
                    {origin && destination && (
                      <FavoriteRouteButton origin={origin} destination={destination} favorites={favoriteRoutes} onToggle={handleFavToggle} />
                    )}
                  </div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#5C5156]">
                    {new Date(date + "T12:00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "long" })}
                  </p>
                </div>
              </div>
            )}

            {!loading && results.length > 0 && filtered.length === 0 && (
              <div className="text-center py-16 px-6 space-y-3 bg-white/95 backdrop-blur-md rounded-3xl shadow-sm border border-dashed border-[#EAD8B6]">
                <p className="font-editorial text-2xl text-[#1D1A1C]">No buses match your active filters</p>
                <p className="text-xs sm:text-sm font-medium text-[#5C5156]">
                  Try clearing the operator or filter selection to see all {results.length} available buses.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setSortKey("price-asc");
                    setBestOffersOnly(false);
                    setOperatorFilters(new Set());
                    setDepWindows(new Set());
                    setFleetFilters(new Set());
                    setAmenityFilters(new Set());
                  }}
                  className="rounded-full font-bold border-[#EAD8B6]"
                >
                  Show All Buses
                </Button>
              </div>
            )}

            {!loading && filtered.length > 0 && (
              <div className="space-y-5">
                {filtered.map((trip) => {
                  const { savingsRupees } = computeOfferForLevel(trip, simLevel);
                  return (
                    <TripCard
                      key={trip.id}
                      trip={trip}
                      simLevel={simLevel}
                      isBestDeal={maxSavingsRupees > 0 && savingsRupees === maxSavingsRupees}
                      seatsParam={seatsParam}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="flex justify-center items-center py-32 bg-[#FDF0E7] min-h-screen">
        <Bus className="h-8 w-8 animate-pulse text-[#F39419]" />
      </div>
    }>
      <SearchPageInner />
    </Suspense>
  );
}
