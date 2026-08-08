import { requireOperator } from "@/lib/auth/session";
import { offerTemplateRepository } from "@/repositories/offer-template.repository";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Plus, Tag, Settings2, Gift, Zap, CheckCircle, CircleDashed, Users, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { LoyaltyLevel } from "@prisma/client";

const TIER_META: Array<{
  level: LoyaltyLevel;
  code: string;
  name: string;
  range: string;
  desc: string;
  color: string;
  gradientBg: string;
  nodeBg: string;
}> = [
  {
    level: "LEVEL_1",
    code: "L1",
    name: "Welcome Tier",
    range: "Trips 1–4",
    desc: "Greet your newest riders with an introductory discount. A strong first impression is essential for retention.",
    color: "text-slate-600",
    gradientBg: "bg-slate-50",
    nodeBg: "bg-slate-200 border-slate-300 text-slate-700",
  },
  {
    level: "LEVEL_2",
    code: "L2",
    name: "Stay Tier",
    range: "Trips 5–8",
    desc: "They came back. Solidify their habit with an escalating reward and group bonuses to bring their friends.",
    color: "text-emerald-700",
    gradientBg: "bg-emerald-50/50",
    nodeBg: "bg-emerald-100 border-emerald-300 text-emerald-800",
  },
  {
    level: "LEVEL_3",
    code: "L3",
    name: "Loyalty Tier",
    range: "Trips 9–12",
    desc: "Consistent travelers who trust your service. Offer significant value here to prevent churn to competitors.",
    color: "text-blue-700",
    gradientBg: "bg-blue-50/50",
    nodeBg: "bg-blue-100 border-blue-300 text-blue-800",
  },
  {
    level: "LEVEL_4",
    code: "L4",
    name: "Champion Tier",
    range: "Trips 13+",
    desc: "Your brand evangelists. These travelers choose you exclusively. Provide exceptional, high-margin rewards.",
    color: "text-[#F6B21A]",
    gradientBg: "bg-[#FFF8EE]/50",
    nodeBg: "bg-[#FFF8EE] border-[#F6B21A] text-[#08254B]",
  },
];

