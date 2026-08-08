"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Plus, Trash2, Settings, Clock, ArrowLeft, ShieldCheck, CheckCircle2, Save } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface Tier {
  hoursBeforeDeparture: number;
  refundPct: number;
}

export default function OperatorSettingsPage() {
  const [operatorId, setOperatorId] = useState<string | null>(null);
  const [tiers, setTiers] = useState<Tier[]>([]);
  const [saving, setSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    fetch("/api/operators/me")
      .then((r) => r.json())
      .then((d) => {
        const id = d.data?.operator?.id;
        if (!id) return;
        setOperatorId(id);
        return fetch(`/api/operators/${id}/cancellation-policy`).then((r) => r.json());
      })
      .then((d) => {
        if (d?.data?.tiers) setTiers(d.data.tiers);
      })
      .catch(() => toast.error("Failed to load settings"));
  }, []);

  function handleTiersChange(newTiers: Tier[]) {
     setTiers(newTiers);
     setHasChanges(true);
  }

  function addTier() {
    handleTiersChange([...tiers, { hoursBeforeDeparture: 0, refundPct: 0 }]);
  }

  function removeTier(idx: number) {
    handleTiersChange(tiers.filter((_, i) => i !== idx));
  }

  function updateTier(idx: number, field: keyof Tier, value: number) {
    handleTiersChange(tiers.map((t, i) => (i === idx ? { ...t, [field]: value } : t)));
  }

  async function save() {
    if (!operatorId) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/operators/${operatorId}/cancellation-policy`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tiers }),
      });
      const d = await res.json();
      if (!res.ok) throw new Error(d.error?.message ?? "Save failed");
      setTiers(d.data.tiers);
      setHasChanges(false);
      toast.success("Cancellation policy saved successfully");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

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
                <Settings className="h-4 w-4" /> Global Configurations
              </p>
              <h1 className="text-5xl md:text-6xl font-black tracking-tight text-white mb-3 leading-none">Settings</h1>
              <p className="text-white/70 text-base md:text-lg font-medium">
                Configure your operator profile preferences and define your core operational matrices.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container px-6 sm:px-10 -mt-24 relative z-20 max-w-4xl mx-auto space-y-10">

        <section className="bg-white rounded-[2rem] shadow-xl border overflow-hidden" style={{ borderColor: "#EAD8B6" }}>
          {/* Header of Section */}
          <div className="p-8 border-b border-[#EAD8B6]/50 bg-gray-50/50 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
             {/* Accent Line */}
             <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#08254B]" />
             
             <div className="flex items-start gap-4">
               <div className="w-12 h-12 rounded-xl bg-blue-100 border border-blue-200 flex items-center justify-center shrink-0">
                  <ShieldCheck className="h-6 w-6 text-blue-700" />
               </div>
               <div>
                 <h2 className="text-xl font-black text-[#08254B] tracking-tight">Cancellation & Refund Policy</h2>
                 <p className="text-sm font-bold text-gray-500 mt-1 max-w-lg">
                   Define precisely how standard fares are reallocated when a traveler initiates a cancellation. Generous tiers inherently increase overall traveler booking conversions.
                 </p>
               </div>
             </div>
             
             {/* Save Action Block if changes exist */}
             <div className="shrink-0 flex items-center h-[56px] min-w-[170px]">
               <Button 
                  onClick={save} 
                  disabled={saving || !operatorId || !hasChanges}
                  className={cn(
                    "w-full h-full px-6 rounded-xl font-black text-sm uppercase tracking-wider transition-all shadow-md",
                    hasChanges && !saving
                      ? "bg-[#F6B21A] text-[#08254B] hover:scale-105 hover:bg-[#F6B21A] hover:shadow-[0_10px_30px_-10px_rgba(246,178,26,0.5)] border-none"
                      : "bg-gray-100 text-gray-400 border border-gray-200 hover:bg-gray-100 cursor-not-allowed"
                  )}
               >
                 {saving ? (
                   "Saving..."
                 ) : hasChanges ? (
                   <><Save className="h-4 w-4 mr-2" /> Save Changes</>
                 ) : (
                   <><CheckCircle2 className="h-4 w-4 mr-2" /> Synced</>
                 )}
               </Button>
             </div>
          </div>

          <div className="p-8">
            <div className="space-y-4 mb-8 relative border-l-2 border-dashed border-[#EAD8B6]/50 ml-4 pl-8 py-2">
              {tiers.map((tier, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-4 bg-[#FFF8EE]/50 p-4 rounded-[1.5rem] border border-[#EAD8B6]/50 relative group transition-colors hover:bg-[#FFF8EE]">
                  
                  {/* Timeline Node */}
                  <div className="absolute -left-[45px] top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white border-[3px] border-[#08254B] flex items-center justify-center shadow-sm">
                     <span className="text-[10px] font-black text-[#08254B]">{i + 1}</span>
                  </div>

                  <div className="flex-1 space-y-1.5">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-[#08254B]/60">Lead Time (Hours)</Label>
                    <div className="relative">
                      <Input
                        type="number"
                        min={0}
                        value={tier.hoursBeforeDeparture}
                        onChange={(e) => updateTier(i, "hoursBeforeDeparture", Number(e.target.value))}
                        className="h-12 bg-white border-[#EAD8B6] focus:border-[#F6B21A] focus:ring-[#F6B21A]/20 font-black text-lg pl-12"
                      />
                      <Clock className="absolute top-1/2 -translate-y-1/2 left-4 h-5 w-5 text-gray-400" />
                    </div>
                  </div>
                  <div className="flex-1 space-y-1.5">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-[#08254B]/60">Refund Percentage</Label>
                    <div className="relative">
                      <Input
                        type="number"
                        min={0}
                        max={100}
                        value={tier.refundPct}
                        onChange={(e) => updateTier(i, "refundPct", Number(e.target.value))}
                        className="h-12 bg-white border-[#EAD8B6] focus:border-[#F6B21A] focus:ring-[#F6B21A]/20 font-black text-lg pl-12"
                      />
                      <span className="absolute top-1/2 -translate-y-1/2 left-4 font-black text-gray-400 select-none">%</span>
                    </div>
                  </div>
                  <div className="pt-6 shrink-0 flex items-center">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-12 w-12 rounded-xl text-red-500 hover:text-red-700 hover:bg-red-50 border border-transparent hover:border-red-100 transition-colors"
                      onClick={() => removeTier(i)}
                      title="Remove Tier"
                    >
                      <Trash2 className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4">
               <Button 
                 variant="outline" 
                 onClick={addTier} 
                 className="h-12 px-6 rounded-xl border-dashed border-2 border-[#EAD8B6] bg-transparent text-[#08254B] font-black text-[11px] uppercase tracking-widest hover:bg-[#FFF8EE] hover:border-[#08254B] transition-all"
               >
                 <Plus className="h-4 w-4 mr-2" /> Append New Tier
               </Button>
            </div>
          </div>
          
          {tiers.length > 0 && (
             <div className="bg-[#08254B] p-8 mt-2 relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute right-0 top-0 opacity-5 pointer-events-none">
                   <ShieldCheck className="w-64 h-64 -mt-10 -mr-10 text-[#F6B21A]" />
                </div>
                
                <h3 className="text-xs font-black uppercase tracking-widest text-[#F6B21A] mb-4">Traveler Facing Readout Preview</h3>
                <div className="space-y-3 relative z-10">
                  {[...tiers].sort((a, b) => b.hoursBeforeDeparture - a.hoursBeforeDeparture).map((t, i) => (
                    <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                       <p className="text-white text-sm font-medium">
                         <span className="text-white/50">Cancellations executed</span> more than <strong>{t.hoursBeforeDeparture} hours</strong> <span className="text-white/50">prior to departure.</span>
                       </p>
                       <span className="text-[#F6B21A] font-black text-lg">
                          {t.refundPct}% Refunded
                       </span>
                    </div>
                  ))}
                </div>
             </div>
          )}
        </section>

      </div>
    </div>
  );
}
