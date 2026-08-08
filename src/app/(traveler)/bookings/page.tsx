"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Bus, ArrowRight, Plus, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import type { BookingDTO } from "@/dto/booking.dto";

const STATUS_TABS = [
  { value: "", label: "All" },
  { value: "PENDING", label: "Pending" },
  { value: "CONFIRMED", label: "Confirmed" },
  { value: "COMPLETED", label: "Completed" },
  { value: "CANCELLED", label: "Cancelled" },
];

function statusVariant(status: string): "default" | "destructive" | "secondary" | "outline" {
  if (status === "CONFIRMED")  return "default"; // green-ish in ui/badge
  if (status === "CANCELLED")  return "destructive"; // red
  if (status === "COMPLETED")  return "secondary"; // gray/blue
  return "outline"; // pending
}

function statusColor(status: string) {
  if (status === "CONFIRMED")  return "bg-emerald-500 text-white border-emerald-600";
  if (status === "CANCELLED")  return "bg-rose-500 text-white border-rose-600";
  if (status === "COMPLETED")  return "bg-[#08254B] text-white border-[#08254B]";
  return "bg-[#F6B21A] text-[#08254B] border-[#F6B21A]";
}

function statusDot(status: string) {
  if (status === "CONFIRMED")  return "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]";
  if (status === "CANCELLED")  return "bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]";
  if (status === "COMPLETED")  return "bg-[#08254B]";
  return "bg-[#F6B21A] shadow-[0_0_8px_rgba(246,178,26,0.5)]";
}

