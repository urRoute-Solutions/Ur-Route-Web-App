import { requireAdmin } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import { getOnlineAgentIds } from "@/lib/agent-presence";
import { UserCheck, Headphones, ArrowLeft, ShieldCheck, AtSign } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { CreateAgentForm } from "./create-agent-form";

export default async function AdminAgentsPage() {
  await requireAdmin();

  const [agents, onlineIds] = await Promise.all([
    prisma.user.findMany({
      where: { role: "AGENT" },
      select: {
        id: true, fullName: true, email: true, isActive: true, lastLoginAt: true, createdAt: true,
        _count: { select: { agentTickets: { where: { status: { in: ["OPEN", "IN_PROGRESS"] } } } } },
      },
      orderBy: { createdAt: "desc" },
    }),
    getOnlineAgentIds(),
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
              <h1 className="text-5xl md:text-6xl font-black tracking-tight text-white mb-3 leading-none">Support Agents</h1>
              <p className="text-white/70 text-base md:text-lg font-medium">
                Manage global support agents and their operational status.
              </p>
            </div>
            
            <div className="shrink-0 pb-2">
               <CreateAgentForm />
            </div>
          </div>
        </div>
      </div>

      <div className="container px-6 sm:px-10 -mt-24 relative z-20 max-w-5xl mx-auto space-y-10">
        
        {/* Summary row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-[1.5rem] bg-white border border-[#EAD8B6]/60 p-6 shadow-xl relative overflow-hidden group hover:-translate-y-1 transition-transform">
             <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><Headphones className="w-16 h-16 text-[#08254B]" /></div>
             <p className="text-[11px] font-black uppercase tracking-widest text-[#08254B]/60 mb-2 mt-4 relative z-10">Total Agents</p>
             <p className="text-4xl font-black text-[#08254B] relative z-10">{agents.length}</p>
          </div>
          <div className="rounded-[1.5rem] bg-gradient-to-br from-emerald-50 to-white border border-emerald-100 p-6 shadow-xl relative overflow-hidden group hover:-translate-y-1 transition-transform">
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><UserCheck className="w-16 h-16 text-emerald-600" /></div>
             <p className="text-[11px] font-black uppercase tracking-widest text-emerald-700/60 mb-2 mt-4 relative z-10">Online Now</p>
             <p className="text-4xl font-black text-emerald-600 relative z-10">{onlineIds.length}</p>
          </div>
          <div className="rounded-[1.5rem] bg-white border border-[#EAD8B6]/60 p-6 shadow-xl relative overflow-hidden group hover:-translate-y-1 transition-transform">
             <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><ShieldCheck className="w-16 h-16 text-[#08254B]" /></div>
             <p className="text-[11px] font-black uppercase tracking-widest text-[#08254B]/60 mb-2 mt-4 relative z-10">Open Tickets Assigned</p>
             <p className="text-4xl font-black text-[#08254B] relative z-10">{agents.reduce((sum, a) => sum + a._count.agentTickets, 0)}</p>
          </div>
        </div>

        {agents.length === 0 ? (
          <div className="rounded-[2.5rem] border-2 border-dashed border-[#EAD8B6] bg-white py-24 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <Headphones className="mx-auto h-16 w-16 text-[#F6B21A]/30 mb-6" />
            <p className="font-black text-3xl text-[#08254B]">No agents yet</p>
            <p className="mt-3 text-sm font-bold text-gray-500 max-w-sm mx-auto">
              Add your first support agent using the form above.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {agents.map((a) => {
              const isOnline = onlineIds.includes(a.id);
              return (
                <div
                  key={a.id}
                  className="group flex flex-col md:flex-row md:items-center justify-between gap-5 bg-white rounded-[1.5rem] p-5 md:p-6 shadow-[0_4px_20px_-10px_rgba(8,37,75,0.08)] hover:shadow-[0_10px_30px_-10px_rgba(8,37,75,0.12)] transition-all transform hover:-translate-y-0.5 relative overflow-hidden border border-[#EAD8B6]/60"
                >
                  {/* Accent border on hover */}
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-[#08254B] group-hover:bg-[#F6B21A] transition-colors duration-300" />
                  
                  <div className="flex items-center gap-5 min-w-0 pl-2">
                    <div className="w-14 h-14 rounded-full bg-[#08254B]/5 flex items-center justify-center shrink-0 border border-[#08254B]/10 relative">
                       <span className="font-black text-[#08254B] text-xs">
                          {a.fullName.substring(0,2).toUpperCase()}
                       </span>
                       <span className={cn(
                          "absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-white",
                          isOnline ? "bg-emerald-500 animate-pulse" : "bg-gray-300"
                        )} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xl font-black text-[#08254B] truncate mb-1">{a.fullName}</p>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-gray-500">
                        <span className="flex items-center gap-1.5 bg-gray-50 px-2 py-0.5 rounded-md border border-gray-100 text-[#08254B]">
                          <AtSign className="h-3 w-3" /> {a.email}
                        </span> 
                        &bull; Joined {new Date(a.createdAt).toLocaleDateString("en-IN")}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center flex-wrap gap-6 shrink-0 mt-3 md:mt-0 pl-2 md:pl-0 w-full md:w-auto border-t md:border-none border-gray-100 pt-3 md:pt-0">
                    <div className="flex flex-col items-center">
                       <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Open Tickets</p>
                       <span className="inline-flex items-center rounded-md bg-gray-100 px-3 py-1 font-mono text-lg font-black text-[#08254B]">
                         {a._count.agentTickets}
                       </span>
                    </div>
                    
                    <div className="flex flex-col items-end shrink-0 border-l border-gray-100 pl-6 h-full justify-center">
                       <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Last seen</p>
                       <p className="text-sm font-bold text-[#08254B]">
                         {a.lastLoginAt ? new Date(a.lastLoginAt).toLocaleDateString("en-IN") : "Never"}
                       </p>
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
