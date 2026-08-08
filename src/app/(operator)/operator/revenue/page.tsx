import { requireOperator } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import { TrendingUp, IndianRupee, BookOpen, Users, ArrowLeft, Wallet, Receipt, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

function fmt(minor: number) {
  return `₹${(minor / 100).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}

const STATUS_BADGE: Record<string, string> = {
  CONFIRMED: "bg-emerald-50 border-emerald-200 text-emerald-700",
  COMPLETED: "bg-blue-50 border-blue-200 text-blue-700",
  PENDING: "bg-[#F6B21A]/10 border-[#F6B21A]/30 text-[#08254B]",
  CANCELLED: "bg-red-50 border-red-200 text-red-700",
};

export default async function RevenuePage() {
  const { operatorId } = await requireOperator();

  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - 7);

  const [allTime, thisMonth, thisWeek, recent, uniqueTravelers] = await Promise.all([
    prisma.booking.aggregate({
      where: { operatorId, status: { in: ["CONFIRMED", "COMPLETED"] } },
      _sum: { totalFareMinor: true },
      _count: { id: true },
    }),
    prisma.booking.aggregate({
      where: {
        operatorId,
        status: { in: ["CONFIRMED", "COMPLETED"] },
        createdAt: { gte: monthStart },
      },
      _sum: { totalFareMinor: true },
      _count: { id: true },
    }),
    prisma.booking.aggregate({
      where: {
        operatorId,
        status: { in: ["CONFIRMED", "COMPLETED"] },
        createdAt: { gte: weekStart },
      },
      _sum: { totalFareMinor: true },
    }),
    prisma.booking.findMany({
      where: { operatorId, status: { in: ["CONFIRMED", "COMPLETED", "PENDING", "CANCELLED"] } },
      orderBy: { createdAt: "desc" },
      take: 25,
      include: {
        user: { select: { fullName: true } },
        trip: { include: { route: { select: { origin: true, destination: true } } } },
      },
    }),
    prisma.booking.groupBy({
      by: ["userId"],
      where: { operatorId, status: { in: ["CONFIRMED", "COMPLETED"] } },
    }),
  ]);

  const stats = [
    {
      label: "All-Time Revenue",
      value: fmt(allTime._sum.totalFareMinor ?? 0),
      sub: `${allTime._count.id} lifetime bookings`,
      icon: IndianRupee,
      color: "text-emerald-600",
      iconBg: "bg-emerald-100",
    },
    {
      label: "This Month",
      value: fmt(thisMonth._sum.totalFareMinor ?? 0),
      sub: `${thisMonth._count.id} bookings in ${now.toLocaleString("en-US", { month: "long" })}`,
      icon: TrendingUp,
      color: "text-[#08254B]",
      iconBg: "bg-[#08254B]/10",
    },
    {
      label: "Last 7 Days",
      value: fmt(thisWeek._sum.totalFareMinor ?? 0),
      sub: "rolling week performance",
      icon: BookOpen,
      color: "text-[#F6B21A]",
      iconBg: "bg-[#F6B21A]/20",
    },
    {
      label: "Unique Travelers",
      value: uniqueTravelers.length.toString(),
      sub: "paid at least once globally",
      icon: Users,
      color: "text-blue-600",
      iconBg: "bg-blue-100",
    },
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
                <Wallet className="h-4 w-4" /> Financial Ledger
              </p>
              <h1 className="text-5xl md:text-6xl font-black tracking-tight text-white mb-3 leading-none">Revenue</h1>
              <p className="text-white/70 text-base md:text-lg font-medium">
                Earnings generated exclusively from completed and confirmed bookings.
              </p>
            </div>
            
            <div className="flex items-center gap-4 bg-white/5 border border-white/10 px-6 py-4 rounded-[1.5rem] shrink-0 shadow-lg backdrop-blur-md">
               <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0 border border-emerald-500/30">
                 <IndianRupee className="h-6 w-6 text-emerald-400" />
               </div>
               <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500/70">Month to Date</span>
                  <p className="text-white text-2xl tracking-tighter font-black">
                     {fmt(thisMonth._sum.totalFareMinor ?? 0)}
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
            <div key={s.label} className="rounded-[1.5rem] bg-white border border-[#EAD8B6]/60 p-6 shadow-xl transform hover:-translate-y-1 transition-all duration-300 relative group overflow-hidden flex flex-col justify-between h-full min-h-[150px]">
              {/* Accent colored line bottom */}
              <div className={cn("absolute bottom-0 left-0 right-0 h-1 transition-all duration-300 opacity-50 group-hover:opacity-100", s.iconBg)} />
              
              <div className="flex justify-between items-start mb-6">
                 <p className="text-[11px] font-black uppercase tracking-widest text-[#08254B]/60 leading-tight w-2/3">{s.label}</p>
                 <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl shrink-0 transition-transform group-hover:scale-110", s.iconBg, s.color)}>
                   <s.icon className="h-4 w-4" />
                 </div>
              </div>
              
              <div>
                <p className={cn("text-3xl md:text-4xl font-black tracking-tighter truncate mb-1", s.color)}>{s.value}</p>
                <p className="text-xs font-bold text-gray-400">{s.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Recent bookings table */}
        <div className="bg-white rounded-[2rem] p-8 shadow-xl border overflow-hidden" style={{ borderColor: "#EAD8B6" }}>
          <div className="flex items-center justify-between mb-8 pb-5 border-b border-gray-100">
             <div className="flex items-center gap-3">
                <Receipt className="h-6 w-6 text-[#08254B]" />
                <div>
                  <h2 className="text-lg font-black text-[#08254B] uppercase tracking-widest">Transaction Log</h2>
                  <p className="text-xs font-bold text-gray-400 mt-1">Live feed of the latest 25 ticket sales across your network.</p>
                </div>
             </div>
             
             <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200">
                <CreditCard className="h-4 w-4 text-gray-400" />
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Live Sync</span>
             </div>
          </div>
          
          <div className="overflow-x-auto w-full">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  {["PNR / Ref ID", "Traveler", "Route", "Transaction Date", "Amount Executed", "Status"].map((h) => (
                    <th key={h} className="px-5 py-4 text-left text-[11px] font-black uppercase tracking-widest text-gray-400 border-b-2 border-gray-100 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recent.map((b) => (
                  <tr key={b.id} className="hover:bg-[#FFF8EE]/50 transition-colors relative group">
                    <td className="px-5 py-5 text-[13px] font-black font-mono text-[#08254B] relative whitespace-nowrap">
                       {/* Accent Hover Line */}
                       <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#08254B] opacity-0 group-hover:opacity-100 transition-opacity" />
                       {b.pnr}
                    </td>
                    <td className="px-5 py-5 text-[13px] font-black text-[#08254B] whitespace-nowrap">{b.user.fullName}</td>
                    <td className="px-5 py-5 text-xs font-bold text-gray-500 whitespace-nowrap">
                      {b.trip.route.origin} <span className="text-gray-300 mx-1">→</span> {b.trip.route.destination}
                    </td>
                    <td className="px-5 py-5 text-xs font-bold text-gray-400 whitespace-nowrap">
                      {new Date(b.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </td>
                    <td className="px-5 py-5 text-[15px] font-black text-emerald-600 whitespace-nowrap">{fmt(b.totalFareMinor)}</td>
                    <td className="px-5 py-5 whitespace-nowrap">
                      <span className={cn("inline-flex items-center rounded-md border px-2.5 py-1 text-[9px] font-black uppercase tracking-widest", STATUS_BADGE[b.status])}>
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {recent.length === 0 && (
              <div className="py-24 text-center">
                 <Receipt className="mx-auto h-12 w-12 text-gray-200 mb-4" />
                 <p className="text-xl font-black text-[#08254B]">No transactions found</p>
                 <p className="text-sm font-bold text-gray-400 mt-2">Revenue data will start appearing once your first ticket is sold.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
