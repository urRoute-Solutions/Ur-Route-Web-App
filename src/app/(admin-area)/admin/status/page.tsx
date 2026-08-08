import { requireAdmin } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { ExternalLink, CheckCircle, AlertTriangle, ArrowLeft, ShieldCheck, Activity } from "lucide-react";
import { IncidentForm } from "./incident-form";
import { UpdateIncidentForm } from "./update-form";
import { SeedStatusButton } from "./seed-button";

type Health = "OPERATIONAL" | "DEGRADED" | "PARTIAL_OUTAGE" | "MAJOR_OUTAGE" | "MAINTENANCE";

const HEALTH_STYLE: Record<Health, string> = {
  OPERATIONAL:    "bg-emerald-50 text-emerald-700 border-emerald-200",
  DEGRADED:       "bg-yellow-50 text-yellow-700 border-yellow-200",
  PARTIAL_OUTAGE: "bg-orange-50 text-orange-700 border-orange-200",
  MAJOR_OUTAGE:   "bg-red-50 text-red-700 border-red-200",
  MAINTENANCE:    "bg-blue-50 text-blue-700 border-blue-200",
};

const HEALTH_DOT: Record<Health, string> = {
  OPERATIONAL:    "bg-emerald-500",
  DEGRADED:       "bg-[#F6B21A] animate-pulse",
  PARTIAL_OUTAGE: "bg-orange-500 animate-pulse",
  MAJOR_OUTAGE:   "bg-red-600 animate-pulse",
  MAINTENANCE:    "bg-blue-500",
};

