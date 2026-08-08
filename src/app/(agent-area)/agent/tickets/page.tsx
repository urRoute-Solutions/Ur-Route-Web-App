"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Ticket, RefreshCw, Inbox, ArrowRight, Bot } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface QueueTicket {
  id: string;
  ticketNumber: string;
  subject: string;
  status: string;
  priority: string;
  category: string;
  isBotHandled: boolean;
  createdAt: string;
  user: { fullName: string; email: string };
  assignedAgent: { fullName: string } | null;
  _count: { messages: number };
}

const PRIORITY_ORDER: Record<string, number> = { URGENT: 0, HIGH: 1, MEDIUM: 2, LOW: 3 };
const PRIORITY_DOT: Record<string, string> = {
  LOW: "bg-slate-400",
  MEDIUM: "bg-blue-500",
  HIGH: "bg-orange-500",
  URGENT: "bg-red-500",
};

const STATUS_STYLE: Record<string, string> = {
  OPEN: "bg-blue-50 text-blue-700 border-blue-200",
  IN_PROGRESS: "bg-[#F6B21A]/10 text-[#08254B] border-[#F6B21A]/30",
  RESOLVED: "bg-emerald-50 text-emerald-700 border-emerald-200",
  CLOSED: "bg-gray-100 text-gray-500 border-gray-200",
};

function TicketRow({ t, href }: { t: QueueTicket; href: string }) {
  return (
    <Link
      href={href}
      className="block bg-white rounded-[1.5rem] p-5 md:p-6 shadow-[0_4px_20px_-10px_rgba(8,37,75,0.08)] hover:shadow-[0_10px_30px_-10px_rgba(8,37,75,0.12)] transition-all transform hover:-translate-y-0.5 relative group overflow-hidden border border-[#EAD8B6]/60"
    >
      {/* Accent border on hover */}
      <div className="absolute top-0 left-0 w-1.5 h-full bg-[#08254B] group-hover:bg-[#F6B21A] transition-colors duration-300" />
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pl-2">
        <div className="flex items-start gap-4 min-w-0">
          <div className="flex flex-col gap-1 items-center justify-center shrink-0 w-20 pt-1">
            <span className="text-[10px] font-black tracking-widest uppercase text-gray-400">TKT #</span>
            <span className="text-sm font-black font-mono text-[#08254B]">{t.ticketNumber.replace("TKT-", "")}</span>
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
              {t.isBotHandled && (
                <span className="flex items-center gap-1 text-[10px] font-black uppercase text-purple-600 bg-purple-50 border border-purple-200 px-2 py-0.5 rounded">
                  <Bot className="h-3 w-3" /> BOT
                </span>
              )}
            </div>
            <p className="truncate text-base font-black text-[#08254B] group-hover:text-[#F6B21A] transition-colors">{t.subject}</p>
            <p className="text-[11px] font-bold text-gray-400 flex items-center gap-2">
               <span className="text-[#08254B] bg-[#08254B]/5 px-2 py-0.5 rounded-md truncate max-w-[120px] sm:max-w-none">{t.user.fullName}</span> 
               &bull; {t._count.messages} message(s)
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
  );
}

