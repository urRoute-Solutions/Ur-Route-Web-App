import { requireRole } from "@/lib/auth/session";
import { userRepository } from "@/repositories/user.repository";
import { bookingRepository } from "@/repositories/booking.repository";
import { rewardProgressRepository } from "@/repositories/reward-progress.repository";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Bus, Gift, Search, TrendingUp, Ticket, Users, Wallet, Star } from "lucide-react";
import { AnimatedRouteMapBg } from "@/components/ui/animated-route-map-bg";

// Updated badge colors to match the refined palette (Slate, Blue, Purple, Orange)
const LEVEL_META: Record<string, { label: string; next: string; max: number; bar: string; badge: string }> = {
  LEVEL_1: { label: "Welcome", next: "Stay",     max: 4,  bar: "bg-slate-400", badge: "bg-slate-100 text-slate-600 border border-slate-200" },
  LEVEL_2: { label: "Stay",    next: "Loyalty",  max: 8,  bar: "bg-blue-500",  badge: "bg-blue-50 text-blue-600 border border-blue-200" },
  LEVEL_3: { label: "Loyalty", next: "Champion", max: 12, bar: "bg-purple-500",badge: "bg-purple-50 text-purple-600 border border-purple-200" },
  LEVEL_4: { label: "Champion",next: "Champion", max: 12, bar: "bg-[#F6B21A]", badge: "bg-[#FFF8EE] text-[#E68A00] border border-[#F6B21A]/40" },
};

function statusVariant(status: string): "default" | "destructive" | "secondary" | "outline" {
  if (status === "CONFIRMED") return "default";
  if (status === "CANCELLED") return "destructive";
  return "secondary";
}

function greetingPart() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

