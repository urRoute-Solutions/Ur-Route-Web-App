"use client";

import { useEffect, useState } from "react";
import { Copy, Check, Users, Link2, Gift, Share2, ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

type ReferralData = {
  referralCode: string;
  totalReferrals: number;
  referrals: Array<{ fullName: string; joinedAt: string }>;
};

export default function ReferralPage() {
  const [data, setData] = useState<ReferralData | null>(null);
  const [copied, setCopied] = useState<"code" | "link" | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/referral")
      .then((r) => r.json())
      .then((j) => {
        setData(j.data ?? null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  function copyCode() {
    if (!data) return;
    navigator.clipboard.writeText(data.referralCode);
    setCopied("code");
    toast.success("Referral code copied!");
    setTimeout(() => setCopied(null), 2000);
  }

  function copyLink() {
    if (!data) return;
    const link = `${window.location.origin}/register?ref=${data.referralCode}`;
    navigator.clipboard.writeText(link);
    setCopied("link");
    toast.success("Referral link copied!");
    setTimeout(() => setCopied(null), 2000);
  }

  function share() {
    if (!data) return;
    const link = `${window.location.origin}/register?ref=${data.referralCode}`;
    if (navigator.share) {
      navigator.share({ title: "Join urRoute", text: "Book buses and earn rewards on urRoute!", url: link });
    } else {
      copyLink();
    }
  }

  return (
    <div className="min-h-screen bg-[#FFF8EE] pb-20">
      {/* Premium Header */}
      <div className="bg-[#08254B] shadow-2xl relative z-10 pt-[104px] pb-12 rounded-b-[2rem] border-b border-[#EAD8B6]/20">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        
        <div className="container relative z-10 px-4 md:px-8">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
            <Link href="/dashboard" className="inline-flex items-center justify-center gap-1.5 text-[11px] font-black uppercase tracking-widest text-[#F6B21A] hover:text-white transition-colors mb-6 group">
              <div className="w-6 h-6 rounded-full bg-[#F6B21A]/10 border border-[#F6B21A]/20 flex items-center justify-center group-hover:bg-[#F6B21A] group-hover:border-[#F6B21A] transition-colors">
                <ArrowLeft className="h-3 w-3 text-[#F6B21A] group-hover:text-[#08254B]" />
              </div>
              Back to Dashboard
            </Link>
            
            <div className="w-14 h-14 rounded-2xl bg-[#F6B21A] border border-[#F6B21A] flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(246,178,26,0.3)]">
              <Gift className="h-6 w-6 text-[#08254B]" />
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-2">Refer Friends</h1>
            <p className="text-white/60 text-sm font-semibold max-w-md">
              Share urRoute and grow together. When your friends sign up and book their first trip, both of you get rewarded.
            </p>
          </div>
        </div>
      </div>

      <div className="container py-10 px-4 md:px-8 max-w-xl -mt-8 relative z-20">
        <div className="space-y-6">
          
          {/* Main Referral Code Card */}
          <div className="bg-white rounded-[2rem] p-6 md:p-8 shadow-xl" style={{ border: "1px solid #EAD8B6" }}>
            <p className="text-[11px] font-black uppercase tracking-widest text-[#08254B] mb-4 text-center">Your unique referral code</p>

            {loading ? (
              <Skeleton className="h-20 w-full rounded-2xl bg-[#EAD8B6]/20 mb-6" />
            ) : data ? (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="flex-1 rounded-2xl border-2 border-dashed border-[#F6B21A]/50 bg-[#F6B21A]/5 px-4 py-4 text-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -skew-x-12 translate-x-[-200%] group-hover:animate-[shimmer_2s_infinite]" />
                    <p className="text-3xl font-black font-mono tracking-widest text-[#08254B]">
                      {data.referralCode}
                    </p>
                  </div>
                  <button
                    onClick={copyCode}
                    className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-2xl border-2 bg-white transition-all text-[#08254B] hover:shadow-lg hover:-translate-y-0.5"
                    style={{ borderColor: copied === "code" ? "#10b981" : "#EAD8B6" }}
                    aria-label="Copy code"
                  >
                    {copied === "code" ? <Check className="h-7 w-7 text-emerald-500" /> : <Copy className="h-6 w-6" />}
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={copyLink}
                    className={cn(
                      "flex items-center justify-center gap-2 rounded-xl border-2 px-4 py-3.5 text-sm font-black uppercase tracking-widest transition-all",
                      copied === "link"
                        ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                        : "border-[#EAD8B6] bg-white text-[#08254B] hover:bg-[#FFF8EE]"
                    )}
                  >
                    <Link2 className="h-4 w-4" />
                    {copied === "link" ? "Copied!" : "Copy link"}
                  </button>
                  <button
                    onClick={share}
                    className="flex items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-black uppercase tracking-widest text-[#08254B] shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all"
                    style={{ backgroundColor: "#F6B21A" }}
                  >
                    <Share2 className="h-4 w-4" />
                    Share
                  </button>
                </div>
              </div>
            ) : null}
          </div>

          {/* Stats Card */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border flex items-center justify-between" style={{ borderColor: "#EAD8B6" }}>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#08254B]/5 border border-[#EAD8B6]/50">
                <Users className="h-5 w-5 text-[#08254B]" />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase tracking-widest text-gray-400">Total Friends Joined</p>
                <div className="flex items-center gap-2">
                  <div className="text-3xl font-black text-[#08254B] leading-none mt-1">
                    {loading ? <Skeleton className="h-8 w-12 bg-[#EAD8B6]/40" /> : (data?.totalReferrals ?? "0")}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Referred friends list */}
          {!loading && data && data.referrals.length > 0 && (
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm" style={{ border: "1px solid #EAD8B6" }}>
              <div className="px-6 py-4 bg-gray-50/50 border-b border-gray-100">
                <p className="text-[11px] font-black uppercase tracking-widest text-[#08254B]">People who joined</p>
              </div>
              <div className="divide-y divide-gray-100">
                {data.referrals.map((r, i) => (
                  <div key={i} className="flex items-center justify-between px-6 py-4 hover:bg-[#FFF8EE] transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#08254B] border-2 border-[#F6B21A] text-sm font-black text-white shadow-sm">
                        {r.fullName[0]?.toUpperCase()}
                      </div>
                      <span className="font-bold text-[#08254B]">{r.fullName}</span>
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
                      {new Date(r.joinedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