export default function AgentTicketsPage() {
  const [tickets, setTickets] = useState<QueueTicket[]>([]);
  const [unclaimed, setUnclaimed] = useState<QueueTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [claiming, setClaiming] = useState<string | null>(null);

  const fetchQueue = useCallback(async () => {
    const res = await fetch("/api/support/agent/queue");
    if (res.ok) {
      const json = await res.json();
      setTickets(json.data?.tickets ?? []);
      setUnclaimed(json.data?.unclaimed ?? []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchQueue();
    const interval = setInterval(fetchQueue, 5000);
    return () => clearInterval(interval);
  }, [fetchQueue]);

  async function claimTicket(ticketId: string) {
    setClaiming(ticketId);
    const res = await fetch(`/api/support/tickets/${ticketId}/claim`, { method: "POST" });
    setClaiming(null);
    if (res.ok) {
      toast.success("Ticket claimed — it's now in your queue");
      fetchQueue();
    } else {
      toast.error("Could not claim ticket");
    }
  }

  const sorted = [...tickets].sort(
    (a, b) => (PRIORITY_ORDER[a.priority] ?? 9) - (PRIORITY_ORDER[b.priority] ?? 9)
  );

  return (
    <div className="min-h-screen bg-[#FFF8EE] pb-24">
      {/* ── Premium High-End Header ── */}
      <div className="bg-[#08254B] shadow-2xl relative z-10 pt-10 pb-40 rounded-b-[3rem] border-b border-[#EAD8B6]/20">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        
        <div className="container px-6 sm:px-10 max-w-6xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mt-12">
            <div className="max-w-xl">
              <p className="text-[#F6B21A] text-xs font-black uppercase tracking-widest mb-3 flex items-center gap-2">
                <Ticket className="h-4 w-4" /> Agent Operations
              </p>
              <h1 className="text-5xl md:text-6xl font-black tracking-tight text-white mb-3 leading-none">My Queue</h1>
              <p className="text-white/70 text-base font-medium flex items-center gap-2">
                Live updates — Refreshes every 5 seconds 
                {loading && <RefreshCw className="h-4 w-4 animate-spin text-[#F6B21A]" />}
              </p>
            </div>
            
            <div className="shrink-0 pb-2">
               <button 
                 onClick={fetchQueue}
                 className="inline-flex items-center justify-center rounded-[1rem] bg-white/10 border border-white/20 px-5 py-3 text-sm font-black text-white hover:bg-white/20 transition-all focus:outline-none"
               >
                <RefreshCw className={cn("h-4 w-4 mr-2", loading && "animate-spin")} /> Refresh Queue
               </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container px-6 sm:px-10 -mt-24 relative z-20 max-w-6xl mx-auto space-y-10">
        {/* Unclaimed bot tickets */}
        {!loading && unclaimed.length > 0 && (
          <div className="bg-white rounded-[2rem] p-6 sm:p-8 shadow-xl border border-purple-100">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Bot className="h-5 w-5 text-purple-500" />
                  <h2 className="text-xl font-black text-[#08254B] uppercase tracking-widest">Unclaimed Auto-Replies</h2>
                  <span className="rounded-full bg-purple-100 border border-purple-200 text-purple-700 px-3 py-0.5 text-xs font-black">
                    {unclaimed.length}
                  </span>
                </div>
                <p className="text-sm font-medium text-gray-500">
                  These tickets were answered by the bot while no agent was available. Click Claim to take over.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              {unclaimed.map((t) => (
                <div
                  key={t.id}
                  className="flex flex-col md:flex-row md:items-center justify-between gap-5 rounded-[1.5rem] border border-purple-100 bg-purple-50/30 p-5 md:p-6"
                >
                  <div className="flex items-start gap-4 min-w-0">
                    <div className="flex flex-col gap-1 items-center justify-center shrink-0 w-20 pt-1">
                      <span className="text-[10px] font-black tracking-widest uppercase text-purple-400">TKT #</span>
                      <span className="text-sm font-black font-mono text-purple-900">{t.ticketNumber.replace("TKT-", "")}</span>
                    </div>
                    
                    <div className="w-px h-12 border-l border-dashed border-purple-200 mx-2 hidden md:block" />

                    <div className="min-w-0 space-y-2">
                       <div className="flex flex-wrap items-center gap-2">
                        <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase text-gray-500 bg-white border border-gray-200 px-2 py-0.5 rounded">
                          <span className={cn("h-2.5 w-2.5 rounded-full shadow-inner", PRIORITY_DOT[t.priority] || PRIORITY_DOT["LOW"])} />
                          {t.priority}
                        </span>
                      </div>
                      <p className="text-base font-black text-[#08254B] truncate">{t.subject}</p>
                      <p className="text-[11px] font-bold text-gray-500 flex items-center gap-2">
                         <span className="text-[#08254B] bg-white border border-gray-100 px-2 py-0.5 rounded-md truncate max-w-[120px] sm:max-w-none">{t.user.fullName}</span> 
                         &bull; {t._count.messages} message(s)
                      </p>
                    </div>
                  </div>
                  
                  <div className="shrink-0 flex items-center mt-2 md:mt-0">
                    <button
                      onClick={() => claimTicket(t.id)}
                      disabled={claiming === t.id}
                      className="inline-flex items-center justify-center rounded-[1rem] bg-[#F6B21A] text-[#08254B] px-6 py-2.5 text-sm font-black hover:bg-[#F6B21A]/90 transition-all shadow-[0_4px_20px_-5px_rgba(246,178,26,0.4)] disabled:opacity-50 disabled:shadow-none min-w-[120px]"
                    >
                      {claiming === t.id ? "Claiming..." : "Claim Ticket"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* My Queue Tickets List */}
        <div>
          {loading && sorted.length === 0 ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-28 rounded-[1.5rem] border border-[#EAD8B6]/60 bg-white/50 animate-pulse" />
              ))}
            </div>
          ) : sorted.length === 0 ? (
            <div className="rounded-[2.5rem] border-2 border-dashed border-[#EAD8B6] bg-white py-24 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] mt-6">
              <Inbox className="mx-auto h-16 w-16 text-[#F6B21A]/30 mb-6" />
              <p className="font-black text-3xl text-[#08254B]">Queue is empty</p>
              <p className="mt-3 text-sm font-bold text-gray-500 max-w-sm mx-auto">
                New tickets assigned to you will appear here automatically.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
               {unclaimed.length > 0 && (
                 <h2 className="text-lg font-black text-[#08254B] uppercase tracking-widest pl-2 mb-4 flex items-center gap-2 mt-4">
                   <Ticket className="h-5 w-5 text-[#F6B21A]" />
                   Current Work
                 </h2>
               )}
              {sorted.map((t) => (
                <TicketRow key={t.id} t={t} href={`/agent/tickets/${t.id}`} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