export default async function DashboardPage() {
  const principal = await requireRole("TRAVELER");

  const [user, [bookings, totalBookings], allProgress, favoriteRoutes] = await Promise.all([
    userRepository.findById(principal.userId),
    bookingRepository.listByUser(principal.userId, { page: 1, pageSize: 5 }),
    rewardProgressRepository.listByUser(principal.userId),
    prisma.favoriteRoute.findMany({
      where: { userId: principal.userId },
      orderBy: { createdAt: "desc" },
      take: 6,
    }),
  ]);

  const activeProgress = allProgress.filter((p) => p.status === "ACTIVE");
  const totalTrips = activeProgress.reduce((s, p) => s + p.completedTrips, 0);
  const firstName = user?.fullName?.split(" ")[0] ?? "there";
  const walletBalance = (user as { walletBalanceMinor?: number })?.walletBalanceMinor ?? 0;

  return (
    <div className="min-h-screen pb-24">
      {/* ── Greeting banner (Home Page Espresso & Amber Theme) ──────────────────────────────────── */}
      <div className="container pt-6 sm:pt-8">
        <div
          className="relative overflow-hidden rounded-3xl px-6 py-8 sm:px-10 sm:py-11 shadow-[0_20px_50px_-15px_rgba(29,26,28,0.3)] border border-[#F39419]/25"
          style={{
            background:
              "linear-gradient(135deg, #1D1A1C 0%, #2A2224 55%, #3B2B23 100%)",
          }}
        >
          {/* Top golden hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#F39419]/75 to-transparent"
          />

          {/* Warm ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 right-10 h-64 w-64 rounded-full opacity-20 blur-3xl"
            style={{ background: "radial-gradient(circle, #F39419 0%, transparent 70%)" }}
          />

          {/* Animated map & moving bus setup */}
          <AnimatedRouteMapBg />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#F6B21A] mb-3">
                {greetingPart()}
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight text-white">
                Welcome, <span className="text-[#F6B21A]">{firstName}</span>
              </h1>
              <p className="text-[#F7D9C6]/75 text-xs sm:text-sm font-medium mt-2.5 max-w-md leading-relaxed">
                {totalBookings > 0
                  ? `You have ${totalBookings} booking${totalBookings !== 1 ? "s" : ""} securely logged in your account.`
                  : "Start your first rewarding journey today and unlock lifetime operator discounts."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              {walletBalance > 0 && (
                <div className="flex items-center gap-3 bg-white/10 border border-white/15 rounded-2xl px-4 py-2.5 backdrop-blur-md">
                  <div className="w-9 h-9 rounded-full bg-[#F39419]/20 flex items-center justify-center">
                    <Wallet className="h-4.5 w-4.5 text-[#F6B21A]" />
                  </div>
                  <div>
                    <p className="text-[9px] text-white/60 uppercase tracking-widest font-bold">Wallet</p>
                    <p className="text-base font-extrabold text-white">₹{(walletBalance / 100).toFixed(0)}</p>
                  </div>
                </div>
              )}

              <Link href="/search">
                <Button className="h-12 px-7 font-extrabold rounded-full bg-[#F39419] hover:bg-[#F6B21A] text-[#1D1A1C] shadow-lg hover:shadow-xl transition-all hover:scale-[1.03] flex items-center gap-2.5">
                  <Search className="h-4 w-4" />
                  <span>Search Buses</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container pt-8 sm:pt-10 space-y-10 sm:space-y-12">
        {/* ── Stats strip ──────────────────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
          {[
            { icon: Ticket, label: "Total Bookings", value: totalBookings, color: "text-[#1D1A1C]", bg: "bg-[#FFF4E0]" },
            { icon: Bus, label: "Trips Completed", value: totalTrips, color: "text-[#E68A00]", bg: "bg-[#F39419]/15" },
            { icon: Users, label: "Operators Ridden", value: allProgress.length, color: "text-emerald-700", bg: "bg-emerald-50" },
            { icon: Gift, label: "Reward Tiers", value: activeProgress.length, color: "text-[#B86800]", bg: "bg-amber-50" },
          ].map(({ icon: Icon, label, value, color, bg }) => (
            <div
              key={label}
              className="bg-white/95 backdrop-blur-md rounded-3xl p-5 sm:p-6 flex flex-col items-start gap-3.5 transition-all hover:-translate-y-1 hover:shadow-md border border-[#1D1A1C]/8 shadow-xs"
            >
              <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${bg} ${color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#1D1A1C] leading-none mb-1.5">{value}</p>
                <p className="text-[10px] sm:text-[11px] font-bold text-[#8A7F83] uppercase tracking-widest leading-tight">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Favourite routes ─────────────────────────────────── */}
        {favoriteRoutes.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-5 px-1">
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#1D1A1C] font-normal flex items-center gap-2.5">
                <Star className="h-5 w-5 fill-[#F39419] text-[#F39419]" />
                <span>Favourite Routes</span>
              </h2>
              <Link href="/search" className="text-xs sm:text-sm hover:underline flex items-center gap-1.5 font-bold text-[#B86800] hover:text-[#1D1A1C] transition-colors">
                Search all <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {favoriteRoutes.map((r) => {
                const today = new Date().toISOString().slice(0, 10);
                return (
                  <Link
                    key={r.id}
                    href={`/search?origin=${encodeURIComponent(r.origin)}&destination=${encodeURIComponent(r.destination)}&date=${today}`}
                    className="bg-white/95 backdrop-blur-md group rounded-2xl p-5 flex items-center gap-4 transition-all hover:-translate-y-1 hover:shadow-md border border-[#1D1A1C]/8 shadow-2xs"
                  >
                    <div className="shrink-0 w-10 h-10 rounded-full bg-[#FFF8EE] border border-[#F39419]/25 flex items-center justify-center">
                      <Star className="h-4 w-4 text-[#F39419] fill-transparent group-hover:fill-[#F39419] transition-all" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-[#1D1A1C] truncate">{r.origin}</p>
                      <p className="text-xs font-semibold text-[#5C5156] truncate flex items-center gap-1 mt-0.5">
                        <ArrowRight className="h-3 w-3 shrink-0 text-[#F39419]" /> {r.destination}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* ── Loyalty progress ─────────────────────────────────── */}
        {activeProgress.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-5 px-1">
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#1D1A1C] font-normal flex items-center gap-2.5">
                <Gift className="h-5 w-5 text-[#F39419]" />
                <span>Loyalty Progress</span>
              </h2>
              <Link href="/rewards" className="text-xs sm:text-sm hover:underline flex items-center gap-1.5 font-bold text-[#B86800] hover:text-[#1D1A1C] transition-colors">
                View all <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {activeProgress.map((p) => {
                const meta = LEVEL_META[p.currentLevel];
                const pct = meta ? Math.min(100, (p.completedTrips / meta.max) * 100) : 0;
                return (
                  <div key={p.operatorId} className="bg-white/95 backdrop-blur-md rounded-3xl p-6 space-y-4 transition-shadow hover:shadow-md border border-[#1D1A1C]/8 shadow-xs">
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full ${meta?.badge ?? "bg-stone-100 text-stone-600"}`}>
                        {meta?.label ?? p.currentLevel}
                      </span>
                      <span className="text-xs font-bold text-[#5C5156]">{p.completedTrips} / {meta?.max ?? "?"} trips</span>
                    </div>

                    <div className="w-full bg-[#FFF8EE] rounded-full h-2.5 overflow-hidden ring-1 ring-inset ring-[#1D1A1C]/5">
                      <div className={`h-full rounded-full transition-all duration-1000 ${meta?.bar ?? "bg-stone-400"}`} style={{ width: `${pct}%` }} />
                    </div>

                    <p className="text-xs font-semibold text-[#8A7F83]">
                      {meta && p.currentLevel !== "LEVEL_4"
                        ? `${Math.max(0, meta.max - p.completedTrips)} more trips to unlock ${meta.next} tier.`
                        : "Champion — you're at the top tier!"}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ── CTA if no loyalty progress ───────────────────────── */}
        {allProgress.length === 0 && (
          <div className="bg-white/95 backdrop-blur-md border-2 border-dashed border-[#EAD8B6] rounded-3xl p-10 sm:p-12 text-center flex flex-col items-center shadow-xs">
            <div className="w-16 h-16 rounded-3xl bg-[#FFF8EE] border border-[#F39419]/30 flex items-center justify-center mb-5">
              <Bus className="h-7 w-7 text-[#F39419]" />
            </div>
            <p className="font-editorial text-2xl sm:text-3xl text-[#1D1A1C]">Start your first journey</p>
            <p className="text-xs sm:text-sm font-medium text-[#5C5156] mt-2.5 mb-7 max-w-sm leading-relaxed">
              Book a bus on UrRoute and start earning lifetime loyalty rewards for your future trips.
            </p>
            <Link href="/search">
              <Button className="h-12 px-8 font-extrabold rounded-full bg-[#1D1A1C] hover:bg-[#F39419] text-white hover:text-[#1D1A1C] shadow-lg transition-all hover:scale-[1.03]">
                Search Buses Now
              </Button>
            </Link>
          </div>
        )}

        {/* ── Recent bookings ───────────────────────────────────── */}
        <section>
          <div className="flex items-center justify-between mb-5 px-1">
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#1D1A1C] font-normal flex items-center gap-2.5">
              <TrendingUp className="h-5 w-5 text-emerald-600" />
              <span>Recent Bookings</span>
            </h2>
            <Link href="/bookings" className="text-xs sm:text-sm hover:underline flex items-center gap-1.5 font-bold text-[#B86800] hover:text-[#1D1A1C] transition-colors">
              All bookings <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {bookings.length === 0 ? (
            <p className="text-sm font-bold text-[#8A7F83] text-center py-10 bg-white/95 rounded-3xl border border-[#1D1A1C]/8 shadow-2xs">
              No bookings yet. Look for your first ride!
            </p>
          ) : (
            <div className="bg-white/95 backdrop-blur-md rounded-3xl overflow-hidden border border-[#1D1A1C]/8 shadow-xs">
              {bookings.map((b, idx) => (
                <Link
                  key={b.id}
                  href={`/bookings/${b.id}`}
                  className={`flex flex-col sm:flex-row sm:items-center justify-between px-5 sm:px-6 py-5 hover:bg-[#FFF8EE]/70 transition-colors cursor-pointer group ${
                    idx !== bookings.length - 1 ? "border-b border-stone-100" : ""
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-11 h-11 rounded-2xl bg-[#FFF4E0] flex items-center justify-center shrink-0">
                      <Bus className="h-5 w-5 text-[#E68A00]" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono font-bold text-[#1D1A1C] text-sm">{b.pnr}</p>
                      <p className="text-xs font-semibold text-[#5C5156] mt-0.5 truncate">
                        {new Date(b.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric", month: "short", year: "numeric"
                        })} <span className="opacity-50 mx-1">•</span> {b.passengerCount} passenger{b.passengerCount !== 1 && "s"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5 mt-4 sm:mt-0 shrink-0">
                    <div className="text-left sm:text-right">
                      <p className="font-extrabold text-lg text-[#1D1A1C]">₹{(b.totalFareMinor / 100).toFixed(0)}</p>
                    </div>
                    <Badge variant={statusVariant(b.status)} className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1">
                      {b.status}
                    </Badge>
                    <ArrowRight className="h-4 w-4 text-stone-300 group-hover:text-[#F39419] transition-colors hidden sm:block" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
