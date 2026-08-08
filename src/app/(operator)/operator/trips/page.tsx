import { requireOperator } from "@/lib/auth/session";
import { tripRepository } from "@/repositories/trip.repository";
import { routeRepository } from "@/repositories/route.repository";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Bus, Plus, Clock, ArrowRight, ClipboardList, CalendarDays } from "lucide-react";
import { TripActionButtons } from "./trip-action-buttons";
import { cn } from "@/lib/utils";

export default async function OperatorTripsPage() {
  const { operatorId } = await requireOperator();
  const [[trips, total], [routes]] = await Promise.all([
    tripRepository.listByOperator(operatorId, { page: 1, pageSize: 50 }),
    routeRepository.listByOperator(operatorId, { page: 1, pageSize: 100 }),
  ]);

  const routeMap = Object.fromEntries(routes.map((r) => [r.id, r]));

  function statusVariant(status: string) {
    if (status === "SCHEDULED") return "bg-blue-50 text-blue-700 border-blue-200";
    if (status === "CANCELLED") return "bg-red-50 text-red-700 border-red-200";
    if (status === "DEPARTED") return "bg-[#F6B21A]/20 text-[#08254B] border-[#F6B21A]";
    if (status === "ARRIVED") return "bg-emerald-50 text-emerald-700 border-emerald-200";
    return "bg-gray-100 text-gray-500 border-gray-200";
  }

  return (
    <div className="min-h-screen bg-[#FFF8EE] pb-20">
      {/* Premium Header */}
      <div className="bg-[#08254B] shadow-2xl relative z-10 pt-10 pb-20 rounded-b-[2.5rem] border-b border-[#EAD8B6]/20">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        
        <div className="container px-4 sm:px-8 max-w-6xl mx-auto relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-[#F6B21A] text-[11px] font-black uppercase tracking-widest mb-2 flex items-center gap-2">
                <CalendarDays className="h-3.5 w-3.5" /> Scheduled Trips
              </p>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-2">My Trips</h1>
              <p className="text-white/60 text-sm font-semibold mt-1">
                Manage upcoming schedules and view passenger manifests.
              </p>
            </div>
            
            <Link href="/operator/trips/new">
              <Button className="h-12 px-6 rounded-xl font-black tracking-wide shadow-[0_10px_30px_-10px_rgba(246,178,26,0.5)] hover:shadow-xl hover:scale-105 transition-all text-[#08254B]" style={{ backgroundColor: "#F6B21A" }}>
                <Plus className="h-4 w-4 mr-1.5" /> Schedule Trip
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container px-4 sm:px-8 -mt-10 max-w-6xl mx-auto relative z-20">
        {trips.length === 0 ? (
          <div className="bg-white rounded-[2.5rem] shadow-xl border flex flex-col items-center justify-center text-center py-20 px-4" style={{ borderColor: "#EAD8B6" }}>
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FFF8EE] mb-6 shadow-inner">
              <Bus className="h-10 w-10 text-[#F6B21A]/50" />
            </div>
            <p className="font-black text-3xl text-[#08254B] mb-2">No trips scheduled</p>
            <p className="text-sm font-bold text-gray-500 max-w-sm mx-auto mb-8">
              Schedule your first trip so travellers can start booking tickets instantly.
            </p>
            <Link href="/operator/trips/new">
              <Button className="h-12 px-6 rounded-xl font-black shadow-[0_10px_30px_-10px_rgba(246,178,26,0.5)] transition-all hover:-translate-y-0.5 text-[#08254B]" style={{ backgroundColor: "#F6B21A" }}>
                Schedule Trip
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {trips.map((t) => {
              const route = routeMap[t.routeId];
              const dep = new Date(t.departureAt);
              const arr = new Date(t.arrivalAt);
              return (
                <div key={t.id} className="bg-white rounded-[1.5rem] p-5 md:p-6 overflow-hidden shadow-[0_4px_20px_-10px_rgba(8,37,75,0.08)] hover:shadow-[0_10px_30px_-10px_rgba(8,37,75,0.12)] transition-all transform hover:-translate-y-0.5 relative group" style={{ border: "1px solid #EAD8B6" }}>
                  {/* Accent border on hover */}
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-[#08254B] group-hover:bg-[#F6B21A] transition-colors duration-300" />
                  
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pl-2">
                    <div className="flex items-start gap-4 min-w-0">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#08254B]/5 border border-[#EAD8B6]/50 group-hover:bg-[#FFF8EE] group-hover:border-[#F6B21A]/50 transition-colors">
                        <Bus className="h-5 w-5 text-[#08254B]" />
                      </div>
                      <div className="min-w-0 space-y-1.5">
                        {route && (
                          <div className="flex items-center gap-2 text-sm font-black text-[#08254B] uppercase tracking-wider group-hover:text-[#F6B21A] transition-colors mb-2">
                            {route.origin} <ArrowRight className="h-4 w-4 text-gray-300 shrink-0" /> {route.destination}
                          </div>
                        )}
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={cn("rounded-full border px-2 py-0.5 text-[9px] font-black uppercase tracking-widest", statusVariant(t.status))}>
                            {t.status}
                          </span>
                          <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md bg-gray-50 border border-gray-100 text-gray-500">
                             {t.availableSeats} Seats left
                          </span>
                        </div>
                        <p className="text-[11px] font-bold text-gray-400 flex items-center gap-1.5 pt-1">
                          <Clock className="h-3 w-3 text-[#08254B]" />
                          {dep.toLocaleDateString("en-IN", { day: "numeric", month: "short" })} &bull; {dep.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })} – {arr.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap md:flex-nowrap items-center md:items-end gap-3 shrink-0 bg-gray-50/50 md:bg-transparent rounded-xl p-3 md:p-0 mt-2 md:mt-0">
                      <div className="text-left md:text-right mr-3 pr-4 border-r border-[#EAD8B6]/50 md:border-none md:pr-0">
                        <p className="text-[9px] font-black uppercase tracking-widest text-gray-400 mb-0.5">Seat Price</p>
                        <p className="text-2xl font-black text-[#08254B]">₹{(t.basePriceMinor / 100).toFixed(0)}</p>
                      </div>
                      
                      <div className="flex items-center gap-2 ml-auto">
                        <Link href={`/operator/trips/${t.id}/manifest`}>
                          <Button variant="outline" className="h-10 rounded-xl bg-white border-[#EAD8B6] font-black text-[10px] uppercase tracking-widest text-[#08254B] hover:text-[#08254B] hover:bg-[#FFF8EE] transition-all">
                            <ClipboardList className="h-4 w-4 mr-1.5" /> Manifest
                          </Button>
                        </Link>
                        <TripActionButtons tripId={t.id} operatorId={operatorId} status={t.status} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
        
        {total > 50 && <p className="text-[10px] font-black uppercase tracking-widest text-center text-gray-400 mt-8 mb-4">Showing 50 of {total} trips</p>}
      </div>
    </div>
  );
}
