import { requireOperator } from "@/lib/auth/session";
import { bookingRepository } from "@/repositories/booking.repository";
import { Badge } from "@/components/ui/badge";
import { BookOpen, ArrowLeft, ArrowRight, Ticket, Users } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default async function OperatorBookingsPage() {
  const { operatorId } = await requireOperator();
  const [bookings, total] = await bookingRepository.listByOperator(operatorId, { page: 1, pageSize: 50 });

  function statusVariant(status: string) {
    if (status === "CONFIRMED") return "bg-emerald-50 text-emerald-700 border-emerald-200";
    if (status === "CANCELLED") return "bg-red-50 text-red-700 border-red-200";
    if (status === "PENDING") return "bg-[#F6B21A]/20 text-[#08254B] border-[#F6B21A]";
    return "bg-gray-100 text-gray-500 border-gray-200";
  }

  return (
    <div className="min-h-screen bg-[#FFF8EE] pb-20">
      {/* Premium Header */}
      <div className="bg-[#08254B] shadow-2xl relative z-10 pt-10 pb-20 rounded-b-[2.5rem] border-b border-[#EAD8B6]/20">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        
        <div className="container px-4 sm:px-8 max-w-6xl mx-auto relative z-10">
          <Link href="/operator/dashboard" className="inline-flex items-center justify-center gap-1.5 text-[11px] font-black uppercase tracking-widest text-[#F6B21A] hover:text-white transition-colors mb-6 group">
              <div className="w-6 h-6 rounded-full bg-[#F6B21A]/10 border border-[#F6B21A]/20 flex items-center justify-center group-hover:bg-[#F6B21A] group-hover:border-[#F6B21A] transition-colors">
                <ArrowLeft className="h-3 w-3 text-[#F6B21A] group-hover:text-[#08254B]" />
              </div>
              Back to Dashboard
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-[#F6B21A] text-[11px] font-black uppercase tracking-widest mb-2 flex items-center gap-2">
                <BookOpen className="h-3.5 w-3.5" /> Bookings Directory
              </p>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-2">Bookings</h1>
              <p className="text-white/60 text-sm font-semibold mt-1">
                View and manage all tickets booked by travelers for your trips.
              </p>
            </div>
            
            <div className="flex flex-col items-start sm:items-end p-4 rounded-2xl bg-white/5 border border-white/10 shrink-0">
               <p className="text-[11px] font-black uppercase tracking-widest text-[#F6B21A] opacity-80 mb-1">Total Bookings</p>
               <p className="text-3xl font-black text-white">{total}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container px-4 sm:px-8 -mt-10 max-w-6xl mx-auto relative z-20">
        {bookings.length === 0 ? (
          <div className="bg-white rounded-[2.5rem] shadow-xl border flex flex-col items-center justify-center text-center py-20 px-4" style={{ borderColor: "#EAD8B6" }}>
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FFF8EE] mb-6 shadow-inner">
              <Ticket className="h-10 w-10 text-[#F6B21A]/50" />
            </div>
            <p className="font-black text-3xl text-[#08254B] mb-2">No bookings yet</p>
            <p className="text-sm font-bold text-gray-500 max-w-sm mx-auto mb-8">
              Bookings will automatically appear here once travelers book your active trips.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((b) => (
              <div key={b.id} className="bg-white rounded-[1.5rem] p-5 md:p-6 overflow-hidden shadow-[0_4px_20px_-10px_rgba(8,37,75,0.08)] hover:shadow-[0_10px_30px_-10px_rgba(8,37,75,0.12)] transition-all transform hover:-translate-y-0.5 relative group flex flex-col md:flex-row md:items-center justify-between gap-5" style={{ border: "1px solid #EAD8B6" }}>
                {/* Accent border on hover */}
                <div className="absolute top-0 left-0 w-1.5 h-full bg-[#08254B] group-hover:bg-[#F6B21A] transition-colors duration-300" />
                
                <div className="flex items-start gap-4 min-w-0 pl-2">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#08254B]/5 border border-[#EAD8B6]/50 group-hover:bg-[#FFF8EE] group-hover:border-[#F6B21A]/50 transition-colors">
                    <Ticket className="h-5 w-5 text-[#08254B] -rotate-45" />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">PNR</p>
                    <p className="font-mono text-xl font-black text-[#08254B] group-hover:text-[#F6B21A] transition-colors">{b.pnr}</p>
                    
                    <p className="text-[11px] font-bold text-gray-400 flex items-center gap-1.5 pt-1">
                      <span className="flex items-center gap-1 text-[#08254B] bg-[#08254B]/5 px-2 py-0.5 rounded-md">
                         <Users className="h-3 w-3" /> {b.passengerCount} pax
                      </span> 
                      &bull; {new Date(b.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                </div>
                
                {/* Stub divider */}
                <div className="hidden md:flex flex-col justify-between items-center relative w-6 self-stretch">
                   <div className="w-px h-full border-r-2 border-dashed border-gray-200" />
                   <div className="w-4 h-4 rounded-full bg-[#FFF8EE] absolute -top-8 border-b border-[#EAD8B6]" />
                   <div className="w-4 h-4 rounded-full bg-[#FFF8EE] absolute -bottom-8 border-t border-[#EAD8B6]" />
                </div>
                
                {/* Mobile Stub divider */}
                <div className="md:hidden border-t border-dashed border-gray-200 relative w-full h-1 mt-2">
                   <div className="w-4 h-4 rounded-full bg-[#FFF8EE] absolute -left-7 -top-2 border-r border-[#EAD8B6]" />
                   <div className="w-4 h-4 rounded-full bg-[#FFF8EE] absolute -right-7 -top-2 border-l border-[#EAD8B6]" />
                </div>
                
                <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center shrink-0 w-full md:w-32 py-1 md:py-0 pl-1 md:pl-0 mt-3 md:mt-0">
                  <span className={cn("px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-md border text-center mb-0 md:mb-3", statusVariant(b.status))}>
                    {b.status}
                  </span>
                  
                  <div className="text-right">
                    <p className="text-[9px] font-black uppercase tracking-widest text-gray-400 md:mb-0.5">Total Fare</p>
                    <p className="text-2xl font-black text-[#08254B]">₹{(b.totalFareMinor / 100).toFixed(0)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {total > 50 && <p className="text-[10px] font-black uppercase tracking-widest text-center text-gray-400 mt-8 mb-4">Showing 50 of {total} bookings</p>}
      </div>
    </div>
  );
}