export default async function OperatorOffersPage() {
  const { operatorId } = await requireOperator();
  const offers = await offerTemplateRepository.listByOperator(operatorId);

  const byLevel = new Map(offers.map((o) => [o.level, o]));
  const configured = offers.length;

  return (
    <div className="min-h-screen bg-[#FFF8EE]">
      {/* ── Premium High-End Header ── */}
      <div className="bg-[#08254B] border-b border-[#EAD8B6]/20 relative">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        <div className="container px-6 sm:px-10 lg:px-16 pt-16 pb-24 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6">
                <Gift className="h-4 w-4 text-[#F6B21A]" />
                <span className="text-[10px] font-black uppercase tracking-widest text-white/80">Retention Engine</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white mb-4 leading-tight">
                Loyalty Journey
              </h1>
              <p className="text-white/60 text-base md:text-lg font-medium leading-relaxed">
                Design the lifecycle of your travelers. Strategically configure discounts and group bonuses at critical trip milestones to guarantee customer retention and boost your lifetime value.
              </p>
            </div>
            
            <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
              <div className="flex items-center gap-2 mb-2">
                 <p className="text-[11px] font-black uppercase tracking-widest text-white/50">Strategy Completion</p>
                 <span className="text-white font-black text-xs bg-white/10 px-2 py-0.5 rounded">{configured}/4</span>
              </div>
              <Link href="/operator/offers/new">
                <Button className="h-14 px-8 rounded-xl font-black text-sm uppercase tracking-wider shadow-[0_10px_30px_-10px_rgba(246,178,26,0.6)] hover:shadow-xl hover:scale-105 transition-all text-[#08254B]" style={{ backgroundColor: "#F6B21A" }}>
                  <Plus className="h-5 w-5 mr-2" /> Add New Offer
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container px-6 sm:px-10 lg:px-16 -mt-12 relative z-20 pb-32">
        {/* ── Journey Ladder Timeline ── */}
        <div className="bg-white rounded-[2rem] shadow-xl border p-6 md:p-12 mb-10" style={{ borderColor: "#EAD8B6" }}>
          
          <div className="flex items-center gap-3 mb-10 pb-6 border-b border-gray-100">
             <div className="w-10 h-10 rounded-full bg-[#FFF8EE] border border-[#EAD8B6]/50 flex items-center justify-center">
                 <Zap className="h-5 w-5 text-[#F6B21A]" />
             </div>
             <div>
                <p className="text-sm font-black text-[#08254B] uppercase tracking-widest">Configuration Ladder</p>
                <p className="text-xs font-bold text-gray-400 mt-1">Travelers ascend this specific path based on total trips booked.</p>
             </div>
          </div>

          <div className="relative pl-6 md:pl-10 space-y-12">
            {/* The vertical timeline dashed line */}
            <div className="absolute left-[11px] md:left-[19px] top-6 bottom-6 w-0.5 border-l-2 border-dashed border-gray-200" />
            
            {TIER_META.map((tier, i) => {
              const offer = byLevel.get(tier.level);
              const isConfigured = Boolean(offer);

              return (
                <div key={tier.level} className="relative group">
                  {/* Timeline Node */}
                  <div className={cn("absolute -left-6 md:-left-10 -ml-3 md:-ml-5 top-4 md:top-6 w-7 h-7 md:w-10 md:h-10 rounded-full border-[3px] flex items-center justify-center font-black text-xs md:text-sm shadow-sm transition-transform duration-300 group-hover:scale-110", tier.nodeBg, !isConfigured && "opacity-60 grayscale")}>
                    {i + 1}
                  </div>

                  {/* Main Card */}
                  <div className={cn("rounded-2xl border bg-white overflow-hidden transition-all duration-300", 
                    isConfigured 
                      ? "border-gray-200 shadow-[0_4px_25px_-5px_rgba(8,37,75,0.06)] hover:shadow-[0_15px_35px_-5px_rgba(8,37,75,0.1)] hover:border-[#EAD8B6]" 
                      : "border-dashed border-gray-200 bg-gray-50/30 opacity-75 hover:opacity-100"
                  )}>
                    
                    <div className="flex flex-col xl:flex-row">
                       {/* Left Side: Identity */}
                       <div className="xl:w-[35%] p-6 md:p-8 flex flex-col justify-center border-b xl:border-b-0 xl:border-r border-gray-100 relative">
                          <div className={cn("absolute left-0 top-0 bottom-0 w-1 transition-colors duration-300", isConfigured ? "bg-[#08254B] group-hover:bg-[#F6B21A]" : "bg-transparent")} />
                          
                          <div className="flex items-center gap-3 mb-2">
                            <h2 className="text-2xl font-black text-[#08254B] tracking-tight">{tier.name}</h2>
                            {isConfigured ? (
                              <CheckCircle className="h-4 w-4 text-emerald-500" />
                            ) : (
                              <CircleDashed className="h-4 w-4 text-gray-300" />
                            )}
                          </div>
                          
                          <p className={cn("text-[10px] font-black uppercase tracking-widest mb-4", tier.color)}>
                            {tier.range}
                          </p>
                          <p className="text-xs font-bold text-gray-500 leading-relaxed max-w-sm">
                            {tier.desc}
                          </p>
                       </div>

                       {/* Right Side: The Configuration / Offer */}
                       <div className={cn("flex-1 p-6 md:p-8 flex flex-col justify-center", isConfigured ? tier.gradientBg : "bg-transparent")}>
                          {isConfigured && offer ? (
                            <div className="w-full">
                               {/* The major offer headline */}
                               <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                                  <div>
                                     <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1.5 flex items-center gap-1.5">
                                        <Tag className="h-3 w-3" /> Base Reward
                                     </p>
                                     <div className="flex items-baseline gap-2">
                                       <span className="text-4xl font-black text-[#08254B] tracking-tighter">
                                          {offer.discountType === "PERCENTAGE"
                                            ? `${offer.percentage}%`
                                            : `₹${((offer.flatAmountMinor ?? 0) / 100).toFixed(0)}`}
                                       </span>
                                       <span className="text-xl font-black text-gray-400">OFF</span>
                                     </div>
                                     {offer.maxCapMinor ? (
                                        <p className="text-xs font-bold text-gray-500 mt-1">Capped at maximum of ₹{(offer.maxCapMinor / 100).toFixed(0)}</p>
                                      ) : null}
                                  </div>

                                  <div className="shrink-0">
                                     <Link href={`/operator/offers/${offer.id}`}>
                                        <Button variant="outline" className="h-10 px-5 rounded-xl border-[#EAD8B6] bg-white font-black text-[10px] uppercase tracking-widest text-[#08254B] hover:bg-[#08254B] hover:text-white transition-all shadow-sm">
                                          <Settings2 className="h-3.5 w-3.5 mr-2" /> Modify Offer
                                        </Button>
                                     </Link>
                                  </div>
                               </div>

                               {/* The logic breakdown */}
                               <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                  <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm flex flex-col justify-center">
                                      <span className="text-[9px] font-black uppercase tracking-widest text-gray-400 mb-1">Qualifying Milestone</span>
                                      <p className="text-[#08254B] font-bold text-sm">Trip #{offer.unlockTripNumber}</p>
                                  </div>
                                  <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm flex flex-col justify-center">
                                      <span className="text-[9px] font-black uppercase tracking-widest text-gray-400 mb-1">Reward Executed On</span>
                                      <p className="text-[#08254B] font-bold text-sm">Trip #{offer.rewardTripNumber}</p>
                                  </div>
                                  <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm flex flex-col justify-center">
                                      <span className="text-[9px] font-black uppercase tracking-widest text-gray-400 mb-1">Group Bonus Multiplier</span>
                                      {offer.groupBonusPerHead > 0 ? (
                                         <p className="text-[#08254B] font-bold text-sm flex items-center gap-1.5">
                                            <Users className="h-4 w-4 text-[#F6B21A]" />
                                            +₹{(offer.groupBonusPerHead / 100).toFixed(0)}/pax
                                         </p>
                                      ) : (
                                         <p className="text-gray-400 font-bold text-sm">None</p>
                                      )}
                                      {offer.groupBonusMaxHeads > 0 ? <p className="text-[10px] font-bold text-gray-400 mt-0.5">Applies up to {offer.groupBonusMaxHeads} pax.</p> : null}
                                  </div>
                               </div>
                            </div>
                          ) : (
                            <div className="flex flex-col items-center justify-center text-center py-6 h-full">
                               <CircleDashed className="h-8 w-8 text-gray-300 mb-3" />
                               <p className="text-sm font-bold text-gray-500 mb-4 max-w-sm">No offer has been configured for this milestone. Travelers at this tier will not receive a base reward.</p>
                               <Link href={`/operator/offers/new?level=${tier.level}`}>
                                  <Button className="h-10 px-6 rounded-xl font-black text-xs shadow-md transition-all hover:scale-105 text-[#08254B]" style={{ backgroundColor: "#F6B21A" }}>
                                    <Plus className="h-4 w-4 mr-1.5" /> Initialize {tier.name}
                                  </Button>
                               </Link>
                            </div>
                          )}
                       </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Operational Note ── */}
        <div className="flex items-start gap-4 rounded-3xl bg-[#08254B] p-6 md:p-8 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none">
             <Zap className="w-48 h-48 text-[#FFF8EE]" />
          </div>
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 border border-white/20">
             <Info className="h-5 w-5 text-[#F6B21A]" />
          </div>
          <div className="text-xs font-medium text-white/70 leading-relaxed max-w-3xl relative z-10">
            <p className="text-sm font-black text-white uppercase tracking-widest mb-1.5">How the engine executes</p>
            <p>Our backend system automatically tracks each unique traveler's booking history against your specific operator ID. When a traveler reaches the exact <strong>"Qualifying Milestone"</strong>, the offer unlocks. When they book their <strong>"Reward Executed On"</strong> trip, the discount is automatically applied during checkout. If configured, group bonuses stack intelligently based on passenger count up to the ceiling you've defined, ensuring maximum profitability and retention.</p>
          </div>
        </div>

      </div>
    </div>
  );
}
