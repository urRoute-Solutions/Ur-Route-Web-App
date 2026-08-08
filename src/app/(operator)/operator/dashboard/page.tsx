import { requireOperator } from "@/lib/auth/session";
import { userRepository } from "@/repositories/user.repository";
import { bookingRepository } from "@/repositories/booking.repository";
import { routeRepository } from "@/repositories/route.repository";
import { tripRepository } from "@/repositories/trip.repository";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  ArrowRight, MapPin, Bus, Users, TrendingUp,
  Plus, CalendarDays, IndianRupee, BookOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";

function greetingPart() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

export default async function OperatorDashboardPage() {
  const { operatorId, userId } = await requireOperator();

  const [user, [routes, totalRoutes], [trips, totalTrips], [recentBookings, totalBookings]] =
    await Promise.all([
      userRepository.findById(userId),
      routeRepository.listByOperator(operatorId, { page: 1, pageSize: 5 }),
      tripRepository.listByOperator(operatorId, { page: 1, pageSize: 5 }),
      bookingRepository.listByOperator(operatorId, { page: 1, pageSize: 5 }),
    ]);

  const confirmedBookings = recentBookings.filter((b) => b.status === "CONFIRMED").length;
  const revenue = recentBookings
    .filter((b) => b.status === "CONFIRMED" || b.status === "COMPLETED")
    .reduce((s, b) => s + b.totalFareMinor, 0);

  const firstName = user?.fullName?.split(" ")[0] ?? "there";

  const STATS = [
    { icon: MapPin,       label: "Routes",         value: totalRoutes,   color: "text-[#08254B]",   bg: "bg-[#08254B]/5 border-[#08254B]/20",   href: "/operator/routes" },
    { icon: Bus,          label: "Trips",           value: totalTrips,    color: "text-emerald-600",    bg: "bg-emerald-50 border-emerald-200",                     href: "/operator/trips" },
    { icon: BookOpen,     label: "Bookings",        value: totalBookings, color: "text-purple-600", bg: "bg-purple-50 border-purple-200",href: "/operator/bookings" },
    { icon: IndianRupee,  label: "Revenue",value: `₹${(revenue/100).toLocaleString("en-IN",{maximumFractionDigits:0})}`, color: "text-blue-600", bg: "bg-blue-50 border-blue-200", href: "/operator/revenue" },
  ];

  function statusVariant(status: string) {
    if (status === "CONFIRMED") return "bg-emerald-50 text-emerald-700 border-emerald-200";
    if (status === "CANCELLED") return "bg-red-50 text-red-700 border-red-200";
    if (status === "PENDING") return "bg-[#F6B21A]/20 text-[#08254B] border-[#F6B21A]";
    return "bg-gray-100 text-gray-500 border-gray-200";
  }

  return (
    <div className="min-h-screen bg-[#FFF8EE] pb-20">
      {/* ── Greeting banner ── */}
      <div className="bg-[#08254B] shadow-2xl relative z-10 pt-10 pb-20 rounded-b-[2.5rem] border-b border-[#EAD8B6]/20">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        
        <div className="container px-6 sm:px-10 relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-[#F6B21A] text-[11px] font-black uppercase tracking-widest mb-2 flex items-center gap-2">
                <CalendarDays className="h-3.5 w-3.5" />
                {greetingPart()}
              </p>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-2">{firstName}</h1>
              <p className="text-white/60 text-sm font-semibold mt-1">
                {totalBookings > 0
                  ? `You have ${totalBookings} booking${totalBookings !== 1 ? "s" : ""} securely logged across ${totalRoutes} route${totalRoutes !== 1 ? "s" : ""}.`
                  : "Add your first route and start accepting bookings."}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link href="/operator/trips/new">
                <Button className="h-12 px-6 rounded-xl font-black tracking-wide border-2 border-white/20 bg-white/5 text-white hover:bg-white/10 hover:border-white/30 transition-all">
                  <Plus className="h-4 w-4 mr-1.5" /> Add Trip
                </Button>
              </Link>
              <Link href="/operator/routes/new">
                <Button className="h-12 px-6 rounded-xl font-black tracking-wide shadow-[0_10px_30px_-10px_rgba(246,178,26,0.5)] hover:shadow-xl hover:scale-105 transition-all text-[#08254B]" style={{ backgroundColor: "#F6B21A" }}>
                  <MapPin className="h-4 w-4 mr-1.5" /> Add Route
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container px-4 sm:px-8 -mt-10 relative z-20 space-y-8 max-w-7xl mx-auto">
        {/* ── Stat cards ── */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {STATS.map(({ icon: Icon, label, value, color, bg, href }) => (
            <Link
              key={label}
              href={href}
              className="group bg-white rounded-3xl p-5 md:p-6 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 md:gap-4 shadow-[0_4px_20px_-10px_rgba(8,37,75,0.08)] hover:shadow-[0_10px_30px_-10px_rgba(8,37,75,0.12)] transition-all transform hover:-translate-y-1"
              style={{ border: "1px solid #EAD8B6" }}
            >
              <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 ${bg} ${color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">{label}</p>
                <p className="text-2xl font-black text-[#08254B] leading-none tracking-tight truncate">{value}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* ── Recent content grid ── */}
        <div className="grid xl:grid-cols-2 gap-6 md:gap-8 pt-4">
          
          {/* Recent routes */}
          <div className="bg-white rounded-[2rem] border overflow-hidden shadow-sm flex flex-col" style={{ borderColor: "#EAD8B6" }}>
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 bg-gray-50/30">
              <h2 className="text-[11px] font-black uppercase tracking-widest text-[#08254B] flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#F6B21A]" /> Routes
              </h2>
              <Link href="/operator/routes" className="w-8 h-8 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:bg-[#F6B21A] hover:border-[#F6B21A] hover:text-[#08254B] transition-all text-gray-400">
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            {routes.length === 0 ? (
              <div className="px-6 py-12 text-center flex-1 flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-[#FFF8EE] flex items-center justify-center mb-3">
                  <MapPin className="h-5 w-5 text-[#F6B21A]" />
                </div>
                <p className="text-sm font-bold text-gray-400 mb-4">No routes yet.</p>
                <Link href="/operator/routes/new">
                   <Button className="h-10 rounded-xl font-black text-[#08254B] shadow-sm hover:scale-105 transition-all text-xs" style={{ backgroundColor: "#F6B21A" }}>Add Route</Button>
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-gray-100 flex-1">
                {routes.map((r) => (
                  <Link
                    key={r.id}
                    href={`/operator/routes/${r.id}`}
                    className="flex items-center justify-between px-6 py-4 hover:bg-[#FFF8EE] transition-colors group"
                  >
                    <div className="flex items-center gap-3 text-sm font-black text-[#08254B] group-hover:text-[#F6B21A] transition-colors">
                      <span className="capitalize">{r.origin}</span>
                      <ArrowRight className="h-4 w-4 text-gray-300 mx-1" />
                      <span className="capitalize">{r.destination}</span>
                    </div>
                    <span className={cn("px-2.5 py-1 text-[9px] font-black uppercase tracking-widest rounded-md border", r.isActive ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-gray-100 text-gray-500 border-gray-200")}>
                      {r.isActive ? "Active" : "Inactive"}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Recent bookings */}
          <div className="bg-white rounded-[2rem] border overflow-hidden shadow-sm flex flex-col" style={{ borderColor: "#EAD8B6" }}>
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 bg-gray-50/30">
              <h2 className="text-[11px] font-black uppercase tracking-widest text-[#08254B] flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-emerald-500" /> Recent Bookings
              </h2>
              <Link href="/operator/bookings" className="w-8 h-8 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:bg-[#F6B21A] hover:border-[#F6B21A] hover:text-[#08254B] transition-all text-gray-400">
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            {recentBookings.length === 0 ? (
              <div className="px-6 py-12 text-center flex-1 flex flex-col items-center justify-center">
                 <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center mb-3">
                  <TrendingUp className="h-5 w-5 text-emerald-500" />
                </div>
                <p className="text-sm font-bold text-gray-400">No bookings yet.</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100 flex-1">
                {recentBookings.map((b) => (
                  <div key={b.id} className="flex items-center justify-between px-6 py-4 hover:bg-gray-50/50 transition-colors">
                    <div>
                      <p className="font-mono text-sm tracking-widest font-black text-[#08254B]">{b.pnr}</p>
                      <p className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">
                        {b.passengerCount} pax &bull; {new Date(b.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                      </p>
                    </div>
                    <div className="text-right flex flex-col items-end gap-1.5">
                      <p className="text-xl font-black text-[#08254B]">₹{(b.totalFareMinor / 100).toFixed(0)}</p>
                      <span className={cn("px-2 py-0.5 text-[9px] font-black uppercase tracking-widest rounded-md border", statusVariant(b.status))}>
                        {b.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ── Quick links ── */}
        <div className="pt-4">
          <p className="text-[11px] font-black uppercase tracking-widest text-gray-400 mb-4 px-2">Operator Tools</p>
          <div className="grid sm:grid-cols-3 gap-5 md:gap-6 pt-1">
            {[
              { icon: CalendarDays, label: "Schedule a Trip", href: "/operator/trips/new", desc: "Add departure, seats, pricing" },
              { icon: Users, label: "Loyalty Offers", href: "/operator/offers", desc: "Set tier discounts & group bonuses" },
              { icon: TrendingUp, label: "Analytics", href: "/operator/analytics", desc: "Booking trends and seat occupancy" },
            ].map(({ icon: Icon, label, href, desc }) => (
              <Link
                key={label}
                href={href}
                className="group flex flex-col items-start bg-white rounded-3xl p-6 hover:-translate-y-1 transition-transform shadow-[0_4px_20px_-10px_rgba(8,37,75,0.08)] hover:shadow-md"
                style={{ border: "1px solid #EAD8B6" }}
              >
                <div className="flex items-center justify-between w-full mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#08254B]/5 border border-[#EAD8B6]/50 flex items-center justify-center shrink-0 group-hover:bg-[#FFF8EE] group-hover:border-[#F6B21A]/50 transition-colors">
                    <Icon className="h-5 w-5 text-[#08254B]" />
                  </div>
                  <div className="w-8 h-8 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-300 group-hover:bg-[#F6B21A] group-hover:border-[#F6B21A] group-hover:text-[#08254B] transition-all">
                     <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
                
                <div className="min-w-0">
                  <p className="text-lg font-black text-[#08254B] mb-1 group-hover:text-[#F6B21A] transition-colors">{label}</p>
                  <p className="text-xs font-bold text-gray-400 leading-relaxed pr-4">{desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
