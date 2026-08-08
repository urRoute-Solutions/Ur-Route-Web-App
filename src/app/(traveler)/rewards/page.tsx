import { requireRole } from "@/lib/auth/session";
import { rewardProgressRepository } from "@/repositories/reward-progress.repository";
import { Gift, Star, Lock, CheckCircle, ArrowLeft, Bus, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const LEVEL_META = {
  LEVEL_1: { label: "Welcome", color: "bg-slate-400", max: 4, tag: "text-slate-600 bg-slate-100 border-slate-200" },
  LEVEL_2: { label: "Stay", color: "bg-blue-500", max: 8, tag: "text-blue-600 bg-blue-50 border-blue-200" },
  LEVEL_3: { label: "Loyalty", color: "bg-purple-500", max: 12, tag: "text-purple-600 bg-purple-50 border-purple-200" },
  LEVEL_4: { label: "Champion", color: "bg-[#F6B21A]", max: 12, tag: "text-[#E68A00] bg-[#FFF8EE] border-[#F6B21A]/40" },
} as const;

const LEVEL_ORDER: Array<keyof typeof LEVEL_META> = ["LEVEL_1", "LEVEL_2", "LEVEL_3", "LEVEL_4"];

export default async function RewardsPage() {
  const principal = await requireRole("TRAVELER");
  const allProgress = await rewardProgressRepository.listByUser(principal.userId);

  return (
    <div className="min-h-screen bg-[#FFF8EE] pb-20">
      {/* Premium Header */}
      <div className="bg-[#08254B] shadow-2xl relative z-10 pt-[104px] pb-10 rounded-b-[2rem] border-b border-[#EAD8B6]/20">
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
              <Gift className="h-6 w-6 text-[#F6B21A]" />
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-2">My Rewards</h1>
            <p className="text-white/60 text-sm font-semibold max-w-md">
              {allProgress.length > 0 
                ? "Track your loyalty progress across different operators and unlock exclusive discounts."
                : "You haven't earned any rewards yet. Book a bus today to start your journey."}
            </p>
          </div>
        </div>
      </div>

      <div className="container py-10 px-4 md:px-8 max-w-4xl">
        {allProgress.length === 0 && (
          <div className="text-center py-20 bg-white rounded-[3rem] shadow-sm flex flex-col items-center justify-center mx-auto" style={{ border: "1px dashed #EAD8B6" }}>
            <div className="w-24 h-24 bg-[#FFF8EE] rounded-full flex items-center justify-center mb-6 shadow-inner relative">
              <div className="absolute inset-0 bg-[#F6B21A]/20 rounded-full animate-ping opacity-50" />
              <Star className="h-12 w-12 text-[#F6B21A] relative z-10" />
            </div>
            <p className="font-black text-3xl md:text-4xl text-[#08254B] mb-3">No loyalty progress yet</p>
            <p className="text-sm font-bold text-gray-500 max-w-sm mx-auto mb-8">
              Book your first trip with us to automatically start accumulating loyalty rewards for massive future discounts.
            </p>
            <Link href="/search">
              <Button className="h-14 px-10 rounded-2xl font-black shadow-[0_10px_30px_-10px_rgba(246,178,26,0.6)] transition-all hover:scale-105 text-[#08254B] text-base flex items-center gap-2" style={{ backgroundColor: "#F6B21A" }}>
                Start Earning Rewards <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        )}

        {allProgress.length > 0 && (
          <div className="space-y-8">
            {allProgress.map((prog) => {
              const meta = LEVEL_META[prog.currentLevel as keyof typeof LEVEL_META];
              const pct = meta ? Math.min(100, (prog.completedTrips / meta.max) * 100) : 0;
              const currentIdx = LEVEL_ORDER.indexOf(prog.currentLevel as keyof typeof LEVEL_META);

              return (
                <div key={prog.operatorId} className="bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-md transition-shadow relative" style={{ border: "1px solid #EAD8B6" }}>
                  {/* Card Header */}
                  <div className="px-6 md:px-8 py-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-[#08254B] flex items-center justify-center shrink-0 shadow-inner">
                        <span className="text-sm font-black text-[#F6B21A]">{prog.operatorId.substring(0, 2).toUpperCase()}</span>
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-0.5">Operator</p>
                        <h2 className="text-xl font-black text-[#08254B]">{prog.operatorId}</h2>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full border ${prog.status === "ACTIVE" ? "bg-emerald-50 text-emerald-600 border-emerald-200" : "bg-gray-100 text-gray-500 border-gray-200"}`}>
                        {prog.status}
                      </div>
                      <div className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full border ${meta?.tag ?? "bg-gray-100 text-gray-500 border-gray-200"}`}>
                        Tier: {meta?.label ?? prog.currentLevel}
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 md:p-8 space-y-8">
                    
                    {/* Main Progress Bar */}
                    <div className="space-y-4">
                      <div className="flex justify-between items-end">
                        <div>
                          <p className="text-3xl font-black text-[#08254B] tracking-tight">{prog.completedTrips}</p>
                          <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mt-1">Trips Completed</p>
                        </div>
                        {prog.currentLevel !== "LEVEL_4" && (
                          <div className="text-right">
                            <p className="text-lg font-black text-gray-500">{meta ? meta.max - prog.completedTrips : 0}</p>
                            <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mt-1">To Next Tier</p>
                          </div>
                        )}
                      </div>
                      <div className="w-full bg-[#FFF8EE] rounded-full h-3 overflow-hidden ring-1 ring-inset ring-black/5">
                        <div className={`h-full rounded-full transition-all duration-1000 ${meta?.color ?? "bg-gray-400"}`} style={{ width: `${pct}%` }} />
                      </div>
                    </div>

                    {/* Tier Journey */}
                    <div className="grid grid-cols-4 gap-3">
                      {LEVEL_ORDER.map((lvl, idx) => {
                        const lvlMeta = LEVEL_META[lvl];
                        const reached = idx <= currentIdx;
                        const isCurrent = idx === currentIdx;
                        return (
                          <div key={lvl} className={`rounded-2xl p-4 flex flex-col items-center justify-center text-center space-y-2 border transition-all ${isCurrent ? "border-[#F6B21A] bg-[#FFF8EE] shadow-sm transform scale-[1.02]" : "border-gray-100 bg-gray-50/50"} ${reached ? "" : "opacity-50 grayscale"}`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${reached ? "bg-white border shadow-sm" : ""}`} style={{ borderColor: reached ? "#EAD8B6" : "transparent" }}>
                              {reached ? (
                                <CheckCircle className="h-4 w-4 text-[#F6B21A]" />
                              ) : (
                                <Lock className="h-4 w-4 text-gray-400" />
                              )}
                            </div>
                            <div>
                               <p className={`text-xs font-black uppercase tracking-widest ${isCurrent ? "text-[#08254B]" : "text-gray-500"}`}>{lvlMeta.label}</p>
                               <p className="text-[10px] font-bold text-gray-400 mt-0.5">Tier {idx + 1}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="bg-gray-50/50 border-t border-gray-100 px-6 md:px-8 py-4">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-white border border-[#EAD8B6] flex items-center justify-center shrink-0">
                         <Star className="h-3.5 w-3.5 text-[#F6B21A]" />
                      </div>
                      <div className="text-xs font-bold text-gray-500 leading-relaxed pt-1 w-full flex justify-between items-center">
                        {prog.status === "FROZEN" && prog.frozenAt ? (
                          <span className="text-red-500">Progress frozen on {new Date(prog.frozenAt).toLocaleDateString("en-IN", { dateStyle: "medium" })}. Book with this operator to resume.</span>
                        ) : prog.status === "ACTIVE" ? (
                          <span>Keep booking with this operator to level up and earn exclusive discounts.</span>
                        ) : null}
                        
                        <Link href="/search" className="hidden sm:inline-flex text-[10px] uppercase font-black tracking-widest text-[#08254B] hover:text-[#F6B21A] transition-colors items-center gap-1">
                          Book Now <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