export default function BookingsPage() {
  const [status, setStatus] = useState("");
  const [bookings, setBookings] = useState<BookingDTO[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ pageSize: "20" });
    if (status) params.set("status", status);
    fetch(`/api/bookings?${params}`)
      .then((r) => r.json())
      .then((json) => {
        setBookings(json.data?.items ?? []);
        setTotal(json.data?.total ?? 0);
      })
      .finally(() => setLoading(false));
  }, [status]);

  return (
    <div className="min-h-screen bg-[#FFF8EE] pb-20">
      {/* Page header banner with padding for transparent global navbar */}
      <div className="bg-[#08254B] shadow-2xl relative z-10 pt-[104px] pb-10 rounded-b-[2rem] border-b border-[#EAD8B6]/20">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        
        <div className="container relative z-10 px-4 md:px-8">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
            <p className="text-[#F6B21A] text-xs font-black uppercase tracking-widest mb-2 flex items-center justify-center gap-2">
              <Calendar className="h-3.5 w-3.5" />
              Trip History
            </p>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-3">My Bookings</h1>
            <p className="text-white/60 text-sm font-semibold mb-8">
              {total > 0 ? `You have ${total} total booking${total !== 1 ? "s" : ""} securely logged in your account.` : "Track and manage your upcoming journeys here."}
            </p>

            {/* Status tabs styled as pills over the dark background */}
            <div className="flex items-center justify-center gap-2 w-full overflow-x-auto pb-2 scrollbar-hide hide-scrollbar mb-6">
              {STATUS_TABS.map((t) => {
                const isActive = status === t.value;
                return (
                  <button
                    key={t.value}
                    onClick={() => setStatus(t.value)}
                    className={cn(
                      "shrink-0 text-sm font-black px-6 py-2.5 rounded-full transition-all border",
                      isActive
                        ? "bg-[#F6B21A] text-[#08254B] border-[#F6B21A] shadow-[0_0_15px_rgba(246,178,26,0.3)]"
                        : "bg-white/5 text-white/70 border-white/10 hover:bg-white/10 hover:text-white"
                    )}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>

            <Link href="/search">
              <Button className="h-12 px-6 rounded-xl font-black tracking-wide shadow-lg hover:shadow-xl hover:scale-105 transition-all text-[#08254B]" style={{ backgroundColor: "#F6B21A" }}>
                <Plus className="h-4 w-4 mr-1.5" />
                New Booking
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container py-10 px-4 md:px-8 max-w-4xl mx-auto relative z-20 text-left">
        {loading ? (
          <div className="space-y-4">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-28 w-full rounded-3xl bg-[#EAD8B6]/20" />
            ))}
          </div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-[3rem] shadow-sm flex flex-col items-center justify-center mx-auto" style={{ border: "1px dashed #EAD8B6" }}>
            <div className="w-20 h-20 bg-[#FFF8EE] rounded-full flex items-center justify-center mb-6 shadow-inner">
              <Bus className="h-10 w-10 text-[#F6B21A]/60" />
            </div>
            <p className="font-black text-2xl md:text-3xl text-[#08254B] mb-3">No tickets found</p>
            <p className="text-sm font-bold text-gray-500 max-w-sm mx-auto mb-8">
              {status
                ? `You currently have no ${status.toLowerCase()} bookings. Check another tab or book a new trip.`
                : "You haven't booked any trips with us yet. Start earning big rewards today!"}
            </p>
            <Link href="/search">
              <Button className="h-12 px-8 rounded-2xl font-black shadow-[0_10px_30px_-10px_rgba(246,178,26,0.6)] transition-all hover:scale-105 text-[#08254B] text-base" style={{ backgroundColor: "#F6B21A" }}>
                Search available buses
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((b) => (
              <Link
                key={b.id}
                href={`/bookings/${b.id}`}
                className="group block relative bg-white rounded-[1.5rem] overflow-hidden shadow-[0_4px_20px_-10px_rgba(8,37,75,0.08)] hover:shadow-[0_10px_30px_-10px_rgba(8,37,75,0.12)] transition-all duration-300 transform hover:-translate-y-0.5"
                style={{ border: "1px solid #EAD8B6" }}
              >
                {/* Left accent border */}
                <div className="absolute top-0 left-0 w-1.5 h-full bg-[#08254B] group-hover:bg-[#F6B21A] transition-colors duration-300" />
                
                <div className="flex flex-col md:flex-row">
                  {/* Left Side: Main Details */}
                  <div className="flex-1 p-5 md:p-6 flex flex-col justify-center">
                    <div className="flex items-center gap-4 mb-3">
                      <div className="w-12 h-12 rounded-[1rem] bg-[#FFF8EE] border border-[#EAD8B6]/50 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <Bus className="h-5 w-5 text-[#F6B21A]" />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-0.5">Booking PNR</p>
                        <p className="font-mono font-black text-xl tracking-tighter text-[#08254B]">{b.pnr}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-gray-400" />
                        <span className="text-xs font-bold text-gray-600">
                          {new Date(b.createdAt).toLocaleDateString("en-IN", {
                            weekday: "short", day: "numeric", month: "short", year: "numeric"
                          })}
                        </span>
                      </div>
                      <div className="h-1 w-1 rounded-full bg-gray-300 hidden sm:block" />
                      <div className="flex items-center gap-2 text-xs font-bold text-gray-600">
                        <span className="bg-[#08254B]/5 px-2 py-0.5 rounded-md text-[#08254B]">
                          {b.passengerCount} passenger{b.passengerCount !== 1 && "s"}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Divider (Dashed Ticket Stub Line) */}
                  <div className="hidden md:flex flex-col justify-between items-center relative w-8">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#FFF8EE] absolute -top-[7px] border-b border-[#EAD8B6]" />
                    <div className="w-px h-full border-r-2 border-dashed border-gray-200" />
                    <div className="w-3.5 h-3.5 rounded-full bg-[#FFF8EE] absolute -bottom-[7px] border-t border-[#EAD8B6]" />
                  </div>
                  
                  {/* Mobile Divider */}
                  <div className="md:hidden border-t-2 border-dashed border-gray-200 relative mx-4">
                     <div className="w-3.5 h-3.5 rounded-full bg-[#FFF8EE] absolute -left-[23px] -top-[7px] border-r border-[#EAD8B6]" />
                     <div className="w-3.5 h-3.5 rounded-full bg-[#FFF8EE] absolute -right-[23px] -top-[7px] border-l border-[#EAD8B6]" />
                  </div>

                  {/* Right Side: Stub (Price & Action) */}
                  <div className="p-5 md:p-6 md:w-[220px] flex flex-col justify-between items-start md:items-end bg-gray-50/50 md:bg-transparent">
                    <div className="flex flex-row md:flex-col items-center md:items-end justify-between w-full mb-3 md:mb-0 gap-2">
                      <div className={cn("text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full border shadow-sm flex items-center gap-1.5", statusColor(b.status))}>
                        <div className={cn("w-1.5 h-1.5 rounded-full", statusDot(b.status))} />
                        {b.status}
                      </div>
                      
                      <div className="text-right mt-1.5">
                        <p className="text-[9px] font-bold uppercase tracking-widest text-gray-400 mb-0.5 md:hidden">Total Fare</p>
                        <p className="font-black text-2xl text-[#08254B]">₹{(b.totalFareMinor / 100).toFixed(0)}</p>
                      </div>
                    </div>
                    
                    <div className="w-full flex justify-end">
                      <div className="w-8 h-8 rounded-full bg-white border border-[#EAD8B6] flex items-center justify-center group-hover:bg-[#F6B21A] group-hover:border-[#F6B21A] transition-colors shadow-sm">
                        <ArrowRight className="h-4 w-4 text-[#08254B]" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}

            {total > 20 && (
              <div className="pt-6 text-center">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 bg-white inline-block px-5 py-2 rounded-full shadow-sm" style={{ border: "1px solid #EAD8B6" }}>
                  Showing 20 of {total} bookings
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
