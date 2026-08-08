import { requireOperator } from "@/lib/auth/session";
import { getOperatorAnalyticsUseCase } from "@/usecases/analytics/get-analytics.usecase";
import { prisma } from "@/lib/prisma";
import { BarChart3, TrendingUp, Users, BookOpen, Percent, ArrowLeft, CalendarDays, Activity } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

function fmt(minor: number) {
  return `₹${(minor / 100).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}

function OccupancyBar({ pct }: { pct: number }) {
  const color = pct >= 80 ? "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" : pct >= 50 ? "bg-[#F6B21A] shadow-[0_0_10px_rgba(246,178,26,0.5)]" : "bg-red-400 shadow-[0_0_10px_rgba(248,113,113,0.5)]";
  return (
    <div className="flex items-center gap-3 w-full">
      <div className="flex-1 h-2 rounded-full bg-gray-100 overflow-hidden shadow-inner w-full min-w-[60px]">
        <div className={cn("h-full rounded-full transition-all", color)} style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs font-black min-w-[35px] text-right text-[#08254B]">{pct}%</span>
    </div>
  );
}

export default async function AnalyticsPage() {
  const { operatorId } = await requireOperator();

  const to = new Date().toISOString().split("T")[0]!;
  const from = new Date(Date.now() - 30 * 86400000).toISOString().split("T")[0]!;

  const [rows, trips] = await Promise.all([
    getOperatorAnalyticsUseCase(operatorId, { from, to }),
    prisma.trip.findMany({
      where: { operatorId, departureAt: { gte: new Date(Date.now() - 30 * 86400000) } },
      include: { route: { select: { origin: true, destination: true } } },
      orderBy: { departureAt: "desc" },
      take: 20,
    }),
  ]);

  const totals = rows.reduce(
    (acc, r) => ({
      bookings: acc.bookings + r.bookingsCount,
      revenue: acc.revenue + r.revenueMinor,
      newUsers: acc.newUsers + r.newUsers,
      rewards: acc.rewards + r.rewardsRedeemed,
    }),
    { bookings: 0, revenue: 0, newUsers: 0, rewards: 0 },
  );

  const avgOccupancy = trips.length
    ? Math.round(trips.reduce((s, t) => s + ((t.totalSeats - t.availableSeats) / t.totalSeats) * 100, 0) / trips.length)
    : 0;

  const stats = [
    { label: "Total Bookings", value: totals.bookings.toString(), icon: BookOpen, color: "text-[#08254B]", iconBg: "bg-[#08254B]/10" },
    { label: "Gross Revenue", value: fmt(totals.revenue), icon: TrendingUp, color: "text-emerald-700", iconBg: "bg-emerald-100" },
    { label: "New Travelers", value: totals.newUsers.toString(), icon: Users, color: "text-blue-700", iconBg: "bg-blue-100" },
    { label: "Avg Occupancy", value: `${avgOccupancy}%`, icon: Percent, color: "text-orange-600", iconBg: "bg-orange-100" },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8EE] pb-24">
      {/* ── Premium High-End Header ── */}
      <div className="bg-[#08254B] shadow-2xl relative z-10 pt-10 pb-40 rounded-b-[3rem] border-b border-[#EAD8B6]/20">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        
        <div className="container px-6 sm:px-10 max-w-6xl mx-auto relative z-10">
          <Link href="/operator/dashboard" className="inline-flex items-center justify-center gap-1.5 text-xs font-black uppercase tracking-widest text-[#F6B21A] hover:text-white transition-colors mb-8 group">
              <div className="w-7 h-7 rounded-full bg-[#F6B21A]/10 border border-[#F6B21A]/20 flex items-center justify-center group-hover:bg-[#F6B21A] group-hover:border-[#F6B21A] transition-colors">
                <ArrowLeft className="h-3.5 w-3.5 text-[#F6B21A] group-hover:text-[#08254B]" />
              </div>
              Back to Dashboard
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-xl">
              <p className="text-[#F6B21A] text-xs font-black uppercase tracking-widest mb-3 flex items-center gap-2">
                <BarChart3 className="h-4 w-4" /> Performance Data
              </p>
              <h1 className="text-5xl md:text-6xl font-black tracking-tight text-white mb-3 leading-none">Analytics</h1>
              <p className="text-white/70 text-base md:text-lg font-medium">
                Track revenue, occupancy, and growth trajectories.
              </p>
            </div>
            
            <div className="flex items-center gap-4 bg-white/5 border border-white/10 px-5 py-4 rounded-[1.5rem] shrink-0 shadow-lg backdrop-blur-md">
               <div className="w-10 h-10 rounded-full bg-[#F6B21A]/20 flex items-center justify-center shrink-0 border border-[#F6B21A]/30">
                 <CalendarDays className="h-5 w-5 text-[#F6B21A]" />
               </div>
               <div className="flex flex-col gap-0.5">
                  <span className="text-[11px] font-black uppercase tracking-widest text-white/50">Timeframe</span>
                  <p className="text-white text-sm font-bold tracking-wide">
                     {new Date(from).toLocaleDateString("en-US", { month: "short", day: "numeric" })} <span className="text-white/30 font-normal mx-1">—</span> {new Date(to).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric"})}
                  </p>
               </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container px-6 sm:px-10 -mt-24 relative z-20 max-w-6xl mx-auto space-y-10">
        
        {/* Top Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="rounded-[1.5rem] bg-white border border-[#EAD8B6]/60 p-6 shadow-xl transform hover:-translate-y-1 transition-all duration-300 relative group overflow-hidden flex flex-col justify-between h-full min-h-[140px]">
              {/* Accent colored line bottom */}
              <div className={cn("absolute bottom-0 left-0 right-0 h-1 transition-all duration-300 opacity-50 group-hover:opacity-100", s.iconBg)} />
              
              <div className="flex justify-between items-start mb-6">
                 <p className="text-[11px] font-black uppercase tracking-widest text-[#08254B]/60 leading-tight w-2/3">{s.label}</p>
                 <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl shrink-0 transition-transform group-hover:scale-110", s.iconBg, s.color)}>
                   <s.icon className="h-4 w-4" />
                 </div>
              </div>
              
              <p className={cn("text-3xl md:text-4xl font-black tracking-tighter truncate", s.color)}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Occupancy per trip */}
        {trips.length > 0 && (
          <div className="bg-white rounded-[2rem] p-8 shadow-xl border overflow-hidden" style={{ borderColor: "#EAD8B6" }}>
            <div className="flex items-center gap-3 mb-8 pb-5 border-b border-gray-100">
               <Activity className="h-6 w-6 text-[#F6B21A]" />
               <div>
                  <h2 className="text-lg font-black text-[#08254B] uppercase tracking-widest">Trip Occupancy Radar</h2>
                  <p className="text-xs font-bold text-gray-400 mt-1">Live seat utilization for your most recent 20 departures.</p>
               </div>
            </div>
            
            <div className="overflow-x-auto w-full">
              <table className="w-full text-sm">
                <thead>
                  <tr>
                    {["Route", "Date & Time", "Bus", "Seats Sold", "Occupancy"].map((h) => (
                      <th key={h} className="px-5 py-4 text-left text-[11px] font-black uppercase tracking-widest text-gray-400 border-b-2 border-gray-100 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {trips.map((t) => {
                    const sold = t.totalSeats - t.availableSeats;
                    const pct = Math.round((sold / t.totalSeats) * 100);
                    const dep = new Date(t.departureAt);
                    return (
                      <tr key={t.id} className="hover:bg-[#FFF8EE]/50 transition-colors relative group">
                        <td className="px-5 py-5 text-xs font-black text-[#08254B] uppercase tracking-wider relative whitespace-nowrap">
                           {/* Accent Hover Line */}
                           <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#F6B21A] opacity-0 group-hover:opacity-100 transition-opacity" />
                           {t.route.origin} <span className="text-gray-300 mx-1.5">→</span> {t.route.destination}
                        </td>
                        <td className="px-5 py-5 text-[13px] font-bold text-gray-500 whitespace-nowrap">
                          {dep.toLocaleDateString("en-IN", { day: "numeric", month: "short" })} &bull; {dep.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
                        </td>
                        <td className="px-5 py-5 text-[13px] font-black text-[#08254B] whitespace-nowrap">{t.busName}</td>
                        <td className="px-5 py-5 text-[13px] font-black text-gray-400 whitespace-nowrap">
                           <span className="text-emerald-600">{sold}</span> <span className="text-gray-300 mx-1">/</span> {t.totalSeats}
                        </td>
                        <td className="px-5 py-5 w-40 sm:w-56 whitespace-nowrap">
                           <OccupancyBar pct={pct} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {rows.length === 0 ? (
          <div className="rounded-[2.5rem] border-2 border-dashed border-[#EAD8B6] bg-white py-24 text-center shadow-lg">
            <BarChart3 className="mx-auto h-16 w-16 text-[#F6B21A]/30 mb-6" />
            <p className="font-black text-3xl text-[#08254B]">No analytics data yet</p>
            <p className="mt-3 text-sm font-bold text-gray-500 max-w-sm mx-auto">Dashboards will render automatically as soon as travelers lock in payments for your trips.</p>
          </div>
        ) : (
          <div className="bg-white rounded-[2rem] p-8 shadow-xl border overflow-hidden mt-8" style={{ borderColor: "#EAD8B6" }}>
            <div className="flex items-center gap-3 mb-8 pb-5 border-b border-gray-100">
               <CalendarDays className="h-6 w-6 text-[#08254B]" />
               <div>
                 <h2 className="text-lg font-black text-[#08254B] uppercase tracking-widest">Daily Breakdown</h2>
                 <p className="text-xs font-bold text-gray-400 mt-1">Aggregated booking metrics and revenue figures per day.</p>
               </div>
            </div>
            
            <div className="overflow-x-auto w-full">
              <table className="w-full text-sm">
                <thead>
                  <tr>
                    {["Date", "Bookings", "Gross Revenue", "New Travelers", "Rewards Redeemed"].map((h) => (
                      <th key={h} className="px-5 py-4 text-left text-[11px] font-black uppercase tracking-widest text-gray-400 border-b-2 border-gray-100 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {rows.slice().reverse().map((r) => (
                    <tr key={r.date} className="hover:bg-[#FFF8EE]/50 transition-colors relative group">
                      <td className="px-5 py-5 text-sm font-black text-[#08254B] whitespace-nowrap">
                         {/* Accent Hover Line */}
                         <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#08254B] opacity-0 group-hover:opacity-100 transition-opacity" />
                         {new Date(r.date).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric"})}
                      </td>
                      <td className="px-5 py-5 text-[15px] font-black text-gray-500 whitespace-nowrap">{r.bookingsCount}</td>
                      <td className="px-5 py-5 text-base font-black text-emerald-600 whitespace-nowrap">{fmt(r.revenueMinor)}</td>
                      <td className="px-5 py-5 text-[15px] font-black text-blue-600 whitespace-nowrap">+{r.newUsers}</td>
                      <td className="px-5 py-5 text-[15px] font-black text-[#F6B21A] whitespace-nowrap">{r.rewardsRedeemed}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
