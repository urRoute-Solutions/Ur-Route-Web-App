"use client";

import { useMemo, useState } from "react";
import {
  Bus,
  Camera,
  CheckCircle2,
  Clock,
  MapPin,
  Navigation,
  ShieldCheck,
  Sparkles,
  Star,
  ThumbsUp,
  Wifi,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface RoutePoint {
  name: string;
  landmark?: string;
  time?: string;
}

export interface ReviewItem {
  id: string;
  rating: number;
  comment: string | null;
  createdAt: string;
  authorName: string;
}

export interface ReviewSummary {
  averageRating: number;
  totalCount: number;
  distribution: Record<1 | 2 | 3 | 4 | 5, number>;
  recent: ReviewItem[];
}

export interface BusDetailsTrip {
  id: string;
  departureAt: string;
  arrivalAt: string;
  basePriceMinor: number;
  busName: string;
  seatType: string;
  layout: string;
  amenities: string[];
  route: {
    origin: string;
    destination: string;
    distanceKm: number | null;
    boardingPoints: unknown[];
    droppingPoints: unknown[];
  };
  operator: {
    id: string;
    name: string;
    rating: number;
  };
}

type MainTab = "details" | "policy" | "points" | "reviews";
type PhotoCategory = "exterior" | "seats" | "amenities" | "safety";

function normalizePoints(raw: unknown[]): RoutePoint[] {
  if (!Array.isArray(raw)) return [];
  const points: RoutePoint[] = [];
  for (const item of raw) {
    if (typeof item === "string") {
      points.push({ name: item });
    } else if (item && typeof item === "object") {
      const obj = item as Record<string, unknown>;
      points.push({
        name: typeof obj.name === "string" ? obj.name : "Stop",
        landmark: typeof obj.landmark === "string" ? obj.landmark : undefined,
        time: typeof obj.time === "string" ? obj.time : undefined,
      });
    }
  }
  return points;
}

function formatShortDateTime(dt: Date) {
  return dt.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

const TRAVELER_TAGS = [
  "Punctuality",
  "Driving",
  "Cleanliness",
  "Staff behavior",
  "Seat / Sleep Comfort",
  "AC Cooling",
  "Rest stop hygiene",
  "Live tracking",
];

/**
 * Tabbed trip intelligence card for Seat Selection:
 * Bus Details & Photos, Route & Cancellation Policy, Boarding & Dropping Points,
 * and Verified Passenger Ratings & Reviews.
 */
export function BusDetailsTabs({
  trip,
  reviewSummary,
}: {
  trip: BusDetailsTrip;
  reviewSummary?: ReviewSummary | null;
}) {
  const [activeTab, setActiveTab] = useState<MainTab>("details");
  const [photoTab, setPhotoTab] = useState<PhotoCategory>("exterior");
  const [showAllBoarding, setShowAllBoarding] = useState(false);
  const [showAllDropping, setShowAllDropping] = useState(false);

  const boardingPoints = useMemo(
    () => normalizePoints(trip.route.boardingPoints),
    [trip.route.boardingPoints],
  );
  const droppingPoints = useMemo(
    () => normalizePoints(trip.route.droppingPoints),
    [trip.route.droppingPoints],
  );

  const routeChain = useMemo(() => {
    const stops = [
      trip.route.origin,
      ...boardingPoints.map((p) => p.name).filter(Boolean),
      ...droppingPoints.map((p) => p.name).filter(Boolean),
      trip.route.destination,
    ] as string[];
    return Array.from(new Set(stops));
  }, [trip.route.origin, trip.route.destination, boardingPoints, droppingPoints]);

  const cancellationWindows = useMemo(() => {
    const dep = new Date(trip.departureAt);
    const minus24h = new Date(dep.getTime() - 24 * 60 * 60 * 1000);
    const minus12h = new Date(dep.getTime() - 12 * 60 * 60 * 1000);
    const minus4h = new Date(dep.getTime() - 4 * 60 * 60 * 1000);
    return [
      {
        window: `Before ${formatShortDateTime(minus24h)}`,
        standard: "90% Refund",
        protected: "100% Refund",
      },
      {
        window: `${formatShortDateTime(minus24h)} – ${formatShortDateTime(minus12h)}`,
        standard: "50% Refund",
        protected: "100% Refund",
      },
      {
        window: `${formatShortDateTime(minus12h)} – ${formatShortDateTime(minus4h)}`,
        standard: "25% Refund",
        protected: "50% Refund",
      },
      {
        window: `After ${formatShortDateTime(minus4h)}`,
        standard: "0% Refund",
        protected: "0% Refund",
      },
    ];
  }, [trip.departureAt]);

  const avgRating = reviewSummary?.averageRating ?? trip.operator.rating;
  const totalRatings = reviewSummary?.totalCount ?? 0;
  const dist = reviewSummary?.distribution ?? { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  const recentReviews = reviewSummary?.recent ?? [];

  const tabs: { id: MainTab; label: string; badge?: string }[] = [
    { id: "details", label: "Bus Details" },
    { id: "policy", label: "Route & Policy" },
    {
      id: "points",
      label: "Board / Drop",
      badge:
        boardingPoints.length + droppingPoints.length > 0
          ? `${boardingPoints.length + droppingPoints.length}`
          : undefined,
    },
    {
      id: "reviews",
      label: "Reviews",
      badge: `${avgRating.toFixed(1)}★`,
    },
  ];

  const visibleBoarding = showAllBoarding ? boardingPoints : boardingPoints.slice(0, 3);
  const visibleDropping = showAllDropping ? droppingPoints : droppingPoints.slice(0, 3);

  return (
    <section className="rounded-3xl bg-white/95 backdrop-blur-md border border-[#1D1A1C]/10 shadow-xs overflow-hidden">
      {/* Top editorial header + horizontal tab bar */}
      <div className="bg-[#1D1A1C] px-5 sm:px-6 pt-4 pb-0 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#F39419]/20 text-[#F6B21A]">
              <Bus className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#F6B21A]">
                {trip.operator.name} · {trip.busName}
              </p>
              <p className="text-[11px] text-white/65">
                {trip.seatType} ({trip.layout}) · Live GPS &amp; Verified Fleet
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-extrabold text-[#F6B21A]">
            <Star className="h-3.5 w-3.5 fill-[#F6B21A] text-[#F6B21A]" />
            <span>{avgRating.toFixed(1)}</span>
            <span className="text-white/55 font-semibold">
              ({totalRatings > 0 ? `${totalRatings} reviews` : "Operator rating"})
            </span>
          </div>
        </div>

        {/* Navigation tabs */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "relative flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-extrabold whitespace-nowrap transition-colors border-b-2",
                  active
                    ? "border-[#F39419] text-[#F6B21A]"
                    : "border-transparent text-white/65 hover:text-white",
                )}
              >
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-[10px] font-extrabold",
                      active
                        ? "bg-[#F39419] text-[#1D1A1C]"
                        : "bg-white/10 text-white/80",
                    )}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Body */}
      <div className="p-5 sm:p-6">
        {/* ── TAB 1: BUS DETAILS & PHOTOS ──────────────────────────────────── */}
        {activeTab === "details" && (
          <div className="space-y-5">
            {/* Sub-pills */}
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: "exterior", label: "Bus Exterior", icon: Bus },
                  { id: "seats", label: "Seat View", icon: Sparkles },
                  { id: "amenities", label: "Amenities", icon: Wifi },
                  { id: "safety", label: "Safety", icon: ShieldCheck },
                ] as const
              ).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPhotoTab(id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all border",
                    photoTab === id
                      ? "bg-[#FFF3E0] text-[#B86800] border-[#F39419]/50 shadow-2xs"
                      : "bg-stone-50 text-[#5C5156] border-[#EAD8B6]/70 hover:bg-[#FFF8EE]",
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              ))}
            </div>

            {/* Coach Gallery / Spec Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {photoTab === "exterior" && (
                <>
                  <div className="rounded-2xl bg-gradient-to-br from-[#1D1A1C] to-[#342B30] p-4 text-white flex flex-col justify-between min-h-[128px]">
                    <span className="inline-flex w-fit items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold text-[#F6B21A]">
                      <Camera className="h-3 w-3" /> Perspective View
                    </span>
                    <div>
                      <p className="text-sm font-extrabold">{trip.busName}</p>
                      <p className="text-[11px] text-white/70">
                        {trip.operator.name} · {trip.seatType} Coach
                      </p>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#FFF8EE] border border-[#EAD8B6] p-4 flex flex-col justify-between min-h-[128px]">
                    <span className="inline-flex w-fit items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                      <CheckCircle2 className="h-3 w-3" /> Verified Fleet
                    </span>
                    <div>
                      <p className="text-sm font-extrabold text-[#1D1A1C]">
                        {trip.layout} Cabin Layout
                      </p>
                      <p className="text-[11px] text-[#5C5156]">
                        Air suspension &amp; acoustic-insulated cabin
                      </p>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#FFF8EE] border border-[#EAD8B6] p-4 flex flex-col justify-between min-h-[128px]">
                    <span className="inline-flex w-fit items-center gap-1 rounded-full bg-[#F39419]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#B86800]">
                      <Navigation className="h-3 w-3" /> Live Telemetry
                    </span>
                    <div>
                      <p className="text-sm font-extrabold text-[#1D1A1C]">
                        Real-time GPS Tracking
                      </p>
                      <p className="text-[11px] text-[#5C5156]">
                        Shareable live route link after boarding
                      </p>
                    </div>
                  </div>
                </>
              )}

              {photoTab === "seats" && (
                <>
                  <div className="rounded-2xl bg-[#FFF8EE] border border-[#EAD8B6] p-4 space-y-1.5">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#B86800]">
                      Berth &amp; Seat Spec
                    </p>
                    <p className="text-sm font-extrabold text-[#1D1A1C]">{trip.seatType}</p>
                    <p className="text-xs text-[#5C5156]">
                      Ergonomic cushioning, reading lamp, and dedicated charging port per berth.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#FFF8EE] border border-[#EAD8B6] p-4 space-y-1.5">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#B86800]">
                      Cabin Configuration
                    </p>
                    <p className="text-sm font-extrabold text-[#1D1A1C]">{trip.layout} Deck</p>
                    <p className="text-xs text-[#5C5156]">
                      Single &amp; double berths with privacy curtains and overhead luggage rack.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#FFF8EE] border border-[#EAD8B6] p-4 space-y-1.5">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#B86800]">
                      Ladies Seat Protection
                    </p>
                    <p className="text-sm font-extrabold text-[#1D1A1C]">Dedicated Pink Berths</p>
                    <p className="text-xs text-[#5C5156]">
                      Adjacent seats are reserved for solo women travelers where marked.
                    </p>
                  </div>
                </>
              )}

              {photoTab === "amenities" && (
                <div className="md:col-span-3 rounded-2xl bg-[#FFF8EE] border border-[#EAD8B6] p-4">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#8A7F83] mb-3">
                    Included Onboard Amenities
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(trip.amenities.length > 0
                      ? trip.amenities
                      : ["AC Climate Control", "Charging Point", "Reading Light", "Water Bottle", "Live GPS"])
                      .map((amenity) => (
                        <span
                          key={amenity}
                          className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#EAD8B6] px-3 py-1.5 text-xs font-bold text-[#1D1A1C]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#F39419]" />
                          {amenity}
                        </span>
                      ))}
                  </div>
                </div>
              )}

              {photoTab === "safety" && (
                <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    {
                      title: "Verified Crew & SOS",
                      desc: "Background-verified drivers with 24/7 UrRoute concierge escalation.",
                    },
                    {
                      title: "CCTV & Speed Governor",
                      desc: "Aisle surveillance and highway speed telemetry monitored continuously.",
                    },
                    {
                      title: "Sanitized Every Trip",
                      desc: "Fresh linen & cabin sanitization before each scheduled departure.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl bg-[#FFF8EE] border border-[#EAD8B6] p-4 space-y-1"
                    >
                      <p className="text-xs font-extrabold text-[#1D1A1C] flex items-center gap-1.5">
                        <ShieldCheck className="h-4 w-4 text-emerald-600" />
                        {item.title}
                      </p>
                      <p className="text-xs text-[#5C5156]">{item.desc}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Highlights 2x2 Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
              <div className="rounded-2xl border border-[#EAD8B6]/80 bg-stone-50/70 p-3.5">
                <p className="text-sm font-extrabold text-[#1D1A1C]">93% On Time</p>
                <p className="text-[11px] text-[#8A7F83]">Based on live GPS tracking</p>
              </div>
              <div className="rounded-2xl border border-[#EAD8B6]/80 bg-stone-50/70 p-3.5">
                <p className="text-sm font-extrabold text-[#1D1A1C]">
                  {avgRating.toFixed(1)} / 5 Comfort
                </p>
                <p className="text-[11px] text-[#8A7F83]">Verified passenger score</p>
              </div>
              <div className="rounded-2xl border border-[#EAD8B6]/80 bg-stone-50/70 p-3.5">
                <p className="text-sm font-extrabold text-[#1D1A1C]">
                  {trip.amenities.length || 5}+ Amenities
                </p>
                <p className="text-[11px] text-[#8A7F83]">AC, Charging, GPS &amp; more</p>
              </div>
              <div className="rounded-2xl border border-[#EAD8B6]/80 bg-stone-50/70 p-3.5">
                <p className="text-sm font-extrabold text-[#1D1A1C]">Women&apos;s Choice</p>
                <p className="text-[11px] text-[#8A7F83]">Dedicated pink berth locks</p>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 2: ROUTE & CANCELLATION POLICY ───────────────────────────── */}
        {activeTab === "policy" && (
          <div className="space-y-6">
            {/* Bus Route Chain */}
            <div className="rounded-2xl bg-[#FFF8EE] border border-[#EAD8B6] p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#B86800]">
                  Corridor Route Sequence
                </p>
                {trip.route.distanceKm && (
                  <span className="text-xs font-bold text-[#5C5156]">
                    ~{trip.route.distanceKm} km total
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm font-semibold text-[#1D1A1C] leading-relaxed">
                {routeChain.map((stop, idx) => (
                  <span key={`${stop}-${idx}`}>
                    <span
                      className={cn(
                        idx === 0 || idx === routeChain.length - 1
                          ? "font-extrabold text-[#1D1A1C] underline decoration-[#F39419] decoration-2 underline-offset-4"
                          : "text-[#5C5156]",
                      )}
                    >
                      {stop}
                    </span>
                    {idx < routeChain.length - 1 && (
                      <span className="mx-1.5 text-[#F39419] font-bold">→</span>
                    )}
                  </span>
                ))}
              </p>
            </div>

            {/* Cancellation Policy Table */}
            <div className="space-y-2.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#1D1A1C]">
                Cancellation &amp; Refund Policy
              </p>
              <div className="overflow-x-auto rounded-2xl border border-[#EAD8B6]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#FFF8EE] text-[#5C5156] border-b border-[#EAD8B6]">
                    <tr>
                      <th className="px-4 py-3 font-extrabold">Time Before Travel</th>
                      <th className="px-4 py-3 font-extrabold">Standard Cancellation</th>
                      <th className="px-4 py-3 font-extrabold text-emerald-700">
                        With Free Cancellation
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAD8B6]/60 bg-white">
                    {cancellationWindows.map((row) => (
                      <tr key={row.window}>
                        <td className="px-4 py-3 font-semibold text-[#1D1A1C]">{row.window}</td>
                        <td className="px-4 py-3 font-bold text-[#5C5156]">{row.standard}</td>
                        <td className="px-4 py-3 font-extrabold text-emerald-700">
                          {row.protected}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[11px] text-[#8A7F83]">
                * Cancellation refunds are computed per seat on the net fare paid and credited to your UrRoute wallet or original payment method.
              </p>
            </div>
          </div>
        )}

        {/* ── TAB 3: BOARDING & DROPPING POINTS ────────────────────────────── */}
        {activeTab === "points" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Boarding Points */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#1D1A1C] flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#F39419]" />
                    Boarding Points
                  </p>
                  <p className="text-[11px] text-[#8A7F83]">{trip.route.origin}</p>
                </div>
                <span className="rounded-full bg-[#FFF8EE] border border-[#EAD8B6] px-2.5 py-0.5 text-[10px] font-extrabold text-[#B86800]">
                  {boardingPoints.length} stops
                </span>
              </div>

              {boardingPoints.length === 0 ? (
                <p className="rounded-2xl bg-[#FFF8EE] border border-[#EAD8B6] p-4 text-xs text-[#5C5156]">
                  Main boarding at {trip.route.origin} terminal 15 mins prior to departure.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {visibleBoarding.map((pt, idx) => (
                    <div
                      key={`${pt.name}-${idx}`}
                      className="flex items-start gap-3 rounded-2xl border border-[#EAD8B6]/80 bg-[#FFF8EE]/60 p-3"
                    >
                      <div className="flex items-center gap-1 text-xs font-extrabold text-[#1D1A1C] min-w-[54px] pt-0.5">
                        <Clock className="h-3 w-3 text-[#F39419] shrink-0" />
                        <span>{pt.time ?? "--:--"}</span>
                      </div>
                      <div className="border-l-2 border-[#F39419]/40 pl-3">
                        <p className="text-xs font-extrabold text-[#1D1A1C]">{pt.name}</p>
                        {pt.landmark && (
                          <p className="text-[11px] text-[#5C5156]">{pt.landmark}</p>
                        )}
                      </div>
                    </div>
                  ))}
                  {boardingPoints.length > 3 && (
                    <button
                      type="button"
                      onClick={() => setShowAllBoarding((v) => !v)}
                      className="w-full rounded-xl bg-[#FFF3E0] py-2 text-xs font-extrabold text-[#B86800] hover:bg-[#F39419]/20 transition-colors"
                    >
                      {showAllBoarding
                        ? "Show fewer boarding points"
                        : `View all ${boardingPoints.length} boarding points`}
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Dropping Points */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#1D1A1C] flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                    Dropping Points
                  </p>
                  <p className="text-[11px] text-[#8A7F83]">{trip.route.destination}</p>
                </div>
                <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-700">
                  {droppingPoints.length} stops
                </span>
              </div>

              {droppingPoints.length === 0 ? (
                <p className="rounded-2xl bg-[#FFF8EE] border border-[#EAD8B6] p-4 text-xs text-[#5C5156]">
                  Main drop-off at {trip.route.destination} central bus stand.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {visibleDropping.map((pt, idx) => (
                    <div
                      key={`${pt.name}-${idx}`}
                      className="flex items-start gap-3 rounded-2xl border border-[#EAD8B6]/80 bg-[#FFF8EE]/60 p-3"
                    >
                      <div className="flex items-center gap-1 text-xs font-extrabold text-[#1D1A1C] min-w-[54px] pt-0.5">
                        <Clock className="h-3 w-3 text-emerald-600 shrink-0" />
                        <span>{pt.time ?? "--:--"}</span>
                      </div>
                      <div className="border-l-2 border-emerald-500/40 pl-3">
                        <p className="text-xs font-extrabold text-[#1D1A1C]">{pt.name}</p>
                        {pt.landmark && (
                          <p className="text-[11px] text-[#5C5156]">{pt.landmark}</p>
                        )}
                      </div>
                    </div>
                  ))}
                  {droppingPoints.length > 3 && (
                    <button
                      type="button"
                      onClick={() => setShowAllDropping((v) => !v)}
                      className="w-full rounded-xl bg-emerald-50 py-2 text-xs font-extrabold text-emerald-700 hover:bg-emerald-100 transition-colors"
                    >
                      {showAllDropping
                        ? "Show fewer dropping points"
                        : `View all ${droppingPoints.length} dropping points`}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── TAB 4: RATINGS & PASSENGER FEEDBACK ──────────────────────────── */}
        {activeTab === "reviews" && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              {/* Overall score */}
              <div className="md:col-span-4 rounded-2xl bg-[#1D1A1C] text-white p-5 flex flex-col items-center justify-center text-center">
                <div className="inline-flex items-center gap-1.5 text-3xl font-black text-[#F6B21A]">
                  <Star className="h-7 w-7 fill-[#F6B21A] text-[#F6B21A]" />
                  <span>{avgRating.toFixed(1)}</span>
                </div>
                <p className="text-xs font-bold text-white/75 mt-1">
                  {totalRatings > 0
                    ? `${totalRatings} verified ratings`
                    : "Verified operator score"}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-3 py-1 text-[10px] font-extrabold text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" /> Real Feedback from Travellers
                </span>
              </div>

              {/* 5★ - 1★ Distribution Bars */}
              <div className="md:col-span-8 space-y-2">
                {([5, 4, 3, 2, 1] as const).map((star) => {
                  const count = dist[star] ?? 0;
                  const pct = totalRatings > 0 ? Math.round((count / totalRatings) * 100) : 0;
                  return (
                    <div key={star} className="flex items-center gap-3 text-xs">
                      <span className="w-8 font-extrabold text-[#1D1A1C] flex items-center gap-0.5">
                        {star}★
                      </span>
                      <div className="flex-1 h-2.5 rounded-full bg-stone-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#F39419] transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="w-10 text-right font-bold text-[#8A7F83]">{pct}%</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Loved by travelers tags */}
            <div className="space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#1D1A1C] flex items-center gap-1.5">
                <ThumbsUp className="h-3.5 w-3.5 text-[#F39419]" />
                Loved by Travelers
              </p>
              <div className="flex flex-wrap gap-2">
                {TRAVELER_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Recent Reviews List */}
            <div className="space-y-2.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#1D1A1C]">
                Recent Passenger Feedback
              </p>
              {recentReviews.length === 0 ? (
                <div className="rounded-2xl bg-[#FFF8EE] border border-[#EAD8B6] p-4 text-xs text-[#5C5156]">
                  No written passenger reviews yet for {trip.operator.name}. Complete your ride to leave the first verified review!
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {recentReviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-2xl border border-[#EAD8B6] bg-[#FFF8EE]/50 p-4 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-[#1D1A1C]">
                          {rev.authorName}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#1D1A1C] px-2 py-0.5 text-[10px] font-extrabold text-[#F6B21A]">
                          {rev.rating}.0 ★
                        </span>
                      </div>
                      {rev.comment && (
                        <p className="text-xs text-[#5C5156] leading-relaxed">
                          &ldquo;{rev.comment}&rdquo;
                        </p>
                      )}
                      <p className="text-[10px] text-[#8A7F83]">
                        {new Date(rev.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
