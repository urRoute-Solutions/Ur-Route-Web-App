import { requireAuth } from "@/lib/auth/session";
import { supportTicketRepository } from "@/repositories/support-ticket.repository";
import { userRepository } from "@/repositories/user.repository";
import Link from "next/link";
import { MessageSquare, ChevronRight, Ticket, ArrowLeft, LifeBuoy } from "lucide-react";
import { cn } from "@/lib/utils";
import { RaiseTicketDialog } from "./raise-ticket-dialog";

const STATUS_STYLE: Record<string, string> = {
  OPEN: "bg-blue-50 text-blue-700 border-blue-200",
  IN_PROGRESS: "bg-[#F6B21A]/10 text-[#08254B] border-[#F6B21A]",
  RESOLVED: "bg-emerald-50 text-emerald-700 border-emerald-200",
  CLOSED: "bg-gray-100 text-gray-500 border-gray-200",
};

const PRIORITY_DOT: Record<string, string> = {
  LOW: "bg-slate-400",
  MEDIUM: "bg-blue-500",
  HIGH: "bg-orange-500",
  URGENT: "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]",
};

const CATEGORY_LABEL: Record<string, string> = {
  BOOKING: "Booking",
  CANCELLATION_REFUND: "Cancellation / Refund",
  LOYALTY_REWARDS: "Loyalty Rewards",
  PAYMENT: "Payment",
  OPERATOR_COMPLAINT: "Operator Complaint",
  OTHER: "General",
};

export default async function MyTicketsPage() {
  const { userId } = await requireAuth();
  const [tickets, user] = await Promise.all([
    supportTicketRepository.listByUser(userId),
    userRepository.findById(userId),
  ]);

  return (
    <div className="min-h-screen bg-[#FFF8EE] pb-20">
      {/* Premium Header */}
      <div className="bg-[#08254B] shadow-2xl relative z-10 pt-[104px] pb-12 rounded-b-[2rem] border-b border-[#EAD8B6]/20">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        
        <div className="container relative z-10 px-4 md:px-8">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
            <Link href="/dashboard" className="inline-flex items-center justify-center gap-1.5 text-[11px] font-black uppercase tracking-widest text-[#F6B21A] hover:text-white transition-colors mb-6 group">
              <div className="w-6 h-6 rounded-full bg-[#F6B21A]/10 border border-[#F6B21A]/20 flex items-center justify-center group-hover:bg-[#F6B21A] group-hover:border-[#F6B21A] transition-colors">
                <ArrowLeft className="h-3 w-3 text-[#F6B21A] group-hover:text-[#08254B]" />
              </div>
              Back to Dashboard
            </Link>
            
            <div className="w-14 h-14 rounded-2xl bg-[#FFF8EE] border border-[#EAD8B6]/20 flex items-center justify-center mb-4 shadow-lg">
              <LifeBuoy className="h-6 w-6 text-[#F6B21A]" />
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-2">My Support Tickets</h1>
            <p className="text-white/60 text-sm font-semibold max-w-md mb-8">
              Track the status of your support requests, follow up with agents, or raise a new issue.
            </p>
            
            <RaiseTicketDialog urid={user?.urid ?? null} />
          </div>
        </div>
      </div>

      <div className="container py-10 px-4 md:px-8 max-w-3xl -mt-8 relative z-20">
        {tickets.length === 0 ? (
          <div className="bg-white rounded-[2.5rem] shadow-xl border flex flex-col items-center justify-center text-center py-20 px-4" style={{ borderColor: "#EAD8B6" }}>
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FFF8EE] mb-6 shadow-inner">
              <Ticket className="h-10 w-10 text-[#F6B21A]/50" />
            </div>
            <p className="font-black text-3xl text-[#08254B] mb-2">No tickets yet</p>
            <p className="text-sm font-bold text-gray-500 max-w-sm mx-auto">
              You haven't raised any support tickets yet. You can use the chat widget or raise a new ticket to get started.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {tickets.map((t) => (
              <Link
                key={t.id}
                href={`/support/tickets/${t.id}`}
                className="group flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white rounded-[1.5rem] p-5 md:p-6 overflow-hidden shadow-[0_4px_20px_-10px_rgba(8,37,75,0.08)] hover:shadow-[0_10px_30px_-10px_rgba(8,37,75,0.12)] transition-all duration-300 transform hover:-translate-y-0.5 relative"
                style={{ border: "1px solid #EAD8B6" }}
              >
                {/* Accent border on hover */}
                <div className="absolute top-0 left-0 w-1.5 h-full bg-[#08254B] group-hover:bg-[#F6B21A] transition-colors duration-300" />
                
                <div className="flex items-start gap-4 min-w-0 flex-1">
                  <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#08254B]/5 border border-[#EAD8B6]/50 group-hover:bg-[#FFF8EE] group-hover:border-[#F6B21A]/50 transition-colors">
                    <MessageSquare className="h-4 w-4 text-[#08254B]" />
                  </div>
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-black font-mono tracking-widest text-[#08254B]">
                        {t.ticketNumber}
                      </span>
                      <span className={cn("rounded-full border px-2 py-0.5 text-[8.5px] font-black uppercase tracking-widest", STATUS_STYLE[t.status])}>
                        {t.status.replace("_", " ")}
                      </span>
                      <span className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md bg-gray-50 border border-gray-100 text-gray-500">
                        <span className={cn("h-1 w-1 rounded-full", PRIORITY_DOT[t.priority])} />
                        {t.priority}
                      </span>
                    </div>
                    <p className="truncate text-base font-black text-[#08254B] group-hover:text-[#F6B21A] transition-colors">{t.subject}</p>
                    <p className="text-[11px] font-bold text-gray-400 flex items-center gap-2">
                      <span className="text-[#08254B] bg-[#08254B]/5 px-1.5 py-0.5 rounded text-[10px]">{CATEGORY_LABEL[t.category]}</span>
                       &bull; {new Date(t.createdAt).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                </div>
                
                <div className="self-end md:self-center shrink-0 w-8 h-8 rounded-full bg-white border border-[#EAD8B6] flex items-center justify-center group-hover:bg-[#F6B21A] group-hover:border-[#F6B21A] transition-colors shadow-sm ml-auto">
                  <ChevronRight className="h-4 w-4 text-[#08254B]" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