export default async function AdminStatusPage() {
  await requireAdmin();

  const [services, activeIncidents, recentResolved] = await Promise.all([
    prisma.statusService.findMany({ orderBy: { displayOrder: "asc" } }),
    prisma.statusIncident.findMany({
      where: { status: { not: "RESOLVED" } },
      orderBy: { createdAt: "desc" },
      include: {
        updates: { orderBy: { createdAt: "desc" } },
        services: { include: { service: { select: { name: true } } } },
      },
    }),
    prisma.statusIncident.findMany({
      where: { status: "RESOLVED" },
      orderBy: { resolvedAt: "desc" },
      take: 5,
      include: {
        services: { include: { service: { select: { name: true } } } },
      },
    }),
  ]);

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
              <h1 className="text-5xl md:text-6xl font-black tracking-tight text-white mb-3 leading-none flex items-center gap-4">
                 System Status
              </h1>
              <p className="text-white/70 text-base md:text-lg font-medium">
                Manage incidents and real-time service health shown on the{" "}
                <Link href="/status" target="_blank" className="text-[#F6B21A] hover:underline inline-flex items-center gap-1">
                  public status page <ExternalLink className="h-3 w-3" />
                </Link>
              </p>
            </div>
            
            <div className="shrink-0 pb-2 flex flex-col md:flex-row items-center gap-4">
              <SeedStatusButton />
              <IncidentForm services={services} />
            </div>
          </div>
        </div>
      </div>

      <div className="container px-6 sm:px-10 -mt-24 relative z-20 max-w-5xl mx-auto space-y-10">
        
        {/* Services grid */}
        <div className="bg-white rounded-[2rem] p-6 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-[#EAD8B6]/60 relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-1.5 bg-[#08254B]/10" />
           <h2 className="text-xl font-black text-[#08254B] uppercase tracking-widest flex items-center gap-2 mb-6">
             <Activity className="h-5 w-5 text-[#F6B21A]" /> Core Services
           </h2>
           
           {services.length === 0 ? (
            <div className="rounded-[1.5rem] border border-dashed border-[#EAD8B6] py-12 text-center text-sm font-bold text-gray-400">
               <Activity className="h-8 w-8 mx-auto text-gray-300 mb-3" />
               <p className="text-gray-500">No services configured yet.</p>
               <p className="text-xs">Click "Seed / Reset Services" above to initialise.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {services.map((svc) => (
                <div key={svc.id} className="flex items-center justify-between gap-3 rounded-[1rem] border border-[#EAD8B6]/60 bg-gray-50/50 p-4 shadow-sm hover:shadow-md transition-shadow group">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 border border-gray-100 shadow-sm relative">
                       <span className={cn("h-3.5 w-3.5 rounded-full absolute", HEALTH_DOT[svc.currentStatus as Health])} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-black text-[#08254B] truncate">{svc.name}</p>
                      {svc.description && <p className="text-[10px] uppercase font-bold text-gray-400 truncate mt-0.5">{svc.description}</p>}
                    </div>
                  </div>
                  <span className={cn("inline-flex items-center rounded border px-2 py-0.5 text-[9px] font-black uppercase tracking-widest shrink-0", HEALTH_STYLE[svc.currentStatus as Health])}>
                    {svc.currentStatus.replace("_", " ")}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
           {/* Active incidents */}
           <div className="lg:col-span-2 space-y-6">
              <h2 className="text-xl font-black text-[#08254B] uppercase tracking-widest flex items-center gap-2 px-2">
                 <AlertTriangle className="h-5 w-5 text-[#F6B21A]" /> Active Incidents
              </h2>
              {activeIncidents.length === 0 ? (
                <div className="flex items-center gap-4 rounded-[1.5rem] border border-emerald-200 bg-emerald-50 px-6 py-5 shadow-sm">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                    <CheckCircle className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                     <p className="text-lg font-black text-emerald-800">All Systems Operational</p>
                     <p className="text-xs font-bold text-emerald-600/80">No active incidents are currently tracking.</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {activeIncidents.map((inc) => (
                    <div key={inc.id} className="rounded-[1.5rem] border border-orange-200 bg-white overflow-hidden shadow-lg relative group">
                      <div className="absolute top-0 left-0 w-1.5 h-full bg-orange-400 group-hover:bg-orange-500 transition-colors" />
                      
                      <div className="px-6 py-5 border-b border-gray-100 bg-orange-50/30">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap mb-2">
                              <span className="inline-flex items-center rounded border border-orange-200 bg-orange-100 px-2.5 py-0.5 text-[9px] font-black uppercase tracking-widest text-orange-700">
                                {inc.impact}
                              </span>
                              <span className="text-[10px] font-black tracking-widest text-gray-400 uppercase">→ {inc.status.replace("_", " ")}</span>
                            </div>
                            <p className="text-xl font-black text-[#08254B]">{inc.title}</p>
                            <p className="text-xs font-bold text-gray-500 mt-1">
                               {inc.services.map((s) => s.service.name).join(", ")}
                            </p>
                          </div>
                          <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 shrink-0 bg-gray-50 px-2 py-1 rounded-md border border-gray-100">
                            {new Date(inc.createdAt).toLocaleDateString("en-IN")}
                          </span>
                        </div>
                      </div>
                      <div className="px-6 py-4 bg-white/50 space-y-4">
                        <div className="space-y-3">
                          {inc.updates.slice(0, 3).map((u) => (
                            <div key={u.id} className="text-sm font-medium text-gray-600 border-l-2 border-[#F6B21A] pl-3 py-0.5 bg-gray-50/50 rounded-r-md">
                              <span className="font-black text-[#08254B] uppercase tracking-wider text-[10px] mr-2">{u.status}</span> 
                              {u.body}
                            </div>
                          ))}
                        </div>
                        <div className="pt-2">
                           <UpdateIncidentForm incidentId={inc.id} currentStatus={inc.status} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
           </div>

           {/* Recent resolved */}
           <div className="space-y-6">
              <h2 className="text-xl font-black text-[#08254B] uppercase tracking-widest flex items-center gap-2 px-2">
                 <CheckCircle className="h-5 w-5 text-emerald-500" /> Resolved
              </h2>
              {recentResolved.length === 0 ? (
                 <div className="rounded-[1.5rem] border border-dashed border-[#EAD8B6] bg-white py-12 text-center text-sm font-bold text-gray-400">
                    No resolved incidents.
                 </div>
              ) : (
                <div className="space-y-3">
                  {recentResolved.map((inc) => (
                    <div key={inc.id} className="flex flex-col gap-2 rounded-[1rem] border border-[#EAD8B6]/60 bg-white p-4 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                           <CheckCircle className="h-4 w-4 text-emerald-500" />
                        </div>
                        <div className="min-w-0">
                           <p className="text-sm font-black text-[#08254B] leading-tight mb-1">{inc.title}</p>
                           <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 truncate">
                             {inc.services.map((s) => s.service.name).join(", ")}
                           </p>
                        </div>
                      </div>
                      <div className="text-right pt-2 border-t border-gray-50 mt-1">
                         <span className="text-[9px] font-black uppercase tracking-widest text-gray-400">
                           {inc.resolvedAt ? new Date(inc.resolvedAt).toLocaleDateString("en-IN") : "—"}
                         </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
           </div>
        </div>

      </div>
    </div>
  );
}
