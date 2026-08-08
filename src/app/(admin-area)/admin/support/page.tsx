import { requireAdmin } from "@/lib/auth/session";
import { supportTicketRepository } from "@/repositories/support-ticket.repository";
import Link from "next/link";
import { StatusUpdater } from "./status-updater";
import { SeedKnowledgeBase } from "./seed-button";
import { Inbox, ArrowLeft, ShieldCheck, Tag } from "lucide-react";
import { cn } from "@/lib/utils";

const STATUS_STYLE: Record<string, string> = {
  OPEN: "bg-blue-50 text-blue-700 border-blue-200",
  IN_PROGRESS: "bg-[#F6B21A]/10 text-[#08254B] border-[#F6B21A]/30",
  RESOLVED: "bg-emerald-50 text-emerald-700 border-emerald-200",
  CLOSED: "bg-gray-100 text-gray-500 border-gray-200",
};

const PRIORITY_DOT: Record<string, string> = {
  LOW: "bg-gray-400",
  MEDIUM: "bg-blue-500",
  HIGH: "bg-orange-500",
  URGENT: "bg-red-500 animate-pulse",
};

const CATEGORY_LABEL: Record<string, string> = {
  BOOKING: "Booking",
  CANCELLATION_REFUND: "Refund",
  LOYALTY_REWARDS: "Rewards",
  PAYMENT: "Payment",
  OPERATOR_COMPLAINT: "Complaint",
  OTHER: "Other",
};

export default async function AdminSupportPage() {
  await requireAdmin();
  const tickets = await supportTicketRepository.listAll();

  const byStatus = {
    OPEN: tickets.filter((t) => t.status === "OPEN").length,
    IN_PROGRESS: tickets.filter((t) => t.status === "IN_PROGRESS").length,
    RESOLVED: tickets.filter((t) => t.status === "RESOLVED").length,
    CLOSED: tickets.filter((t) => t.status === "CLOSED").length,
  };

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
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-xl">
              <p className="text-[#F6B21A] text-xs font-black uppercase tracking-widest mb-3 flex items-center gap-2">
                <ShieldCheck className="h-4 w-4" /> Admin Console
              </p>
              <h1 className="text-5xl md:text-6xl font-black tracking-tight text-white mb-3 leading-none">Support</h1>
              <p className="text-white/70 text-base md:text-lg font-medium">
                Manage all global customer support tickets and seeding.
              </p>
            </div>
            
            <div className="shrink-0 pb-2">
               <SeedKnowledgeBase />
            </div>
          </div>
        </div>
      </div>

      <div className="container px-6 sm:px-10 -mt-24 relative z-20 max-w-5xl mx-auto space-y-10">
        
        {/* Summary row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {(["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"] as const).map((s) => (
            <div key={s} className="rounded-[1.5rem] bg-white border border-[#EAD8B6]/60 p-6 shadow-xl relative overflow-hidden group hover:-translate-y-1 transition-transform text-center">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><Inbox className="w-16 h-16 text-[#08254B]" /></div>
              <p className="text-[11px] font-black uppercase tracking-widest text-[#08254B]/60 mb-2 mt-4 relative z-10">{s.replace("_", " ")}</p>
              <p className="text-4xl font-black text-[#08254B] relative z-10">{byStatus[s]}</p>
            </div>
          ))}
        </div>

        {tickets.length === 0 ? (
          <div className="rounded-[2.5rem] border-2 border-dashed border-[#EAD8B6] bg-white py-24 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <Inbox className="mx-auto h-16 w-16 text-[#F6B21A]/30 mb-6" />
            <p className="font-black text-3xl text-[#08254B]">No tickets yet</p>
            <p className="mt-3 text-sm font-bold text-gray-500 max-w-sm mx-auto">
              There are currently no support tickets in the system.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {tickets.map((t) => (
              <div
                key={t.id}
                className={cn(
                  "group flex flex-col md:flex-row md:items-center justify-between gap-5 bg-white rounded-[1.5rem] p-5 md:p-6 shadow-[0_4px_20px_-10px_rgba(8,37,75,0.08)] hover:shadow-[0_10px_30px_-10px_rgba(8,37,75,0.12)] transition-all transform hover:-translate-y-0.5 relative overflow-hidden border border-[#EAD8B6]/60",
                )}
              >
                {/* Accent border on hover */}
                <div className="absolute top-0 left-0 w-1.5 h-full bg-[#08254B] group-hover:bg-[#F6B21A] transition-colors duration-300" />
                
                <div className="flex items-center gap-5 min-w-0 pl-2">
                  <div className="w-14 h-14 rounded-full bg-[#08254B]/5 flex items-center justify-center shrink-0 border border-[#08254B]/10">
                     <span className="font-black text-[#08254B] text-xs">
                        {t.user.fullName.substring(0,2).toUpperCase()}
                     </span>
                  </div>
                  <div className="min-w-0">
                    <Link href={`/support/tickets/${t.id}`} className="hover:underline">
                      <p className="text-lg font-black text-[#08254B] truncate mb-1">{t.subject}</p>
                    </Link>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-gray-500">
                      <span className="flex items-center gap-1.5 bg-gray-50 px-2 py-0.5 rounded-md border border-gray-100 font-mono text-[#08254B]">
                        {t.ticketNumber}
                      </span> 
                      &bull; {t.user.fullName} &bull; {t.user.email} &bull; {new Date(t.createdAt).toLocaleDateString("en-IN")}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center flex-wrap gap-4 shrink-0 mt-3 md:mt-0 pl-2 md:pl-0 w-full md:w-auto border-t md:border-none border-gray-100 pt-3 md:pt-0">
                  <div className="flex flex-wrap items-center gap-3 mr-auto md:mr-0">
                    <span className="flex items-center gap-1.5 rounded-md border border-gray-200 bg-gray-50 px-2 py-1 text-[10px] font-black uppercase tracking-widest text-[#08254B]">
                      <Tag className="h-3 w-3 text-gray-400" />
                      {CATEGORY_LABEL[t.category]}
                    </span>
                    <span className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-gray-500">
                      <span className={cn("h-2.5 w-2.5 rounded-sm", PRIORITY_DOT[t.priority])} />
                      {t.priority}
                    </span>
                    <span className={cn("inline-flex items-center rounded border px-3 py-1 text-[10px] font-black uppercase tracking-widest", STATUS_STYLE[t.status])}>
                      {t.status.replace("_", " ")}
                    </span>
                  </div>
                  
                  <div className="shrink-0 flex items-center ml-2 border-l border-gray-100 pl-4">
                    <StatusUpdater ticketId={t.id} current={t.status} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
