import { requireRole } from "@/lib/auth/session";
import { userRepository } from "@/repositories/user.repository";
import { bookingRepository } from "@/repositories/booking.repository";
import { rewardProgressRepository } from "@/repositories/reward-progress.repository";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Bus, Gift, Search, TrendingUp, Ticket, Users, Wallet, Star } from "lucide-react";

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
    <div className="min-h-screen bg-[#FFF8EE] pb-20">
      {/* ── Greeting banner ──────────────────────────────────── */}
      <div className="relative overflow-hidden" style={{ backgroundColor: "#08254B" }}>
        
        {/* Subtle background texture */}
        <div className="absolute inset-0 pointer-events-none opacity-5"
          style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
          
        <div className="container py-12 relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-white/60 text-sm font-bold uppercase tracking-widest mb-1">{greetingPart()}</p>
              <h1 className="text-4xl font-black tracking-tight text-white mt-1">
                {firstName}
              </h1>
              <p className="text-[#FDF4E6]/60 text-sm font-medium mt-2 max-w-sm">
                {totalBookings > 0
                  ? `Welcome back! You have ${totalBookings} booking${totalBookings !== 1 ? "s" : ""} securely logged in your account.`
                  : "Welcome! Start your first rewarding journey today."}
              </p>
            </div>
            
            <div className="flex items-center gap-4 shrink-0">
              {walletBalance > 0 && (
                <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-5 py-3 backdrop-blur-md">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <Wallet className="h-5 w-5 text-[#F6B21A]" />
                  </div>
                  <div>
                    <p className="text-[10px] text-white/50 uppercase tracking-widest font-bold">Wallet</p>
                    <p className="text-lg font-black text-white mt-0.5">₹{(walletBalance / 100).toFixed(0)}</p>
                  </div>
                </div>
              )}
              
              <Link href="/search">
                <Button className="h-14 px-8 font-black rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:scale-[1.03] flex items-center gap-3"
                  style={{ backgroundColor: "#F6B21A", color: "#08254B" }}>
                  <Search className="h-5 w-5" />
                  Search Buses
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container pt-10 space-y-12">
        {/* ── Stats strip ──────────────────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {[
            { icon: Ticket, label: "Total Bookings", value: totalBookings, color: "text-[#08254B]", bg: "bg-[#08254B]/10" },
            { icon: Bus, label: "Trips Completed", value: totalTrips, color: "text-[#F6B21A]", bg: "bg-[#F6B21A]/15" },
            { icon: Users, label: "Operators Ridden", value: allProgress.length, color: "text-[#2FA84F]", bg: "bg-[#2FA84F]/10" },
            { icon: Gift, label: "Reward Tiers", value: activeProgress.length, color: "text-[#E68A00]", bg: "bg-[#E68A00]/10" },
          ].map(({ icon: Icon, label, value, color, bg }) => (
            <div
              key={label}
              className="bg-white rounded-3xl p-6 flex flex-col items-start gap-4 transition-all hover:-translate-y-1 hover:shadow-md"
              style={{ border: "1px solid #EAD8B6" }}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${bg} ${color}`}>
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-3xl font-black text-[#08254B] leading-none mb-2">{value}</p>
                <p className="text-[11px] font-bold text-gray-500 uppercase tracking-widest leading-tight">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Favourite routes ─────────────────────────────────── */}
        {favoriteRoutes.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-5 px-1">
              <h2 className="text-xl font-black text-[#08254B] flex items-center gap-2">
                <Star className="h-5 w-5 fill-[#F6B21A] text-[#F6B21A]" />
                Favourite Routes
              </h2>
              <Link href="/search" className="text-sm hover:underline flex items-center gap-1.5 font-bold" style={{ color: "#08254B" }}>
                Search all <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {favoriteRoutes.map((r) => {
                const today = new Date().toISOString().slice(0, 10);
                return (
                  <Link
                    key={r.id}
                    href={`/search?origin=${encodeURIComponent(r.origin)}&destination=${encodeURIComponent(r.destination)}&date=${today}`}
                    className="bg-white group rounded-2xl p-5 flex items-center gap-4 transition-all hover:-translate-y-1 hover:shadow-[0_10px_20px_-10px_rgba(8,37,75,0.1)]"
                    style={{ border: "1px solid #EAD8B6" }}
                  >
                    <div className="shrink-0 w-10 h-10 rounded-full bg-[#FFF8EE] flex items-center justify-center">
                      <Star className="h-4 w-4 text-[#F6B21A] fill-transparent group-hover:fill-[#F6B21A] transition-all" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#08254B] truncate">{r.origin}</p>
                      <p className="text-xs font-semibold text-gray-500 truncate flex items-center gap-1 mt-0.5">
                        <ArrowRight className="h-3 w-3 shrink-0" style={{ color: "#F6B21A" }} /> {r.destination}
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
              <h2 className="text-xl font-black text-[#08254B] flex items-center gap-2">
                <Gift className="h-5 w-5 text-[#F6B21A]" />
                Loyalty Progress
              </h2>
              <Link href="/rewards" className="text-sm hover:underline flex items-center gap-1.5 font-bold" style={{ color: "#08254B" }}>
                View all <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {activeProgress.map((p) => {
                const meta = LEVEL_META[p.currentLevel];
                const pct = meta ? Math.min(100, (p.completedTrips / meta.max) * 100) : 0;
                return (
                  <div key={p.operatorId} className="bg-white rounded-3xl p-6 space-y-5 transition-shadow hover:shadow-md" style={{ border: "1px solid #EAD8B6" }}>
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full ${meta?.badge ?? "bg-gray-100 text-gray-600"}`}>
                        {meta?.label ?? p.currentLevel}
                      </span>
                      <span className="text-xs font-bold text-gray-500">{p.completedTrips} / {meta?.max ?? "?"} trips</span>
                    </div>
                    
                    <div className="w-full bg-[#FFF8EE] rounded-full h-2.5 overflow-hidden ring-1 ring-inset ring-black/5">
                      <div className={`h-full rounded-full transition-all duration-1000 ${meta?.bar ?? "bg-gray-400"}`} style={{ width: `${pct}%` }} />
                    </div>
                    
                    <p className="text-xs font-bold text-gray-400">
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
          <div className="bg-white border-2 border-dashed rounded-3xl p-12 text-center flex flex-col items-center" style={{ borderColor: "#EAD8B6" }}>
            <div className="w-16 h-16 rounded-3xl bg-[#FFF8EE] border flex items-center justify-center mb-5" style={{ borderColor: "#EAD8B6" }}>
              <Bus className="h-7 w-7 text-[#F6B21A]" />
            </div>
            <p className="text-2xl font-black text-[#08254B]">Start your first journey</p>
            <p className="text-sm font-medium text-gray-500 mt-2.5 mb-8 max-w-sm">Book a bus on UrRoute and start earning massive loyalty rewards for your future trips.</p>
            <Link href="/search">
              <Button className="h-12 px-8 font-black rounded-xl shadow-lg transition-all hover:scale-[1.03]"
                style={{ backgroundColor: "#F6B21A", color: "#08254B" }}>
                Search Buses Now
              </Button>
            </Link>
          </div>
        )}

        {/* ── Recent bookings ───────────────────────────────────── */}
        <section>
          <div className="flex items-center justify-between mb-5 px-1">
            <h2 className="text-xl font-black text-[#08254B] flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-[#2FA84F]" />
              Recent Bookings
            </h2>
            <Link href="/bookings" className="text-sm hover:underline flex items-center gap-1.5 font-bold" style={{ color: "#08254B" }}>
              All bookings <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {bookings.length === 0 ? (
            <p className="text-sm font-bold text-gray-400 text-center py-10 bg-white rounded-3xl" style={{ border: "1px solid #EAD8B6" }}>
              No bookings yet. Look for your first ride!
            </p>
          ) : (
            <div className="bg-white rounded-3xl overflow-hidden" style={{ border: "1px solid #EAD8B6" }}>
              {bookings.map((b, idx) => (
                <Link
                  key={b.id}
                  href={`/bookings/${b.id}`}
                  className={`flex flex-col sm:flex-row sm:items-center justify-between px-6 py-5 hover:bg-[#FFF8EE] transition-colors cursor-pointer group ${
                    idx !== bookings.length - 1 ? "border-b border-[#EAD8B6]/50" : ""
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-12 h-12 rounded-2xl bg-[#08254B]/5 flex items-center justify-center shrink-0">
                      <Bus className="h-5 w-5 text-[#08254B]" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono font-bold text-[#08254B] text-sm">{b.pnr}</p>
                      <p className="text-xs font-semibold text-gray-500 mt-0.5 truncate">
                        {new Date(b.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric", month: "short", year: "numeric"
                        })} <span className="opacity-50 mx-1">•</span> {b.passengerCount} passenger{b.passengerCount !== 1 && "s"}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between sm:justify-end gap-5 mt-4 sm:mt-0 shrink-0">
                    <div className="text-left sm:text-right">
                      <p className="font-black text-lg text-[#08254B]">₹{(b.totalFareMinor / 100).toFixed(0)}</p>
                    </div>
                    <Badge variant={statusVariant(b.status)} className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1">
                      {b.status}
                    </Badge>
                    <ArrowRight className="h-4 w-4 text-gray-300 group-hover:text-[#F6B21A] transition-colors hidden sm:block" />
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
