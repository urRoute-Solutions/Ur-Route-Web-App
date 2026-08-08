"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Building2, Search, MapPin, ArrowRight, BookOpen, Bus, Hash, Phone, Mail, Activity } from "lucide-react";

interface LookupResult {
  operator: {
    id: string;
    name: string;
    slug: string;
    urid: string;
    contactEmail: string;
    contactPhone: string | null;
    city: string | null;
    status: string;
    rating: number;
  };
  stats: { routes: number; trips: number; bookings: number };
  recentRoutes: { id: string; origin: string; destination: string; isActive: boolean }[];
  recentBookings: { id: string; pnr: string; status: string; totalFareMinor: number; createdAt: string }[];
}

const STATUS_COLOR: Record<string, string> = {
  ACTIVE: "bg-emerald-50 text-emerald-700 border-emerald-200",
  PENDING: "bg-[#F6B21A]/10 text-[#08254B] border-[#F6B21A]/30",
  SUSPENDED: "bg-red-50 text-red-700 border-red-200",
};

export default function AgentOperatorLookupPage() {
  const [urid, setUrid] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<LookupResult | null>(null);

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = urid.trim().toUpperCase();
    if (!trimmed) return;
    setLoading(true);
    setError(null);
    setResult(null);
    const res = await fetch(`/api/agent/operators/lookup?urid=${encodeURIComponent(trimmed)}`);
    const json = await res.json();
    setLoading(false);
    if (res.ok) {
      setResult(json.data);
    } else {
      setError(json.error?.message ?? "Operator not found");
    }
  }

  return (
    <div className="min-h-screen bg-[#FFF8EE] pb-24">
      {/* ── Premium High-End Header ── */}
      <div className="bg-[#08254B] shadow-2xl relative z-10 pt-10 pb-32 rounded-b-[3rem] border-b border-[#EAD8B6]/20">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        
        <div className="container px-6 sm:px-10 max-w-5xl mx-auto relative z-10">
          <div className="flex flex-col md:items-center text-center">
            <p className="text-[#F6B21A] text-xs font-black uppercase tracking-widest mb-3 flex items-center justify-center gap-2">
              <Building2 className="h-4 w-4" /> Agent Operations
            </p>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-4 leading-none">Operator Lookup</h1>
            <p className="text-white/70 text-base md:text-lg font-medium max-w-2xl mx-auto">
              Scan any transport operator's URID to investigate their health, stats, and recent activity.
            </p>
          </div>
        </div>
      </div>

      <div className="container px-6 sm:px-10 -mt-20 relative z-20 max-w-5xl mx-auto space-y-10">
        
        {/* Floating Search Bar */}
        <div className="bg-white rounded-[2rem] p-4 sm:p-6 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-[#EAD8B6]/60">
           <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Hash className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                value={urid}
                onChange={(e) => setUrid(e.target.value.toUpperCase())}
                placeholder="Enter URID (e.g. OPR-STBKNTY)"
                maxLength={11}
                className="w-full h-14 rounded-xl border border-gray-200 bg-gray-50/50 pl-14 pr-4 font-mono tracking-widest text-[#08254B] text-lg font-bold placeholder:text-gray-300 placeholder:tracking-normal placeholder:font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F6B21A] focus:border-transparent transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !urid.trim()}
              className="flex items-center justify-center gap-2 h-14 rounded-xl bg-[#08254B] px-8 font-black uppercase tracking-widest text-white hover:bg-[#08254B]/90 transition-all shadow-[0_4px_20px_-5px_rgba(8,37,75,0.4)] disabled:opacity-50 min-w-[200px]"
            >
              {loading ? <Activity className="h-5 w-5 animate-spin" /> : <Search className="h-5 w-5" />}
              {loading ? "Scanning..." : "Look Up"}
            </button>
          </form>
        </div>

        {error && (
          <div className="rounded-[2.5rem] border-2 border-dashed border-[#EAD8B6] bg-white py-24 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <Building2 className="mx-auto h-16 w-16 text-[#F6B21A]/30 mb-6" />
            <p className="font-black text-3xl text-[#08254B]">No operator found</p>
            <p className="mt-3 text-sm font-bold text-gray-500 max-w-sm mx-auto">{error}</p>
          </div>
        )}

        {result && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
            {/* Identity */}
            <div className="rounded-[2rem] border border-[#EAD8B6]/60 bg-white p-8 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-[#08254B]" />
              
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pl-4">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h2 className="text-3xl font-black text-[#08254B] tracking-tight">{result.operator.name}</h2>
                    <span className={cn("inline-flex items-center rounded border px-3 py-1 text-[10px] font-black uppercase tracking-widest", STATUS_COLOR[result.operator.status] ?? "bg-gray-100 text-gray-500 border-gray-200")}>
                      {result.operator.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-sm font-bold text-gray-500 mb-6">
                    <span className="flex items-center gap-1.5 bg-gray-50 px-2.5 py-1 rounded-md border border-gray-100">
                      ID: <span className="font-mono text-[#08254B]">{result.operator.urid}</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      Slug: {result.operator.slug}
                    </span>
                  </div>
                  
                  <div className="grid sm:grid-cols-3 gap-6">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#F6B21A]/10 flex items-center justify-center shrink-0">
                        <Mail className="h-4 w-4 text-[#F6B21A]" />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Email Address</p>
                        <p className="font-semibold text-[#08254B] break-all">{result.operator.contactEmail}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#F6B21A]/10 flex items-center justify-center shrink-0">
                        <Phone className="h-4 w-4 text-[#F6B21A]" />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Phone</p>
                        <p className="font-semibold text-[#08254B]">{result.operator.contactPhone || "—"}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#F6B21A]/10 flex items-center justify-center shrink-0">
                        <MapPin className="h-4 w-4 text-[#F6B21A]" />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Headquarters</p>
                        <p className="font-semibold text-[#08254B]">{result.operator.city || "—"}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="shrink-0 text-center bg-gray-50 rounded-2xl p-4 min-w-[120px] border border-gray-100">
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Rating</p>
                  <p className="text-4xl font-black text-[#F6B21A]">
                    {result.operator.rating.toFixed(1)}<span className="text-xl text-gray-300">/5</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { label: "Active Routes", value: result.stats.routes, icon: MapPin, color: "text-[#08254B]", bg: "bg-[#08254B]/5" },
                { label: "Completed Trips", value: result.stats.trips, icon: Bus, color: "text-blue-600", bg: "bg-blue-50 border border-blue-100" },
                { label: "Total Bookings", value: result.stats.bookings, icon: BookOpen, color: "text-emerald-700", bg: "bg-emerald-50 border border-emerald-100" },
              ].map((s) => (
                <div key={s.label} className="rounded-[1.5rem] bg-white border border-[#EAD8B6]/60 p-6 shadow-xl transform hover:-translate-y-1 transition-all duration-300 relative group overflow-hidden flex items-center gap-5">
                  <div className={cn("absolute bottom-0 left-0 right-0 h-1 transition-all duration-300 opacity-50 group-hover:opacity-100", s.bg)} />
                  <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shrink-0", s.bg)}>
                     <s.icon className={cn("h-6 w-6", s.color)} />
                  </div>
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-widest text-[#08254B]/60 mb-0.5">{s.label}</p>
                    <p className={cn("text-3xl font-black tracking-tight", s.color)}>{s.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Recent routes */}
              <div>
                <h3 className="text-lg font-black text-[#08254B] uppercase tracking-widest pl-2 mb-4 flex items-center gap-2">
                   <MapPin className="h-5 w-5 text-[#F6B21A]" />
                   Recent Routes
                </h3>
                {result.recentRoutes.length === 0 ? (
                  <div className="rounded-[1.5rem] border border-dashed border-[#EAD8B6] bg-white py-12 text-center text-sm font-bold text-gray-400">
                    No routes found.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {result.recentRoutes.map((r) => (
                      <div key={r.id} className="flex items-center justify-between rounded-[1rem] border border-[#EAD8B6]/60 bg-white p-4 shadow-sm hover:shadow-md transition-shadow">
                        <span className="flex items-center gap-3 text-base font-black text-[#08254B]">
                          {r.origin} <ArrowRight className="h-4 w-4 text-gray-300" /> {r.destination}
                        </span>
                        <span className={cn("rounded border px-2 py-0.5 text-[9px] font-black uppercase tracking-widest", r.isActive ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-gray-100 text-gray-500 border-gray-200")}>
                          {r.isActive ? "Active" : "Inactive"}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Recent bookings */}
              <div>
                <h3 className="text-lg font-black text-[#08254B] uppercase tracking-widest pl-2 mb-4 flex items-center gap-2">
                   <BookOpen className="h-5 w-5 text-[#F6B21A]" />
                   Recent Bookings
                </h3>
                {result.recentBookings.length === 0 ? (
                  <div className="rounded-[1.5rem] border border-dashed border-[#EAD8B6] bg-white py-12 text-center text-sm font-bold text-gray-400">
                    No bookings found.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {result.recentBookings.map((b) => (
                      <div
                        key={b.id}
                        className="flex items-center justify-between rounded-[1rem] border border-[#EAD8B6]/60 bg-white p-4 shadow-sm hover:shadow-md transition-shadow"
                      >
                        <span className="font-mono font-black text-[#08254B]">{b.pnr}</span>
                        <div className="text-right">
                          <p className="text-base font-black text-[#08254B]">₹{(b.totalFareMinor / 100).toFixed(0)}</p>
                          <p className="text-[9px] font-black uppercase tracking-widest text-gray-400">{b.status}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
