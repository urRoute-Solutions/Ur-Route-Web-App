import { requireRole } from "@/lib/auth/session";
import { operatorRepository } from "@/repositories/operator.repository";
import { bookingRepository } from "@/repositories/booking.repository";
import Link from "next/link";
import {
  Building2, Users, TrendingUp, ArrowRight,
  ShieldCheck, BarChart3, Activity, Briefcase
} from "lucide-react";
import { cn } from "@/lib/utils";

export default async function AdminOverviewPage() {
  await requireRole("ADMIN");

  const [[allOperators, totalOperators], [recentBookings, totalBookings]] = await Promise.all([
    operatorRepository.list({ page: 1, pageSize: 5 }),
    bookingRepository.listAll({ page: 1, pageSize: 5 }),
  ]);

  const activeOperators = allOperators.filter((o) => o.status === "ACTIVE").length;
  const pendingOperators = allOperators.filter((o) => o.status === "PENDING").length;
  const revenue = recentBookings
    .filter((b) => b.status === "CONFIRMED" || b.status === "COMPLETED")
    .reduce((s, b) => s + b.totalFareMinor, 0);

  const STATS = [
    {
      icon: Building2, label: "Total Operators", value: totalOperators,
      sub: `${activeOperators} active · ${pendingOperators} pending`,
      color: "text-[#08254B]", bg: "bg-[#08254B]/5", href: "/admin/operators",
    },
    {
      icon: Briefcase, label: "Total Bookings", value: totalBookings,
      sub: `${recentBookings.filter((b) => b.status === "CONFIRMED").length} confirmed recently`,
      color: "text-blue-600", bg: "bg-blue-50 border border-blue-100", href: "/admin/analytics",
    },
    {
      icon: TrendingUp, label: "Recent Revenue", value: `₹${(revenue/100).toLocaleString("en-IN",{maximumFractionDigits:0})}`,
      sub: "From confirmed bookings",
      color: "text-emerald-700", bg: "bg-emerald-50 border border-emerald-100", href: "/admin/analytics",
    },
  ];

  const STATUS_STYLE: Record<string, string> = {
    CONFIRMED: "bg-emerald-50 text-emerald-700 border-emerald-200",
    ACTIVE: "bg-emerald-50 text-emerald-700 border-emerald-200",
    PENDING: "bg-[#F6B21A]/10 text-[#08254B] border-[#F6B21A]/30",
    CANCELLED: "bg-red-50 text-red-700 border-red-200",
  };

  return (
    <div className="min-h-screen bg-[#FFF8EE] pb-24">
      {/* ── Premium High-End Header ── */}
      <div className="bg-[#08254B] shadow-2xl relative z-10 pt-10 pb-40 rounded-b-[3rem] border-b border-[#EAD8B6]/20">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        
        <div className="container px-6 sm:px-10 max-w-6xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mt-4">
            <div className="max-w-xl">
              <p className="text-[#F6B21A] text-xs font-black uppercase tracking-widest mb-3 flex items-center gap-2">
                <ShieldCheck className="h-4 w-4" /> Admin Console
              </p>
              <h1 className="text-5xl md:text-6xl font-black tracking-tight text-white mb-3 leading-none">Platform Overview</h1>
              <p className="text-white/70 text-base md:text-lg font-medium">
                {totalOperators} operator{totalOperators !== 1 ? "s" : ""} &bull; {totalBookings} booking{totalBookings !== 1 ? "s" : ""} total
              </p>
            </div>
            
            <div className="shrink-0 pb-2 flex flex-col sm:flex-row gap-4">
               <Link href="/admin/status" className="inline-flex items-center justify-center rounded-[1rem] bg-white/10 border border-white/20 px-5 py-3 text-sm font-black text-white hover:bg-white/20 transition-all">
                <Activity className="h-4 w-4 mr-2" /> System Status
               </Link>
               <Link href="/admin/analytics" className="inline-flex items-center justify-center rounded-[1rem] bg-[#F6B21A] text-[#08254B] px-5 py-3 text-sm font-black hover:bg-[#F6B21A]/90 transition-all shadow-[0_4px_20px_-5px_rgba(246,178,26,0.4)]">
                <BarChart3 className="h-4 w-4 mr-2" /> Platform Analytics
               </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container px-6 sm:px-10 -mt-24 relative z-20 max-w-6xl mx-auto space-y-10">
        
        {/* Top Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {STATS.map((s) => (
            <Link key={s.label} href={s.href} className="block group">
              <div className="rounded-[1.5rem] bg-white border border-[#EAD8B6]/60 p-6 shadow-xl transform group-hover:-translate-y-1 transition-all duration-300 relative overflow-hidden flex flex-col justify-between min-h-[140px]">
                <div className={cn("absolute bottom-0 left-0 right-0 h-1 transition-all duration-300 opacity-50 group-hover:opacity-100", s.bg)} />
                <div className="flex items-center justify-between mb-4">
                  <p className="text-[11px] font-black uppercase tracking-widest text-[#08254B]/60 leading-tight">{s.label}</p>
                  <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", s.bg)}>
                     <s.icon className={cn("h-4 w-4", s.color)} />
                  </div>
                </div>
                <div>
                  <p className={cn("text-4xl font-black tracking-tighter truncate mb-1", s.color)}>{s.value}</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{s.sub}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Operators */}
          <div className="bg-white rounded-[2rem] p-6 sm:p-8 shadow-xl border border-[#EAD8B6]/60 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-[#08254B]/5 group-hover:bg-[#F6B21A]/30 transition-colors duration-300" />
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-black text-[#08254B] uppercase tracking-widest flex items-center gap-2">
                <Building2 className="h-5 w-5 text-[#F6B21A]" /> Recent Operators
              </h2>
              <Link href="/admin/operators" className="text-xs font-black uppercase text-[#08254B]/60 hover:text-[#08254B] transition-colors flex items-center gap-1">
                View All <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            
            {allOperators.length === 0 ? (
              <div className="rounded-[1.5rem] border border-dashed border-[#EAD8B6] py-12 text-center text-sm font-bold text-gray-400">
                No operators yet.
              </div>
            ) : (
              <div className="space-y-3">
                {allOperators.map((o) => (
                  <div key={o.id} className="flex items-center justify-between rounded-[1rem] border border-[#EAD8B6]/60 bg-gray-50/50 p-4 shadow-sm hover:shadow-md transition-shadow">
                    <div>
                      <p className="text-base font-black text-[#08254B]">{o.name}</p>
                      <p className="text-[10px] font-bold uppercase text-gray-400 mt-1">{o.city ?? "No City"} &bull; {o.slug}</p>
                    </div>
                    <span className={cn("inline-flex items-center rounded border px-2 py-0.5 text-[9px] font-black uppercase tracking-widest", STATUS_STYLE[o.status] || "bg-gray-100 text-gray-500 border-gray-200")}>
                      {o.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Bookings */}
          <div className="bg-white rounded-[2rem] p-6 sm:p-8 shadow-xl border border-[#EAD8B6]/60 relative overflow-hidden group">
             <div className="absolute top-0 left-0 w-full h-1.5 bg-[#08254B]/5 group-hover:bg-[#F6B21A]/30 transition-colors duration-300" />
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-black text-[#08254B] uppercase tracking-widest flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-[#F6B21A]" /> Latest Bookings
              </h2>
            </div>
            
            {recentBookings.length === 0 ? (
              <div className="rounded-[1.5rem] border border-dashed border-[#EAD8B6] py-12 text-center text-sm font-bold text-gray-400">
                No bookings yet.
              </div>
            ) : (
              <div className="space-y-3">
                {recentBookings.map((b) => (
                   <div key={b.id} className="flex items-center justify-between rounded-[1rem] border border-[#EAD8B6]/60 bg-gray-50/50 p-4 shadow-sm hover:shadow-md transition-shadow">
                    <div>
                      <p className="font-mono text-base font-black text-[#08254B]">{b.pnr}</p>
                      <p className="text-[10px] font-bold uppercase text-gray-400 mt-1">
                        {b.passengerCount} pax &bull; {new Date(b.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <p className="text-base font-black text-[#08254B]">₹{(b.totalFareMinor / 100).toFixed(0)}</p>
                      <span className={cn("inline-flex items-center rounded border px-2 py-0.5 text-[9px] font-black uppercase tracking-widest", STATUS_STYLE[b.status] || "bg-gray-100 text-gray-500 border-gray-200")}>
                        {b.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ── Quick admin links ── */}
        <div>
           <h3 className="text-lg font-black text-[#08254B] uppercase tracking-widest pl-2 mb-4">Quick Directory</h3>
           <div className="grid sm:grid-cols-3 gap-6">
            {[
              { icon: Building2, label: "Manage Operators", href: "/admin/operators", desc: "Approve, review and manage operator accounts" },
              { icon: Users, label: "Support Agents", href: "/admin/agents", desc: "Manage support agent accounts and access" },
              { icon: Activity, label: "System Status", href: "/admin/status", desc: "View incidents and post status updates" },
            ].map(({ icon: Icon, label, href, desc }) => (
              <Link
                key={label}
                href={href}
                className="group flex flex-col justify-between bg-white border border-[#EAD8B6]/60 rounded-[1.5rem] p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
              >
                 <div className="absolute w-24 h-24 bg-[#F6B21A]/5 rounded-bl-full -top-4 -right-4 transition-transform group-hover:scale-110" />
                 
                 <div>
                    <div className="w-12 h-12 rounded-[1rem] bg-[#08254B]/5 flex items-center justify-center mb-4 group-hover:bg-[#F6B21A]/10 transition-colors">
                      <Icon className="h-6 w-6 text-[#08254B]/60 group-hover:text-[#F6B21A] transition-colors" />
                    </div>
                    <p className="text-lg font-black text-[#08254B] mb-2">{label}</p>
                    <p className="text-xs font-bold text-gray-400 leading-relaxed mb-6">{desc}</p>
                 </div>
                
                 <div className="flex items-center text-[#08254B] text-[10px] font-black uppercase tracking-widest group-hover:text-[#F6B21A] transition-colors">
                    Access Portal <ArrowRight className="h-3 w-3 ml-2 transform group-hover:translate-x-1 transition-transform" />
                 </div>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
