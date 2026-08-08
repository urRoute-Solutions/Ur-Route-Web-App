"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { ArrowLeft, CalendarDays, Bus } from "lucide-react";
import Link from "next/link";

interface RouteOption { id: string; origin: string; destination: string }

export default function NewTripPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [operatorId, setOperatorId] = useState<string | null>(null);
  const [routes, setRoutes] = useState<RouteOption[]>([]);
  const [form, setForm] = useState({
    routeId: "", busName: "", departureAt: "", arrivalAt: "", totalSeats: "40", priceMinor: "",
  });

  useEffect(() => {
    fetch("/api/routes?pageSize=100")
      .then((r) => r.json())
      .then((j) => setRoutes(j.data?.items ?? []));
    fetch("/api/operators/me")
      .then((r) => r.json())
      .then((j) => setOperatorId(j.data?.operator?.id ?? null));
  }, []);

  function set(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!operatorId) return;
    setSaving(true);
    const totalSeats = parseInt(form.totalSeats, 10);
    const basePriceMinor = Math.round(parseFloat(form.priceMinor) * 100);
    const seats = Array.from({ length: totalSeats }, (_, i) => ({
      label: `L${i + 1}`,
      deck: "LOWER" as const,
      priceMinor: basePriceMinor,
      isLadies: false,
    }));
    const res = await fetch(`/api/operators/${operatorId}/trips`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        routeId: form.routeId,
        busName: form.busName,
        basePriceMinor,
        departureAt: new Date(form.departureAt).toISOString(),
        arrivalAt: new Date(form.arrivalAt).toISOString(),
        seats,
      }),
    });
    const json = await res.json();
    setSaving(false);
    if (res.ok) {
      toast.success("Trip scheduled successfully");
      router.push("/operator/trips");
    } else {
      toast.error(json.error?.message ?? "Failed to create trip");
    }
  }

  return (
    <div className="min-h-screen bg-[#FFF8EE] pb-20">
      {/* Premium Header */}
      <div className="bg-[#08254B] shadow-2xl relative z-10 pt-10 pb-20 rounded-b-[2.5rem] border-b border-[#EAD8B6]/20">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        
        <div className="container px-4 sm:px-8 max-w-4xl mx-auto relative z-10 text-center">
            <button onClick={() => router.back()} className="inline-flex items-center justify-center gap-1.5 text-[11px] font-black uppercase tracking-widest text-[#F6B21A] hover:text-white transition-colors mb-6 group">
              <div className="w-6 h-6 rounded-full bg-[#F6B21A]/10 border border-[#F6B21A]/20 flex items-center justify-center group-hover:bg-[#F6B21A] group-hover:border-[#F6B21A] transition-colors">
                <ArrowLeft className="h-3 w-3 text-[#F6B21A] group-hover:text-[#08254B]" />
              </div>
              Back to Trips
            </button>
            <div className="w-14 h-14 rounded-2xl bg-[#FFF8EE] border border-[#EAD8B6]/20 flex items-center justify-center mb-4 mx-auto shadow-lg">
              <CalendarDays className="h-6 w-6 text-[#F6B21A]" />
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-2">Schedule Trip</h1>
            <p className="text-white/60 text-sm font-semibold max-w-md mx-auto">
              Configure route, timing, and seat pricing for your upcoming journey.
            </p>
        </div>
      </div>

      <div className="container px-4 sm:px-8 -mt-10 relative z-20 max-w-2xl mx-auto">
        <div className="bg-white rounded-[2rem] p-6 sm:p-10 shadow-xl" style={{ border: "1px solid #EAD8B6" }}>
          
          <h2 className="text-[11px] font-black uppercase tracking-widest text-[#08254B] mb-6 flex items-center gap-2 border-b border-[#EAD8B6]/50 pb-4">
            <Bus className="h-4 w-4 text-[#F6B21A]" /> Trip Details
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label className="text-xs font-black uppercase tracking-widest text-gray-500">Route</Label>
              <Select value={form.routeId} onValueChange={(v) => set("routeId", v)} required>
                <SelectTrigger className="h-12 rounded-xl border-[#EAD8B6] bg-gray-50/50 font-bold text-[#08254B] focus:ring-[#F6B21A]"><SelectValue placeholder="Select a route" /></SelectTrigger>
                <SelectContent>
                  {routes.map((r) => (
                    <SelectItem key={r.id} value={r.id} className="font-bold text-[#08254B] uppercase tracking-wider">{r.origin} → {r.destination}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {routes.length === 0 && (
                <p className="text-xs font-bold text-gray-400 mt-1">No routes found. <Link href="/operator/routes/new" className="text-[#F6B21A] hover:underline">Create one first</Link>.</p>
              )}
            </div>
            
            <div className="space-y-2">
              <Label className="text-xs font-black uppercase tracking-widest text-gray-500">Bus name</Label>
              <Input className="h-12 rounded-xl border-[#EAD8B6] bg-gray-50/50 font-bold text-[#08254B] focus-visible:ring-[#F6B21A]" value={form.busName} onChange={(e) => set("busName", e.target.value)} placeholder="e.g. KPN Express" required />
            </div>
            
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label className="text-xs font-black uppercase tracking-widest text-gray-500">Departure</Label>
                <Input className="h-12 rounded-xl border-[#EAD8B6] bg-gray-50/50 font-bold text-[#08254B] focus-visible:ring-[#F6B21A]" type="datetime-local" value={form.departureAt} onChange={(e) => set("departureAt", e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-black uppercase tracking-widest text-gray-500">Arrival</Label>
                <Input className="h-12 rounded-xl border-[#EAD8B6] bg-gray-50/50 font-bold text-[#08254B] focus-visible:ring-[#F6B21A]" type="datetime-local" value={form.arrivalAt} onChange={(e) => set("arrivalAt", e.target.value)} required />
              </div>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label className="text-xs font-black uppercase tracking-widest text-gray-500">Total seats</Label>
                <Input className="h-12 rounded-xl border-[#EAD8B6] bg-gray-50/50 font-bold text-[#08254B] focus-visible:ring-[#F6B21A]" value={form.totalSeats} onChange={(e) => set("totalSeats", e.target.value)} type="number" min="1" max="80" required />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-black uppercase tracking-widest text-gray-500">Price per seat (₹)</Label>
                <Input className="h-12 rounded-xl border-[#EAD8B6] bg-gray-50/50 font-bold text-[#08254B] focus-visible:ring-[#F6B21A]" value={form.priceMinor} onChange={(e) => set("priceMinor", e.target.value)} type="number" min="1" step="0.01" placeholder="500" required />
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-[#EAD8B6]/50">
              <Button type="submit" disabled={saving || !form.routeId || !operatorId} className="h-12 flex-1 rounded-xl font-black text-base uppercase tracking-wider text-[#08254B] shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all" style={{ backgroundColor: "#F6B21A" }}>
                {saving ? "Scheduling…" : "Schedule trip"}
              </Button>
              <Button type="button" variant="outline" onClick={() => router.back()} className="h-12 flex-1 rounded-xl font-black text-xs uppercase tracking-widest text-gray-400 border-gray-200 hover:text-gray-600 hover:bg-gray-50 transition-all">Cancel</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
