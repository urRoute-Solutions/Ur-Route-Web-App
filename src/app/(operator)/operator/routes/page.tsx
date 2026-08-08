import { requireOperator } from "@/lib/auth/session";
import { routeRepository } from "@/repositories/route.repository";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { MapPin, Plus, ArrowRight, Compass } from "lucide-react";
import { cn } from "@/lib/utils";

export default async function OperatorRoutesPage() {
  const { operatorId } = await requireOperator();
  const [routes, total] = await routeRepository.listByOperator(operatorId, { page: 1, pageSize: 50 });

  return (
    <div className="min-h-screen bg-[#FFF8EE] pb-20">
      {/* Premium Header */}
      <div className="bg-[#08254B] shadow-2xl relative z-10 pt-10 pb-20 rounded-b-[2.5rem] border-b border-[#EAD8B6]/20">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        
        <div className="container px-4 sm:px-8 max-w-6xl mx-auto relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-[#F6B21A] text-[11px] font-black uppercase tracking-widest mb-2 flex items-center gap-2">
                <Compass className="h-3.5 w-3.5" /> Route Network
              </p>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-2">My Routes</h1>
              <p className="text-white/60 text-sm font-semibold mt-1">
                Design and manage your operational bus paths across cities.
              </p>
            </div>
            
            <Link href="/operator/routes/new">
              <Button className="h-12 px-6 rounded-xl font-black tracking-wide shadow-[0_10px_30px_-10px_rgba(246,178,26,0.5)] hover:shadow-xl hover:scale-105 transition-all text-[#08254B]" style={{ backgroundColor: "#F6B21A" }}>
                <Plus className="h-4 w-4 mr-1.5" /> Add Route
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container px-4 sm:px-8 -mt-10 max-w-6xl mx-auto relative z-20">
        {routes.length === 0 ? (
          <div className="bg-white rounded-[2.5rem] shadow-xl border flex flex-col items-center justify-center text-center py-20 px-4" style={{ borderColor: "#EAD8B6" }}>
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FFF8EE] mb-6 shadow-inner">
              <MapPin className="h-10 w-10 text-[#F6B21A]/50" />
            </div>
            <p className="font-black text-3xl text-[#08254B] mb-2">No routes yet</p>
            <p className="text-sm font-bold text-gray-500 max-w-sm mx-auto mb-8">
              Add your first route to start publishing trips on the platform.
            </p>
            <Link href="/operator/routes/new">
              <Button className="h-12 px-6 rounded-xl font-black shadow-[0_10px_30px_-10px_rgba(246,178,26,0.5)] transition-all hover:-translate-y-0.5 text-[#08254B]" style={{ backgroundColor: "#F6B21A" }}>
                Add Route
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {routes.map((r) => (
              <div key={r.id} className="bg-white rounded-[1.5rem] p-5 md:p-6 overflow-hidden shadow-[0_4px_20px_-10px_rgba(8,37,75,0.08)] hover:shadow-[0_10px_30px_-10px_rgba(8,37,75,0.12)] transition-all transform hover:-translate-y-0.5 relative group" style={{ border: "1px solid #EAD8B6" }}>
                {/* Accent border on hover */}
                <div className="absolute top-0 left-0 w-1.5 h-full bg-[#08254B] group-hover:bg-[#F6B21A] transition-colors duration-300" />
                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pl-2">
                  <div className="flex items-start gap-4 min-w-0">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#08254B]/5 border border-[#EAD8B6]/50 group-hover:bg-[#FFF8EE] group-hover:border-[#F6B21A]/50 transition-colors">
                      <MapPin className="h-5 w-5 text-[#08254B]" />
                    </div>
                    <div className="min-w-0 space-y-1.5">
                      <div className="flex items-center gap-2 text-base font-black text-[#08254B] uppercase tracking-wider group-hover:text-[#F6B21A] transition-colors mb-1">
                        {r.origin} <ArrowRight className="h-4 w-4 text-gray-300 shrink-0 mx-1" /> {r.destination}
                      </div>
                      <p className="text-[11px] font-bold text-gray-400 flex items-center gap-2">
                        {r.distanceKm ? <span className="text-[#08254B] bg-[#08254B]/5 px-2 py-0.5 rounded-md">{r.distanceKm} km</span> : null}
                        {r.durationMin ? <span>&bull; Est. {Math.floor(r.durationMin / 60)}h {r.durationMin % 60}m</span> : null}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 shrink-0 bg-gray-50/50 md:bg-transparent rounded-xl p-3 md:p-0">
                    <span className={cn("px-3 py-1.5 text-[9px] font-black uppercase tracking-widest rounded-md border", r.isActive ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-gray-100 text-gray-500 border-gray-200")}>
                      {r.isActive ? "Active" : "Inactive"}
                    </span>
                    <Link href={`/operator/routes/${r.id}`}>
                      <Button variant="outline" className="h-10 rounded-xl bg-white border-[#EAD8B6] font-black text-[10px] uppercase tracking-widest text-[#08254B] hover:text-[#08254B] hover:bg-[#FFF8EE] transition-all">
                        Edit Route
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {total > 50 && <p className="text-[10px] font-black uppercase tracking-widest text-center text-gray-400 mt-8 mb-4">Showing 50 of {total} routes</p>}
      </div>
    </div>
  );
}
