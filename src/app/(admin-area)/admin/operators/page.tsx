import { requireRole } from "@/lib/auth/session";
import { operatorRepository } from "@/repositories/operator.repository";
import { Building2, ArrowLeft, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { OperatorStatusButton } from "./operator-status-button";
import type { OperatorStatus } from "@prisma/client";

const STATUS_TABS = ["ALL", "PENDING", "ACTIVE", "SUSPENDED"] as const;
type StatusTab = (typeof STATUS_TABS)[number];

const TAB_LABEL: Record<StatusTab, string> = {
  ALL: "All",
  PENDING: "Pending",
  ACTIVE: "Active",
  SUSPENDED: "Suspended",
};

const STATUS_STYLE: Record<string, string> = {
  ACTIVE: "bg-emerald-50 text-emerald-700 border-emerald-200",
  PENDING: "bg-[#F6B21A]/10 text-[#08254B] border-[#F6B21A]/30",
  SUSPENDED: "bg-red-50 text-red-700 border-red-200",
};

export default async function AdminOperatorsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  await requireRole("ADMIN");
  const { status: statusParam } = await searchParams;
  const selected: StatusTab = STATUS_TABS.includes(statusParam as StatusTab)
    ? (statusParam as StatusTab)
    : "ALL";

  // Fetch everything once — the operator directory is small enough that
  // filtering/counting in memory (same pattern as the admin support page)
  // avoids a round-trip per tab while keeping counts accurate.
  const [allOperators] = await operatorRepository.list({ page: 1, pageSize: 200 });

  const counts: Record<StatusTab, number> = {
    ALL: allOperators.length,
    PENDING: allOperators.filter((o) => o.status === "PENDING").length,
    ACTIVE: allOperators.filter((o) => o.status === "ACTIVE").length,
    SUSPENDED: allOperators.filter((o) => o.status === "SUSPENDED").length,
  };

  const operators = selected === "ALL" ? allOperators : allOperators.filter((o) => o.status === selected);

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
              <h1 className="text-5xl md:text-6xl font-black tracking-tight text-white mb-3 leading-none">Operators</h1>
              <p className="text-white/70 text-base md:text-lg font-medium">
                Manage the bus operator directory across the urRoute platform.
              </p>
            </div>
            
            <div className="shrink-0 pb-2">
               <div className="rounded-[1.5rem] bg-white/10 px-6 py-3 border border-white/20 text-center backdrop-blur-md">
                 <p className="text-3xl font-black text-white leading-none">{counts.ALL}</p>
                 <p className="text-[10px] font-bold uppercase tracking-widest text-white/50 mt-1">Total Operators</p>
               </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container px-6 sm:px-10 -mt-24 relative z-20 max-w-5xl mx-auto space-y-10">
        
        {/* Status filter */}
        <div className="bg-white rounded-[2rem] p-4 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-[#EAD8B6]/60 inline-flex flex-wrap items-center gap-2">
          {STATUS_TABS.map((tab) => (
            <Link
              key={tab}
              href={tab === "ALL" ? "/admin/operators" : `/admin/operators?status=${tab}`}
              className={cn(
                "inline-flex items-center gap-2 rounded-[1rem] px-5 py-2.5 text-xs font-black uppercase tracking-widest transition-all",
                selected === tab
                  ? "bg-[#08254B] text-white shadow-md shadow-[#08254B]/20"
                  : "bg-transparent text-[#08254B]/60 hover:bg-gray-100 hover:text-[#08254B]",
              )}
            >
              {TAB_LABEL[tab]}
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[10px] font-black",
                  selected === tab ? "bg-[#F6B21A] text-[#08254B]" : "bg-gray-200 text-[#08254B]/50",
                )}
              >
                {counts[tab]}
              </span>
            </Link>
          ))}
        </div>

        {operators.length === 0 ? (
          <div className="rounded-[2.5rem] border-2 border-dashed border-[#EAD8B6] bg-white py-24 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <Building2 className="mx-auto h-16 w-16 text-[#F6B21A]/30 mb-6" />
            <p className="font-black text-3xl text-[#08254B]">
              {selected === "ALL" ? "No operators yet" : `No ${TAB_LABEL[selected].toLowerCase()} operators`}
            </p>
            <p className="mt-3 text-sm font-bold text-gray-500 max-w-sm mx-auto">
              There are currently no records matching this status criteria.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {operators.map((o) => (
              <div
                key={o.id}
                className="group flex flex-col md:flex-row md:items-center justify-between gap-5 bg-white rounded-[1.5rem] p-5 md:p-6 shadow-[0_4px_20px_-10px_rgba(8,37,75,0.08)] hover:shadow-[0_10px_30px_-10px_rgba(8,37,75,0.12)] transition-all transform hover:-translate-y-0.5 relative overflow-hidden border border-[#EAD8B6]/60"
              >
                {/* Accent border on hover */}
                <div className="absolute top-0 left-0 w-1.5 h-full bg-[#08254B] group-hover:bg-[#F6B21A] transition-colors duration-300" />
                
                <div className="flex items-center gap-5 min-w-0 pl-2">
                  <div className="w-14 h-14 rounded-2xl bg-[#08254B]/5 flex items-center justify-center shrink-0">
                    <Building2 className="h-6 w-6 text-[#08254B]/40" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xl font-black text-[#08254B] truncate mb-1">{o.name}</p>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-gray-500">
                      <span className="flex items-center gap-1.5 bg-gray-50 px-2 py-0.5 rounded-md border border-gray-100">
                        <span className="font-mono text-[#08254B]">{o.urid}</span>
                      </span> 
                      &bull; {o.slug} &bull; {o.city ?? "No City"} &bull; {o.contactEmail}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center flex-wrap gap-4 shrink-0 mt-3 md:mt-0 pl-2 md:pl-0 w-full md:w-auto border-t md:border-none border-gray-100 pt-3 md:pt-0">
                  <div className="mr-auto md:mr-0 flex flex-col md:items-end">
                    <span className={cn("inline-flex items-center rounded border px-3 py-1 text-[10px] font-black uppercase tracking-widest mb-1", STATUS_STYLE[o.status] || "bg-gray-100 text-gray-500 border-gray-200")}>
                      {o.status}
                    </span>
                    <p className="text-[10px] font-bold text-gray-400">
                       Joined {new Date(o.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </p>
                  </div>
                  
                  <div className="shrink-0 flex items-center ml-2">
                    <OperatorStatusButton operatorId={o.id} operatorName={o.name} status={o.status as OperatorStatus} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
