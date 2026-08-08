import { requireRole } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import { TrendingUp, Users, Bus, Building2, ArrowLeft, ShieldCheck, PieChart } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default async function AdminAnalyticsPage() {
  await requireRole("ADMIN");

  const [totalUsers, totalOperators, totalTrips, bookingStats] = await Promise.all([
    prisma.user.count(),
    prisma.operator.count({ where: { deletedAt: null } }),
    prisma.trip.count(),
    prisma.booking.groupBy({
      by: ["status"],
      _count: { id: true },
      _sum: { totalFareMinor: true },
    }),
  ]);

  const confirmedStats = bookingStats.find((s) => s.status === "CONFIRMED");
  const completedStats = bookingStats.find((s) => s.status === "COMPLETED");
  const totalRevenue = ((confirmedStats?._sum.totalFareMinor ?? 0) + (completedStats?._sum.totalFareMinor ?? 0));
  const totalBookings = bookingStats.reduce((s: number, b) => s + b._count.id, 0);

  return (
    <div className="min-h-screen bg-[#FFF8EE] pb-24">
      {/* ── Premium High-End Header ── */}
      <div className="bg-[#08254B] shadow-2xl relative z-10 pt-10 pb-40 rounded-b-[3rem] border-b border-[#EAD8B6]/20">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        
        <div className="container px-6 sm:px-10 max-w-5xl mx-auto relative z-10">
          <Link href="/admin" className="inline-flex items-center justify-center gap-1.5 text-xs font-black uppercase tracking-widest text-[#F6B21A] hover:text-white transition-colors mb-8 group">
              <div className="w-7 h-7 rounded-full bg-[#F6B21A]/10 border border-[#F6B21A]/20 flex items-center justify-center group-hover:bg-[#F6B21A] group-hover:border-[#F6B21A] transition-colors">
                <ArrowLeft className="h-3.5 w-3.5 text-[#F6B21A] group-hover:text-[#08254B]" />
              </div>
              Back to Overview
          </Link>
          
          <div className="max-w-xl">
            <p className="text-[#F6B21A] text-xs font-black uppercase tracking-widest mb-3 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4" /> Admin Console
            </p>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight text-white mb-3 leading-none">Analytics</h1>
            <p className="text-white/70 text-base md:text-lg font-medium">
              Real-time platform wide statistics and booking breakdown.
            </p>
          </div>
        </div>
      </div>

      <div className="container px-6 sm:px-10 -mt-24 relative z-20 max-w-5xl mx-auto space-y-10">
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="rounded-[1.5rem] bg-white border border-[#EAD8B6]/60 p-6 shadow-xl relative overflow-hidden group hover:-translate-y-1 transition-transform">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><Users className="w-16 h-16 text-[#08254B]" /></div>
            <p className="text-[11px] font-black uppercase tracking-widest text-[#08254B]/60 mb-2 mt-4 relative z-10">Total Users</p>
            <p className="text-4xl font-black text-[#08254B] relative z-10">{totalUsers.toLocaleString()}</p>
          </div>
          <div className="rounded-[1.5rem] bg-white border border-[#EAD8B6]/60 p-6 shadow-xl relative overflow-hidden group hover:-translate-y-1 transition-transform">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><Building2 className="w-16 h-16 text-[#08254B]" /></div>
            <p className="text-[11px] font-black uppercase tracking-widest text-[#08254B]/60 mb-2 mt-4 relative z-10">Operators</p>
            <p className="text-4xl font-black text-[#08254B] relative z-10">{totalOperators.toLocaleString()}</p>
          </div>
          <div className="rounded-[1.5rem] bg-white border border-[#EAD8B6]/60 p-6 shadow-xl relative overflow-hidden group hover:-translate-y-1 transition-transform">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><Bus className="w-16 h-16 text-[#08254B]" /></div>
            <p className="text-[11px] font-black uppercase tracking-widest text-[#08254B]/60 mb-2 mt-4 relative z-10">Total Trips</p>
            <p className="text-4xl font-black text-[#08254B] relative z-10">{totalTrips.toLocaleString()}</p>
          </div>
          <div className="rounded-[1.5rem] md:col-span-1 col-span-2 bg-gradient-to-br from-[#08254B] to-[#0a3163] border border-[#08254B] p-6 shadow-xl relative overflow-hidden group hover:-translate-y-1 transition-transform">
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><TrendingUp className="w-16 h-16 text-white" /></div>
             <p className="text-[11px] font-black uppercase tracking-widest text-white/60 mb-2 mt-4 relative z-10">Revenue</p>
             <p className="text-3xl font-black text-[#F6B21A] relative z-10">₹{(totalRevenue / 100).toLocaleString("en-IN", { maximumFractionDigits: 0 })}</p>
          </div>
        </div>

        <div className="bg-white rounded-[2rem] p-6 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-[#EAD8B6]/60 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-[#F6B21A]/80" />
          <h2 className="text-xl font-black text-[#08254B] uppercase tracking-widest flex items-center gap-2 mb-8">
            <PieChart className="h-5 w-5 text-[#F6B21A]" /> Booking Breakdown
          </h2>
          
          <div className="space-y-6">
            {bookingStats.length === 0 ? (
               <div className="rounded-[1.5rem] border border-dashed border-[#EAD8B6] py-12 text-center text-sm font-bold text-gray-400">
                No bookings yet.
              </div>
            ) : (
              bookingStats.map((s) => {
                const count = s._count.id;
                const pct = totalBookings > 0 ? Math.round((count / totalBookings) * 100) : 0;
                return (
                  <div key={s.status} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-black text-[#08254B] uppercase tracking-widest text-xs">{s.status.replace("_", " ")}</span>
                      <span className="font-bold text-gray-500">{count} <span className="text-gray-300">({pct}%)</span></span>
                    </div>
                    <div className="h-3 rounded-full bg-gray-100 overflow-hidden shadow-inner">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all duration-1000",
                          s.status === "CONFIRMED" || s.status === "COMPLETED" ? "bg-emerald-500" :
                          s.status === "CANCELLED" ? "bg-red-500" : "bg-[#F6B21A]"
                        )}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
          <div className="mt-8 pt-6 border-t border-gray-100">
             <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400">All-time data &bull; Revenue includes confirmed and completed bookings only.</p>
          </div>
        </div>

      </div>
    </div>
  );
}
