"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Heart,
  Star,
  MapPin,
  Clock,
  Wifi,
  Tv,
  Coffee,
  Shield,
  Zap,
  Bed,
  Plug,
  Headphones,
  CheckCircle2,
  Wind,
  Calendar,
  Users,
  ArrowRight,
} from "lucide-react";
import type { LuxuryRouteStay } from "./home-data";

interface RouteDetailModalProps {
  item: LuxuryRouteStay | null;
  onClose: () => void;
  onSelectSimilar: (item: LuxuryRouteStay) => void;
  allStays: LuxuryRouteStay[];
}

export function RouteDetailModal({
  item,
  onClose,
  onSelectSimilar,
  allStays,
}: RouteDetailModalProps) {
  const [liked, setLiked] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<string>("");
  const [passengers, setPassengers] = useState(1);
  const [checkInDate, setCheckInDate] = useState("Dec 24, 2026");
  const [checkOutDate, setCheckOutDate] = useState("Dec 28, 2026");

  useEffect(() => {
    if (item) {
      setSelectedPhoto(item.photo);
      setLiked(false);
      // Lock body scroll
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [item]);

  // Handle ESC key to close
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!item) return null;

  const similar = allStays.filter((s) => s.id !== item.id).slice(0, 3);
  const totalAmount = item.busPrice * passengers;

  const renderAmenityIcon = (iconName: string) => {
    switch (iconName) {
      case "wifi":
        return <Wifi className="h-4 w-4 text-[#F39419]" />;
      case "tv":
        return <Tv className="h-4 w-4 text-[#F39419]" />;
      case "coffee":
        return <Coffee className="h-4 w-4 text-[#F39419]" />;
      case "shield":
        return <Shield className="h-4 w-4 text-[#F39419]" />;
      case "zap":
        return <Zap className="h-4 w-4 text-[#F39419]" />;
      case "bed":
        return <Bed className="h-4 w-4 text-[#F39419]" />;
      case "plug":
        return <Plug className="h-4 w-4 text-[#F39419]" />;
      case "wind":
        return <Wind className="h-4 w-4 text-[#F39419]" />;
      case "headphones":
        return <Headphones className="h-4 w-4 text-[#F39419]" />;
      default:
        return <MapPin className="h-4 w-4 text-[#F39419]" />;
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[1000] flex justify-end">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        />

        {/* Modal / Sliding Container */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.98 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-5xl h-full max-h-screen overflow-y-auto bg-[#FDF0E7] shadow-2xl p-6 sm:p-10 text-[#1D1A1C]"
        >
          {/* Top Peach Tint Band */}
          <div className="sticky top-0 z-20 -mx-6 sm:-mx-10 -mt-6 sm:-mt-10 px-6 sm:px-10 py-4 bg-[#F7D9C6]/90 backdrop-blur-md flex items-center justify-between border-b border-[#1D1A1C]/10 mb-6">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#5C5156] flex-wrap">
              <span className="hover:text-[#1D1A1C] cursor-pointer" onClick={onClose}>
                Home
              </span>
              <span>›</span>
              <span>Routes & Stays</span>
              <span>›</span>
              <span className="text-[#1D1A1C] font-semibold truncate max-w-[200px] sm:max-w-md">
                {item.name}
              </span>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close details"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80 hover:bg-white text-[#1D1A1C] shadow-sm transition-transform hover:scale-110 active:scale-95"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Main 2-Column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Photos Gallery */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border border-white/60 group">
                <Image
                  src={selectedPhoto || item.photo}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <button
                  type="button"
                  onClick={() => setLiked(!liked)}
                  className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/85 backdrop-blur-md text-[#1D1A1C] shadow-md transition-all hover:scale-110 active:scale-95"
                >
                  <Heart
                    className={`h-5 w-5 transition-colors ${
                      liked ? "fill-[#FF4D5E] text-[#FF4D5E]" : "text-[#1D1A1C]"
                    }`}
                  />
                </button>

                {item.badge && (
                  <div className="absolute bottom-4 left-4 rounded-full bg-[#1D1A1C]/80 backdrop-blur-md px-4 py-1.5 text-xs font-semibold text-white tracking-wide border border-white/20">
                    {item.badge}
                  </div>
                )}
              </div>

              {/* 3 Interior Thumbs */}
              <div className="grid grid-cols-3 gap-3">
                {item.interiorThumbs.map((thumb, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedPhoto(thumb)}
                    className={`relative aspect-[4/3] rounded-2xl overflow-hidden border-2 transition-all ${
                      selectedPhoto === thumb ? "border-[#F39419] shadow-md scale-[1.02]" : "border-white/80 opacity-85 hover:opacity-100"
                    }`}
                  >
                    <Image src={thumb} alt={`View ${idx + 1}`} fill className="object-cover" />
                    {idx === 2 && (
                      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center text-white font-bold text-sm">
                        +9 Photos
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column: Title, Host, Story, Booking Card, Ratings, Amenities */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Title & Host */}
              <div>
                <h1 className="font-editorial text-3xl sm:text-4xl text-[#1D1A1C] font-normal leading-tight">
                  {item.name}
                </h1>
                <div className="flex items-center gap-3 mt-3">
                  <span className="text-xs text-[#5C5156]">Operated & Hosted by</span>
                  <div className="relative h-7 w-7 rounded-full overflow-hidden border border-white shadow-sm">
                    <Image src={item.operatorAvatar} alt={item.operatorName} fill className="object-cover" />
                  </div>
                  <span className="text-xs font-bold text-[#1D1A1C] flex items-center gap-1">
                    {item.operatorName}
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#2FA84F]" />
                  </span>
                </div>
              </div>

              {/* About paragraph */}
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 border border-white/80">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#5C5156] mb-1.5">
                  About this Journey
                </h3>
                <p className="text-xs sm:text-sm text-[#5C5156] leading-relaxed">
                  {item.description}
                </p>
                <div className="mt-3 pt-3 border-t border-[#1D1A1C]/10 flex items-center justify-between text-xs font-semibold text-[#1D1A1C]">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#F39419]" /> {item.duration} Journey
                  </span>
                  <span className="text-[#5C5156]">{item.busType}</span>
                </div>
              </div>

              {/* Booking Card */}
              <div className="bg-white rounded-3xl p-5 shadow-lg border border-[#F39419]/25 flex flex-col gap-4">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#5C5156]">Starting Fare</span>
                    <div className="flex items-baseline gap-1">
                      <span className="font-editorial text-3xl font-bold text-[#1D1A1C]">₹{item.busPrice}</span>
                      <span className="text-xs text-[#5C5156]">/ seat</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-[#5C5156]">Stay Option</span>
                    <p className="text-sm font-bold text-[#F39419]">₹{item.stayPrice} <span className="text-[10px] font-normal text-[#5C5156]">/ night</span></p>
                  </div>
                </div>

                {/* Dates Box */}
                <div className="grid grid-cols-2 rounded-2xl border border-[#1D1A1C]/10 overflow-hidden divide-x divide-[#1D1A1C]/10 bg-[#FDF0E7]/50 text-xs">
                  <div className="p-2.5">
                    <span className="text-[10px] font-bold uppercase text-[#5C5156]">Departure</span>
                    <p className="font-semibold text-[#1D1A1C]">{checkInDate}</p>
                  </div>
                  <div className="p-2.5">
                    <span className="text-[10px] font-bold uppercase text-[#5C5156]">Return Option</span>
                    <p className="font-semibold text-[#1D1A1C]">{checkOutDate}</p>
                  </div>
                </div>

                {/* Guests Stepper */}
                <div className="flex items-center justify-between px-2 text-xs font-medium text-[#1D1A1C]">
                  <span className="flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-[#5C5156]" /> Travelers
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setPassengers(Math.max(1, passengers - 1))}
                      className="h-7 w-7 rounded-full border border-[#1D1A1C]/20 bg-white font-bold flex items-center justify-center hover:bg-[#FDF0E7]"
                    >
                      -
                    </button>
                    <span className="font-bold text-sm min-w-[14px] text-center">{passengers}</span>
                    <button
                      type="button"
                      onClick={() => setPassengers(passengers + 1)}
                      className="h-7 w-7 rounded-full border border-[#1D1A1C]/20 bg-white font-bold flex items-center justify-center hover:bg-[#FDF0E7]"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Total & CTA */}
                <div className="pt-2 border-t border-[#1D1A1C]/10 flex items-center justify-between">
                  <span className="text-xs text-[#5C5156]">Total Estimated: <strong className="text-[#1D1A1C] text-sm">₹{totalAmount}</strong></span>
                </div>

                <Link
                  href={`/search?origin=${encodeURIComponent(item.from)}&destination=${encodeURIComponent(item.to)}`}
                  className="w-full flex items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold shadow-md transition-all hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] bg-[#1D1A1C] text-white hover:bg-[#F39419] hover:text-[#1D1A1C]"
                >
                  Book Now <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Rating Row with social proof */}
              <div className="flex items-center justify-between bg-white/70 rounded-2xl p-4 border border-white/80">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold font-editorial text-[#1D1A1C]">{item.rating}</span>
                  <div className="flex items-center text-[#FF4D5E]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs text-[#5C5156]">({item.reviewsCount} reviews)</span>
                </div>

                <div className="flex -space-x-2 overflow-hidden">
                  <div className="inline-block h-7 w-7 rounded-full ring-2 ring-white overflow-hidden relative">
                    <Image src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" alt="r1" fill className="object-cover" />
                  </div>
                  <div className="inline-block h-7 w-7 rounded-full ring-2 ring-white overflow-hidden relative">
                    <Image src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" alt="r2" fill className="object-cover" />
                  </div>
                  <div className="inline-block h-7 w-7 rounded-full ring-2 ring-white overflow-hidden relative">
                    <Image src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" alt="r3" fill className="object-cover" />
                  </div>
                </div>
              </div>

              {/* Amenities Grid (3x2) */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#5C5156] mb-2.5">
                  Included Amenities
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {item.amenities.map((amenity, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 rounded-xl bg-white/80 p-2.5 text-xs text-[#1D1A1C] font-medium border border-white/60 shadow-xs"
                    >
                      {renderAmenityIcon(amenity.icon)}
                      <span className="truncate">{amenity.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Similar Places to Stay / Routes Section */}
          <div className="mt-12 pt-8 border-t border-[#1D1A1C]/15">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-editorial text-2xl text-[#1D1A1C]">Similar Routes & Stays</h3>
              <span className="text-xs font-bold text-[#5C5156] tracking-wider uppercase">Recommended</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {similar.map((sim) => (
                <div
                  key={sim.id}
                  onClick={() => onSelectSimilar(sim)}
                  className="group cursor-pointer rounded-2xl bg-white p-3 shadow-sm border border-white/80 transition-all hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-2.5">
                    <Image src={sim.photo} alt={sim.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-2 left-2 rounded-full bg-white/90 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-bold text-[#1D1A1C]">
                      ₹{sim.busPrice}
                    </div>
                  </div>
                  <h4 className="font-bold text-xs text-[#1D1A1C] truncate">{sim.name}</h4>
                  <p className="text-[11px] text-[#5C5156] truncate">{sim.area}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
