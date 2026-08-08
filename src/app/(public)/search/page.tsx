"use client";

import { Suspense } from "react";
import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Bus, ArrowRight, Star, ArrowLeftRight, SlidersHorizontal, X, Gift, Clock } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { TripSearchItem, TripOffer } from "@/usecases/trips/search-trips.usecase";

type SortKey = "price-asc" | "price-desc" | "duration";
type DepartureWindow = "morning" | "afternoon" | "evening" | "night";

const DEP_WINDOWS: { key: DepartureWindow; label: string; range: string }[] = [
  { key: "morning",   label: "Morning",   range: "6 – 12" },
  { key: "afternoon", label: "Afternoon", range: "12 – 18" },
  { key: "evening",   label: "Evening",   range: "18 – 22" },
  { key: "night",     label: "Night",     range: "22 – 6" },
];

function inWindow(iso: string, window: DepartureWindow) {
  const h = new Date(iso).getHours();
  if (window === "morning")   return h >= 6  && h < 12;
  if (window === "afternoon") return h >= 12 && h < 18;
  if (window === "evening")   return h >= 18 && h < 22;
  return h >= 22 || h < 6;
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
    <div ref={ref} className="relative flex-1 min-w-[150px]">
      <MapPin className={cn(
        "absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none",
        icon === "origin" ? "text-emerald-500" : "text-rose-500"
      )} />
      <Input
        placeholder={placeholder} value={value}
        onChange={(e) => { onChange(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        className="pl-10 h-14 rounded-2xl bg-white border-none shadow-[0_4px_15px_-5px_rgba(0,0,0,0.05)] focus-visible:ring-[#08254B] text-base font-bold text-[#08254B]" required autoComplete="off"
      />
      {open && suggestions.length > 0 && (
        <div className="absolute top-[calc(100%+8px)] left-0 right-0 z-50 bg-white border rounded-2xl shadow-2xl overflow-hidden" style={{ borderColor: "#EAD8B6" }}>
          {suggestions.map((place) => (
            <button key={place} type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => { onChange(place); setOpen(false); }}
              className={cn(
                "w-full flex items-center gap-3 px-5 py-3.5 text-sm font-semibold text-left transition-colors",
                value === place ? "bg-[#FFF8EE] text-[#08254B]" : "hover:bg-gray-50 text-gray-600 hover:text-[#08254B]"
              )}>
              <MapPin className="h-4 w-4 text-gray-400 shrink-0" />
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
  if (logoUrl) return <img src={logoUrl} alt={name} className="w-12 h-12 rounded-2xl object-contain bg-white shrink-0 shadow-sm" style={{ border: "1px solid #EAD8B6" }} />;
  const initials = name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
  return (
    <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-inner" style={{ backgroundColor: "#08254B" }}>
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
    <div className="flex items-center gap-1.5 text-sm font-black text-[#08254B] bg-[#F6B21A]/20 px-4 py-2 rounded-xl border border-[#F6B21A]/30">
      <Clock className="h-4 w-4 text-[#F6B21A]" /> On waitlist
    </div>
  );

  return (
    <Button variant="outline" size="lg" onClick={join} disabled={loading} className="font-black gap-2 px-6 h-12 rounded-xl hover:bg-[#FFF8EE] border-[#EAD8B6]">
      <Clock className="h-4 w-4" /> {loading ? "Joining..." : "Join Waitlist"}
    </Button>
  );
}

function TripCard({ trip }: { trip: TripSearchItem }) {
  const dep = new Date(trip.departureAt);
  const arr = new Date(trip.arrivalAt);
  const durMins = Math.round((arr.getTime() - dep.getTime()) / 60000);
  const hours = Math.floor(durMins / 60);
  const mins  = durMins % 60;
  const depStr = dep.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false });
  const arrStr = arr.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false });
  const amenities = Array.isArray(trip.amenities) ? (trip.amenities as string[]) : [];
  const seatsLeft  = trip.availableSeats;
  const seatsTotal = trip.totalSeats;
  const seatsPct   = Math.round((seatsLeft / seatsTotal) * 100);
  const seatsUrgent = seatsLeft <= 5;

  return (
    <div className="bg-white rounded-[2rem] overflow-hidden hover:shadow-xl transition-all group duration-300 relative" style={{ border: "1px solid #EAD8B6" }}>
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#F6B21A] via-[#F6B21A]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="p-6 md:p-8">
        <div className="flex items-start sm:items-center justify-between mb-6 flex-col sm:flex-row gap-4">
          <div className="flex items-center gap-4">
            <OperatorAvatar name={trip.operator.name} logoUrl={trip.operator.logoUrl} />
            <div>
              <p className="font-black text-lg text-[#08254B] leading-tight">{trip.operator.name}</p>
              <p className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mt-0.5">
                {trip.seatType === "SLEEPER" ? "AC Sleeper" : "AC Seater"} · {trip.layout} · {trip.busName}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 bg-[#FFF8EE] px-3.5 py-1.5 rounded-xl" style={{ border: "1px solid #EAD8B6" }}>
            <Star className="h-3.5 w-3.5 fill-[#F6B21A] text-[#F6B21A]" />
            <span className="text-xs font-black text-[#08254B]">{trip.operator.rating.toFixed(1)}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 md:gap-5 mb-6">
          <div className="text-left min-w-16 md:min-w-20 shrink-0">
            <p className="text-2xl md:text-3xl font-black tracking-tighter" style={{ color: "#08254B" }}>{depStr}</p>
            <p className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mt-1 truncate">{trip.route.origin}</p>
          </div>
          
          <div className="flex-1 flex flex-col items-center gap-1.5">
            <p className="text-xs font-black text-gray-400">{hours}h {mins}m</p>
            <div className="relative w-full flex items-center">
              <div className="h-px flex-1 bg-gray-200" />
              <div className="mx-2 w-7 h-7 rounded-full bg-white flex items-center justify-center shrink-0 z-10 shadow-sm" style={{ border: "1px solid #EAD8B6" }}>
                <Bus className="h-3.5 w-3.5" style={{ color: "#F6B21A" }} />
              </div>
              <div className="h-px flex-1 bg-gray-200" />
            </div>
            {trip.route.distanceKm && <p className="text-[10px] font-bold text-gray-400">{trip.route.distanceKm} km</p>}
          </div>
          
          <div className="text-right min-w-16 md:min-w-20 shrink-0">
            <p className="text-2xl md:text-3xl font-black tracking-tighter" style={{ color: "#08254B" }}>{arrStr}</p>
            <p className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mt-1 truncate">{trip.route.destination}</p>
          </div>
        </div>

        <div className="mb-4 bg-gray-50 rounded-xl p-3 border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className={cn("text-[11px] font-black uppercase tracking-widest",
              seatsUrgent ? "text-red-600" : seatsLeft <= 15 ? "text-amber-600" : "text-emerald-600"
            )}>
              {seatsUrgent ? `Hurray! Only ${seatsLeft} seat${seatsLeft !== 1 ? "s" : ""} left` : `${seatsLeft} available / ${seatsTotal} total`}
            </span>
            <span className="text-[11px] font-bold text-gray-400">{seatsPct}% Free</span>
          </div>
          <div className="h-2 rounded-full bg-white border border-gray-200 overflow-hidden relative">
            <div className={cn("absolute top-0 bottom-0 left-0 rounded-full transition-all duration-1000",
              seatsUrgent ? "bg-red-500" : seatsLeft <= 15 ? "bg-amber-400" : "bg-emerald-400"
            )} style={{ width: `${seatsPct}%` }} />
          </div>
        </div>

        {amenities.length > 0 && (
          <div className="flex items-center gap-2 mb-6 flex-wrap">
            {amenities.slice(0, 5).map((a) => (
              <span key={a} className="text-[10px] font-bold uppercase tracking-widest text-gray-500 px-3 py-1 rounded-lg bg-white shadow-sm" style={{ border: "1px solid #EAD8B6" }}>{a}</span>
            ))}
          </div>
        )}

        <div className="pt-6 mt-2 flex flex-col md:flex-row md:items-end justify-between gap-5" style={{ borderTop: "1px dashed #EAD8B6" }}>
          {/* Discount / Price Left Side */}
          <div className="space-y-4 flex-1">
            {trip.offers[0] && (
              <div className="relative overflow-hidden rounded-xl py-4 px-5 flex items-center justify-between gap-3 shadow-inner" style={{ backgroundColor: "#08254B", backgroundImage: "radial-gradient(#143666 1px, transparent 1px)", backgroundSize: "8px 8px" }}>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 translate-x-[-200%] animate-[shimmer_3s_infinite]" />
                <div>
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <Gift className="h-4 w-4" style={{ color: "#F6B21A" }} />
                    <p className="text-[11px] font-black uppercase tracking-widest shadow-sm" style={{ color: "#F6B21A" }}>UrRoute Loyalty Deal</p>
                  </div>
                  <p className="text-white font-black text-xl md:text-2xl leading-tight tracking-tight mt-1">
                    {trip.offers[0].discountType === "PERCENTAGE"
                      ? `${trip.offers[0].percentage}% OFF`
                      : `₹${((trip.offers[0].flatAmountMinor ?? 0) / 100).toFixed(0)} OFF`}
                  </p>
                  <p className="text-white/60 font-semibold text-[10px] mt-1.5 pr-2">
                    {trip.offers[0].title}
                    {trip.offers[0].maxCapMinor ? ` · up to ₹${(trip.offers[0].maxCapMinor / 100).toFixed(0)}` : ""}
                    {trip.offers[0].groupBonusPerHead > 0 ? ` · +${trip.offers[0].groupBonusPerHead}% per guest` : ""}
                  </p>
                </div>
                <div className="text-right shrink-0 border-l border-white/10 pl-5 py-1">
                  <p className="text-[#F6B21A]/70 text-[9px] font-black uppercase tracking-widest mb-1.5">To Unlock</p>
                  <div className="flex items-center justify-end gap-1.5">
                    {["L1","L2","L3","L4"].map((l, i) => (
                      <div key={l} className={`rounded-sm text-[9px] font-black px-1.5 py-0.5 ${i === 0 ? "bg-[#F6B21A] text-[#08254B]" : "bg-white/10 text-white/40"}`}>{l}</div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div>
              <div className="flex items-baseline gap-2">
                <p className="text-4xl font-black tracking-tighter" style={{ color: "#08254B" }}>₹{(trip.basePriceMinor / 100).toFixed(0)}</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">per seat</p>
              </div>
              <p className="text-[11px] font-semibold text-gray-400 mt-1">Base price before loyalty discounts applied</p>
            </div>
          </div>
          
          {/* CTA Right Side */}
          <div className="shrink-0 flex items-center justify-end mt-2 md:mt-0">
            {seatsLeft > 0 ? (
              <Link href={`/book/${trip.id}`} className="w-full md:w-auto">
                <Button className="w-full md:w-auto font-black gap-2 px-10 h-14 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all rounded-2xl text-base ring-4 ring-transparent hover:ring-[#F6B21A]/20" style={{ backgroundColor: "#F6B21A", color: "#08254B" }}>
                  Book Now <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            ) : (
              <WaitlistButton tripId={trip.id} />
            )}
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
  const [date, setDate]               = useState(searchParams.get("date") ?? new Date().toISOString().slice(0, 10));

  const [results, setResults]   = useState<TripSearchItem[]>([]);
  const [loading, setLoading]   = useState(false);
  const [searched, setSearched] = useState(false);
  const [places, setPlaces]     = useState<{ origins: string[]; destinations: string[] }>({ origins: [], destinations: [] });
  const [favoriteRoutes, setFavoriteRoutes] = useState<Set<string>>(new Set());
  const [sortKey, setSortKey]       = useState<SortKey>("price-asc");
  const [depWindows, setDepWindows] = useState<Set<DepartureWindow>>(new Set());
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
    const dt   = searchParams.get("date") ?? new Date().toISOString().slice(0, 10);
    if (org && dest) doSearch(org, dest, dt);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleSearch(e: React.FormEvent) { e.preventDefault(); doSearch(origin, destination, date, true); }
  function handleSwap() { setOrigin(destination); setDestination(origin); }
  function toggleWindow(w: DepartureWindow) {
    setDepWindows((prev) => { const next = new Set(prev); if (next.has(w)) next.delete(w); else next.add(w); return next; });
  }

  const filtered = useMemo(() => {
    let arr = [...results];
    if (depWindows.size > 0) arr = arr.filter((t) => [...depWindows].some((w) => inWindow(t.departureAt, w)));
    if (sortKey === "price-asc")  arr.sort((a, b) => a.basePriceMinor - b.basePriceMinor);
    if (sortKey === "price-desc") arr.sort((a, b) => b.basePriceMinor - a.basePriceMinor);
    if (sortKey === "duration") arr.sort((a, b) => (new Date(a.arrivalAt).getTime() - new Date(a.departureAt).getTime()) - (new Date(b.arrivalAt).getTime() - new Date(b.departureAt).getTime()));
    return arr;
  }, [results, sortKey, depWindows]);

  const allPlaces = useMemo(() => [...new Set([...places.origins, ...places.destinations])].sort(), [places]);
  const filterCount = depWindows.size + (sortKey !== "price-asc" ? 1 : 0);

  const FilterPanel = () => (
    <div className="space-y-8">
      <div>
        <p className="text-[10px] font-black uppercase tracking-widest text-[#08254B] mb-4">Sort by</p>
        <div className="space-y-2">
          {(["price-asc", "price-desc", "duration"] as SortKey[]).map((k) => (
            <label key={k} className="flex items-center gap-3 cursor-pointer text-sm font-bold text-gray-600 hover:text-[#08254B] transition-colors py-1">
              <input type="radio" name="sort" checked={sortKey === k} onChange={() => setSortKey(k)} className="w-4 h-4 accent-[#F6B21A]" />
              {{ "price-asc": "Price: Low to High", "price-desc": "Price: High to Low", duration: "Duration: Shortest" }[k]}
            </label>
          ))}
        </div>
      </div>
      <div>
        <p className="text-[10px] font-black uppercase tracking-widest text-[#08254B] mb-4">Departure Time</p>
        <div className="space-y-2">
          {DEP_WINDOWS.map(({ key, label, range }) => (
            <label key={key} className="flex items-center justify-between cursor-pointer text-sm font-bold text-gray-600 hover:text-[#08254B] transition-colors py-1 group">
              <div className="flex items-center gap-3">
                <input type="checkbox" checked={depWindows.has(key)} onChange={() => toggleWindow(key)} className="w-4 h-4 rounded-sm accent-[#F6B21A]" />
                <span>{label}</span>
              </div>
              <span className="text-gray-400 text-xs font-semibold">{range}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FFF8EE]">
      {/* Updated Header / Search Bar container */}
      <div className="bg-[#08254B] shadow-2xl border-b border-[#08254B] pb-8 pt-[104px] relative z-10">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        <div className="container relative z-10 px-4 md:px-8">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 items-center justify-center p-3 rounded-[2rem] bg-white/10 backdrop-blur-md shadow-xl border border-white/20">
            <PlaceInput value={origin} onChange={setOrigin} placeholder="From" places={allPlaces} icon="origin" />
            <button type="button" onClick={handleSwap}
              className="h-10 w-10 shrink-0 rounded-full border-2 border-[#143666] bg-[#08254B] flex items-center justify-center text-white hover:bg-[#F6B21A] hover:text-[#08254B] hover:border-[#F6B21A] transition-all shadow-md">
              <ArrowLeftRight className="h-4 w-4" />
            </button>
            <PlaceInput value={destination} onChange={setDestination} placeholder="To" places={allPlaces} icon="destination" />
            <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="h-14 rounded-2xl bg-white text-base font-bold text-[#08254B] w-full md:w-auto border-none shadow-[0_4px_15px_-5px_rgba(0,0,0,0.05)] focus-visible:ring-[#08254B]" required />
            <Button type="submit" disabled={loading} className="w-full md:w-auto h-14 px-8 rounded-2xl font-black text-[#08254B] shadow-lg hover:shadow-xl hover:scale-105 transition-all text-base flex-shrink-0" style={{ backgroundColor: "#F6B21A" }}>
              <Search className="h-5 w-5 mr-1" /> {loading ? "Searching…" : "Search"}
            </Button>
            
            <button type="button" onClick={() => setShowMobileFilters(!showMobileFilters)}
              className={cn("md:hidden h-14 w-full rounded-2xl border-2 flex items-center justify-center gap-2 font-black transition-all text-base",
                filterCount > 0 ? "border-[#F6B21A] text-[#F6B21A] bg-[#F6B21A]/10" : "border-white/20 text-white bg-transparent")}>
              <SlidersHorizontal className="h-5 w-5" /> Filters
              {filterCount > 0 && <span className="bg-[#F6B21A] text-[#08254B] rounded-full w-5 h-5 flex items-center justify-center ml-1">{filterCount}</span>}
            </button>
          </form>
        </div>
      </div>

      <div className="container py-10">
        <div className="flex gap-8 items-start">
          <aside className="hidden md:block w-72 shrink-0 sticky top-36">
            <div className="bg-white rounded-[2rem] p-8 shadow-sm hover:shadow-md transition-shadow" style={{ border: "1px solid #EAD8B6" }}>
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
                <p className="font-black text-xl text-[#08254B]">Filters</p>
                {filterCount > 0 && (
                  <button onClick={() => { setSortKey("price-asc"); setDepWindows(new Set()); }} className="text-[11px] font-bold uppercase tracking-widest text-[#F6B21A] hover:underline">
                    Clear all
                  </button>
                )}
              </div>
              <FilterPanel />
            </div>
          </aside>

          <div className="flex-1 min-w-0 space-y-6">
            {showMobileFilters && (
              <div className="md:hidden bg-white rounded-3xl p-6 shadow-xl mb-6" style={{ border: "1px solid #EAD8B6" }}>
                <div className="flex items-center justify-between mb-6">
                  <p className="font-black text-xl text-[#08254B]">Filters</p>
                  <button onClick={() => setShowMobileFilters(false)} className="text-gray-400 hover:text-[#08254B] p-2 bg-gray-50 rounded-full"><X className="h-4 w-4" /></button>
                </div>
                <FilterPanel />
              </div>
            )}

            {loading && (
              <div className="flex justify-center py-24">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center animate-bounce shadow-md" style={{ border: "1px solid #EAD8B6" }}>
                    <Bus className="h-8 w-8 text-[#F6B21A]" />
                  </div>
                  <span className="text-sm font-black text-[#08254B] uppercase tracking-widest animate-pulse">Finding best routes...</span>
                </div>
              </div>
            )}

            {!loading && !searched && (
              <div className="text-center py-32 space-y-4 bg-white rounded-[2.5rem] shadow-sm flex flex-col items-center justify-center" style={{ border: "1px dashed #EAD8B6" }}>
                <div className="w-20 h-20 bg-[#FFF8EE] rounded-3xl flex items-center justify-center">
                  <Bus className="h-10 w-10 text-[#F6B21A]/50" />
                </div>
                <div>
                  <p className="font-black text-3xl text-[#08254B] mb-2">Ready to roll?</p>
                  <p className="text-sm font-bold text-gray-500 max-w-sm mx-auto">Enter an origin, destination, and date above to see our incredibly rewarding bus routes.</p>
                </div>
              </div>
            )}

            {!loading && searched && results.length === 0 && (
              <div className="text-center py-32 space-y-4 bg-white rounded-[2.5rem] shadow-sm flex flex-col items-center justify-center" style={{ border: "1px dashed #EAD8B6" }}>
                <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center">
                  <Search className="h-10 w-10 text-gray-300" />
                </div>
                <div>
                  <p className="font-black text-3xl text-[#08254B] mb-2">No buses found</p>
                  <p className="text-sm font-bold text-gray-500 max-w-sm mx-auto">Looks like there are no buses for this route on the selected date. Try searching a different date!</p>
                </div>
              </div>
            )}

            {!loading && filtered.length > 0 && (
              <div className="flex items-center justify-between bg-white px-6 py-4 rounded-2xl shadow-sm mb-2" style={{ border: "1px solid #EAD8B6" }}>
                <div className="flex items-center gap-3">
                  <div className="bg-[#F6B21A] text-[#08254B] text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                    {filtered.length} Buses
                  </div>
                  {origin && destination && (
                    <FavoriteRouteButton origin={origin} destination={destination} favorites={favoriteRoutes} onToggle={handleFavToggle} />
                  )}
                </div>
                <p className="text-xs font-black uppercase tracking-widest text-[#08254B]">
                  {new Date(date + "T12:00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "long" })}
                </p>
              </div>
            )}

            {!loading && filtered.length > 0 && (
              <div className="space-y-6 pb-20">
                {filtered.map((trip) => (
                  <TripCard key={trip.id} trip={trip} />
                ))}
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
      <div className="flex justify-center items-center py-32 bg-[#FFF8EE] min-h-screen">
        <Bus className="h-8 w-8 animate-pulse text-[#F6B21A]" />
      </div>
    }>
      <SearchPageInner />
    </Suspense>
  );
}
