import { requireRole } from "@/lib/auth/session";
import { getBookingUseCase } from "@/usecases/bookings/get-booking.usecase";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { CancelBookingButton } from "./cancel-button";
import { PayButton } from "./pay-button";
import { ReviewForm } from "./review-form";
import { EditPassengersButton } from "./edit-passengers-button";
import { BackButton } from "@/components/ui/back-button";
import { AnimatedRouteMapBg } from "@/components/ui/animated-route-map-bg";
import { CheckCircle2, Clock, XCircle, MapPin, Users, Calendar, CreditCard, Tag, Ticket, Star, Sparkles } from "lucide-react";

export default async function BookingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const principal = await requireRole("TRAVELER");
  const { id } = await params;

  let booking;
  try {
    booking = await getBookingUseCase(id, principal);
  } catch {
    notFound();
  }

  // Check if review already exists (server-side, no extra round-trip)
  const existingReview = await prisma.review.findUnique({
    where: { bookingId: booking.id },
    select: { rating: true, comment: true },
  });

  const isPending = booking.status === "PENDING";
  const isConfirmed = booking.status === "CONFIRMED";
  const isCompleted = booking.status === "COMPLETED";
  const isCancellable = isPending || isConfirmed;
  const showTicket = isConfirmed || isCompleted;
  const discountTotal = booking.discountMinor + booking.groupBonusMinor;

  const isCancelled = booking.status === "CANCELLED";

  return (
    <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 py-8 pb-24 space-y-6">
      <BackButton fallback="/bookings" label="My Bookings" variant="ghost" />

      {/* ── Espresso-Charcoal Status Hero Card ── */}
      <div
        className="relative overflow-hidden rounded-3xl px-6 py-7 sm:px-8 sm:py-8 text-white shadow-[0_20px_50px_-15px_rgba(29,26,28,0.32)] border border-[#F39419]/25"
        style={{
          background: "linear-gradient(135deg, #1D1A1C 0%, #2A2224 55%, #3B2B23 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#F39419]/75 to-transparent"
        />
        <AnimatedRouteMapBg className="opacity-30" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F39419]/20 border border-[#F39419]/40 text-[#F6B21A]">
              {isConfirmed || isCompleted ? (
                <CheckCircle2 className="h-6 w-6" />
              ) : isCancelled ? (
                <XCircle className="h-6 w-6 text-rose-400" />
              ) : (
                <Clock className="h-6 w-6" />
              )}
            </div>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#F6B21A]">
                Booking Reference
              </p>
              <h1 className="font-editorial text-2xl sm:text-3xl font-normal text-white tracking-tight mt-0.5">
                {isConfirmed
                  ? "Booking Confirmed"
                  : isPending
                  ? "Payment Pending"
                  : isCancelled
                  ? "Booking Cancelled"
                  : "Trip Completed"}
              </h1>
              <p className="text-xs sm:text-sm text-[#F7D9C6]/80 mt-1">
                PNR: <span className="font-mono font-extrabold text-white">{booking.pnr}</span>
              </p>
            </div>
          </div>

          <span
            className={`inline-flex items-center self-start sm:self-center rounded-full px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-widest border ${
              isConfirmed
                ? "bg-emerald-500/20 text-emerald-300 border-emerald-400/40"
                : isPending
                ? "bg-[#F39419] text-[#1D1A1C] border-[#F6B21A]"
                : isCancelled
                ? "bg-rose-500/20 text-rose-300 border-rose-400/40"
                : "bg-white/15 text-white border-white/25"
            }`}
          >
            {booking.status}
          </span>
        </div>
      </div>

      {/* ── Side-by-Side Split Layout ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Journey + Passengers + Review */}
        <div className="lg:col-span-7 space-y-6">
          {/* Journey details */}
          <div className="rounded-3xl bg-white/95 backdrop-blur-md border border-[#1D1A1C]/8 shadow-xs overflow-hidden">
            <div className="px-5 py-4 bg-[#FFF9F2] border-b border-stone-100 flex items-center gap-2">
              <MapPin className="h-4.5 w-4.5 text-[#F39419]" />
              <h2 className="text-sm font-extrabold text-[#1D1A1C]">Journey Details</h2>
            </div>
            <div className="p-5 space-y-3.5 text-sm">
              <div className="flex items-center gap-3 text-[#1D1A1C] font-semibold">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FFF8EE] border border-[#EAD8B6] text-[#B86800]">
                  <Users className="h-4 w-4" />
                </span>
                <span>{booking.passengerCount} passenger{booking.passengerCount > 1 ? "s" : ""}</span>
              </div>
              <div className="flex items-center gap-3 text-[#5C5156] font-medium">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FFF8EE] border border-[#EAD8B6] text-[#B86800]">
                  <Calendar className="h-4 w-4" />
                </span>
                <span>{new Date(booking.createdAt).toLocaleDateString("en-IN", { dateStyle: "full" })}</span>
              </div>
              {booking.appliedLevel && (
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#1D1A1C] text-[#F6B21A]">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#B86800] bg-[#FFF8EE] border border-[#F39419]/30 px-3 py-1 rounded-full">
                    Loyalty level {booking.appliedLevel.replace("LEVEL_", "L")} applied
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Passengers */}
          {Array.isArray(booking.passengers) && (booking.passengers as unknown[]).length > 0 && (
            <div className="rounded-3xl bg-white/95 backdrop-blur-md border border-[#1D1A1C]/8 shadow-xs overflow-hidden">
              <div className="px-5 py-4 bg-[#FFF9F2] border-b border-stone-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="h-4.5 w-4.5 text-[#F39419]" />
                  <h2 className="text-sm font-extrabold text-[#1D1A1C]">Passengers</h2>
                </div>
              </div>
              <div className="p-5 space-y-4">
                <div className="divide-y divide-stone-100">
                  {(booking.passengers as Array<{ name: string; age: number; gender: string; seatLabel: string; phone?: string }>).map((p, i) => (
                    <div key={i} className="flex items-center justify-between py-3 first:pt-0 last:pb-0 text-sm gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#1D1A1C] text-[#F6B21A] text-xs font-extrabold">
                          {p.seatLabel}
                        </span>
                        <div className="min-w-0">
                          <p className="font-bold text-[#1D1A1C] truncate">{p.name}</p>
                          {p.phone && <p className="text-xs text-[#8A7F83] font-mono">{p.phone}</p>}
                        </div>
                      </div>
                      <span className="text-xs font-bold text-[#5C5156] shrink-0">
                        {p.age}y · {p.gender}
                      </span>
                    </div>
                  ))}
                </div>
                {isCancellable && (
                  <EditPassengersButton
                    bookingId={booking.id}
                    passengers={booking.passengers as Array<{ name: string; age: number; gender: string; seatLabel: string; phone?: string }>}
                  />
                )}
              </div>
            </div>
          )}

          {/* Review section — only for completed bookings */}
          {isCompleted && (
            <div className="rounded-3xl bg-white/95 backdrop-blur-md border border-[#1D1A1C]/8 shadow-xs p-5 space-y-3">
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-[#F39419]" />
                <p className="text-sm font-extrabold text-[#1D1A1C]">Rate your trip</p>
              </div>
              {existingReview ? (
                <div className="rounded-2xl border border-[#EAD8B6] bg-[#FFFDF9] p-4 space-y-1.5">
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map((s) => (
                      <Star key={s} className="h-4 w-4" fill={s <= existingReview.rating ? "#F39419" : "none"} stroke={s <= existingReview.rating ? "#F39419" : "#8A7F83"} />
                    ))}
                    <span className="ml-1.5 text-xs font-semibold text-[#8A7F83]">Your review</span>
                  </div>
                  {existingReview.comment && <p className="text-sm text-[#1D1A1C]">{existingReview.comment}</p>}
                </div>
              ) : (
                <ReviewForm bookingId={booking.id} />
              )}
            </div>
          )}
        </div>

        {/* Right Sticky Column: Fare Breakdown & Payment Actions */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
          <div className="rounded-3xl bg-white/95 backdrop-blur-md border border-[#1D1A1C]/10 shadow-sm overflow-hidden">
            <div className="px-5 py-4 bg-[#FFF9F2] border-b border-stone-100 flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-[#1D1A1C] flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-[#F39419]" />
                Fare Breakdown
              </h2>
              <Ticket className="h-4 w-4 text-[#8A7F83]" />
            </div>

            <div className="p-5 space-y-3 text-sm">
              <div className="flex justify-between text-[#5C5156] font-medium">
                <span>Base fare</span>
                <span className="font-bold text-[#1D1A1C]">₹{(booking.baseFareMinor / 100).toFixed(2)}</span>
              </div>
              {discountTotal > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span className="flex items-center gap-1.5">
                    <Tag className="h-3.5 w-3.5" /> Loyalty discount
                  </span>
                  <span>− ₹{(discountTotal / 100).toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#5C5156] font-medium">
                <span>Tax (GST)</span>
                <span className="font-bold text-[#1D1A1C]">₹{(booking.taxMinor / 100).toFixed(2)}</span>
              </div>

              <div className="border-t border-dashed border-[#EAD8B6] pt-3 mt-2 flex justify-between items-baseline">
                <span className="font-extrabold text-base text-[#1D1A1C]">Total</span>
                <span className="font-extrabold text-2xl text-[#E68A00]">₹{(booking.totalFareMinor / 100).toFixed(2)}</span>
              </div>

              {/* Actions */}
              <div className="pt-3 flex flex-col gap-2.5">
                {isPending && <PayButton bookingId={booking.id} amountMinor={booking.totalFareMinor} />}
                {showTicket && (
                  <Button variant="outline" className="w-full h-11 rounded-full gap-2 font-extrabold border-[#1D1A1C]/15 text-[#1D1A1C] hover:bg-[#FFF8EE]" asChild>
                    <Link href={`/bookings/${booking.id}/ticket`}>
                      <Ticket className="h-4 w-4 text-[#F39419]" /> View Ticket
                    </Link>
                  </Button>
                )}
                {isCancellable && (
                  <div className="flex justify-center pt-1">
                    <CancelBookingButton bookingId={booking.id} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
