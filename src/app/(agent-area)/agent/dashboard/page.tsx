import { requireAgent } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import { Ticket, Clock, Users, ArrowRight, Activity } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

const STATUS_STYLE: Record<string, string> = {
  OPEN: "bg-blue-50 text-blue-700 border-blue-200",
  IN_PROGRESS: "bg-[#F6B21A]/10 text-[#08254B] border-[#F6B21A]/30",
  RESOLVED: "bg-emerald-50 text-emerald-700 border-emerald-200",
  CLOSED: "bg-gray-100 text-gray-500 border-gray-200",
};

const PRIORITY_DOT: Record<string, string> = {
  LOW: "bg-slate-400",
  MEDIUM: "bg-blue-500",
  HIGH: "bg-orange-500",
  URGENT: "bg-red-500",
};

export default async function AgentDashboardPage() {
  const { userId, role } = await requireAgent();

  const where = role === "ADMIN" ? {} : { assignedAgentId: userId };

  const [open, inProgress, resolved, recent] = await Promise.all([
    prisma.serviceTicket.count({ where: { ...where, status: "OPEN" } }),
    prisma.serviceTicket.count({ where: { ...where, status: "IN_PROGRESS" } }),
    prisma.serviceTicket.count({ where: { ...where, status: "RESOLVED" } }),
    prisma.serviceTicket.findMany({
      where: { ...where, status: { in: ["OPEN", "IN_PROGRESS"] } },
      orderBy: [{ priority: "desc" }, { createdAt: "asc" }],
      take: 10,
      include: { user: { select: { fullName: true } } },
    }),
  ]);

  const stats = [
    { label: "Currently Open", value: open, color: "text-blue-600", bg: "bg-blue-50 border border-blue-100" },
    { label: "In Progress", value: inProgress, color: "text-[#08254B]", bg: "bg-[#08254B]/5" },
    { label: "Resolved", value: resolved, color: "text-emerald-700", bg: "bg-emerald-50 border border-emerald-100" },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8EE] pb-24">
      {/* ── Premium High-End Header ── */}
      <div className="bg-[#08254B] shadow-2xl relative z-10 pt-10 pb-40 rounded-b-[3rem] border-b border-[#EAD8B6]/20">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        
        <div className="container px-6 sm:px-10 max-w-6xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mt-4">
            <div className="max-w-xl">
              <p className="text-[#F6B21A] text-xs font-black uppercase tracking-widest mb-3 flex items-center gap-2">
                <Activity className="h-4 w-4" /> Agent Operations
              </p>
              <h1 className="text-5xl md:text-6xl font-black tracking-tight text-white mb-3 leading-none">Support Queue</h1>
              <p className="text-white/70 text-base md:text-lg font-medium">
                Manage incoming tickets, track resolutions, and support travelers.
              </p>
            </div>
            
            <div className="shrink-0 pb-2 flex flex-col sm:flex-row gap-4">
               <Link href="/agent/users" className="inline-flex items-center justify-center rounded-[1rem] bg-white/10 border border-white/20 px-5 py-3 text-sm font-black text-white hover:bg-white/20 transition-all">
                <Users className="h-4 w-4 mr-2" /> User Search
               </Link>
               <Link href="/agent/tickets" className="inline-flex items-center justify-center rounded-[1rem] bg-[#F6B21A] text-[#08254B] px-5 py-3 text-sm font-black hover:bg-[#F6B21A]/90 transition-all shadow-[0_4px_20px_-5px_rgba(246,178,26,0.4)]">
                View All Tickets <ArrowRight className="h-4 w-4 ml-2" />
               </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container px-6 sm:px-10 -mt-24 relative z-20 max-w-6xl mx-auto space-y-10">
        
        {/* Top Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="rounded-[1.5rem] bg-white border border-[#EAD8B6]/60 p-6 shadow-xl transform hover:-translate-y-1 transition-all duration-300 relative group overflow-hidden flex flex-col justify-between min-h-[140px]">
              <div className={cn("absolute bottom-0 left-0 right-0 h-1 transition-all duration-300 opacity-50 group-hover:opacity-100", s.bg)} />
              <p className="text-[11px] font-black uppercase tracking-widest text-[#08254B]/60 leading-tight mb-4">{s.label}</p>
              <div>
                <p className={cn("text-5xl font-black tracking-tighter truncate mb-1", s.color)}>{s.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tickets List */}
        {recent.length === 0 ? (
          <div className="rounded-[2.5rem] border-2 border-dashed border-[#EAD8B6] bg-white py-24 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <Ticket className="mx-auto h-16 w-16 text-[#F6B21A]/30 mb-6" />
            <p className="font-black text-3xl text-[#08254B]">Inbox Zero</p>
            <p className="mt-3 text-sm font-bold text-gray-500 max-w-sm mx-auto">You have no active tickets in your queue. Everything is up to date.</p>
          </div>
        ) : (
          <div className="space-y-4">
            <h2 className="text-lg font-black text-[#08254B] uppercase tracking-widest pl-2 mb-2 flex items-center gap-2">
              <Clock className="h-5 w-5 text-[#F6B21A]" />
              Active Tickets
            </h2>
            {recent.map((t) => (
              <Link
                key={t.id}
                href={`/agent/tickets/${t.id}`}
                className="block bg-white rounded-[1.5rem] p-5 md:p-6 shadow-[0_4px_20px_-10px_rgba(8,37,75,0.08)] hover:shadow-[0_10px_30px_-10px_rgba(8,37,75,0.12)] transition-all transform hover:-translate-y-0.5 relative group overflow-hidden border border-[#EAD8B6]/60"
              >
                {/* Accent border on hover */}
                <div className="absolute top-0 left-0 w-1.5 h-full bg-[#08254B] group-hover:bg-[#F6B21A] transition-colors duration-300" />
                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pl-2">
                  <div className="flex items-start gap-4 min-w-0">
                    <div className="flex flex-col gap-1 items-center justify-center shrink-0 w-20 pt-1">
                      <span className="text-[10px] font-black tracking-widest uppercase text-gray-400">TKT #</span>
                      <span className="text-sm font-black font-mono text-[#08254B]">{String(t.ticketSeq).padStart(5, "0")}</span>
                    </div>
                    
                    <div className="w-px h-12 border-l border-dashed border-[#EAD8B6]/50 mx-2 hidden md:block" />

                    <div className="min-w-0 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={cn("inline-flex items-center rounded border px-2 py-0.5 text-[9px] font-black uppercase tracking-widest", STATUS_STYLE[t.status] || STATUS_STYLE["OPEN"])}>
                          {t.status.replace("_", " ")}
                        </span>
                        <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase text-gray-500 bg-gray-50 border border-gray-200 px-2 py-0.5 rounded">
                          <span className={cn("h-2.5 w-2.5 rounded-full shadow-inner", PRIORITY_DOT[t.priority] || PRIORITY_DOT["LOW"])} />
                          {t.priority}
                        </span>
                      </div>
                      <p className="truncate text-base font-black text-[#08254B] group-hover:text-[#F6B21A] transition-colors">{t.subject}</p>
                      <p className="text-[11px] font-bold text-gray-400 flex items-center gap-2">
                         <span className="text-[#08254B] bg-[#08254B]/5 px-2 py-0.5 rounded-md">{t.user.fullName}</span> 
                         &bull; {new Date(t.createdAt).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit"})}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-start md:items-end justify-center shrink-0 bg-gray-50 md:bg-transparent p-3 md:p-0 rounded-xl mt-2 md:mt-0 ml-10 md:ml-0">
                     <div className="w-10 h-10 rounded-full bg-[#08254B]/5 flex items-center justify-center group-hover:bg-[#F6B21A]/10 transition-colors">
                        <ArrowRight className="h-4 w-4 text-[#08254B]/40 group-hover:text-[#F6B21A] transition-colors" />
                     </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
