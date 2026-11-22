"use client";

import { useState, useId } from "react";
import Link from "next/link";
import {
  X,
  Bus,
  MapPin,
  Users,
  CheckCircle2,
  Sparkles,
  Info,
  ArrowRight,
  TrendingUp,
  Percent,
  RotateCw,
  Crown,
  ShieldCheck,
} from "lucide-react";

export interface OperatorOfferConfig {
  id: string;
  name: string;
  badge: string;
  routes: {
    name: string;
    from: string;
    to: string;
    defaultPrice: number;
  }[];
  levelOffers: {
    level: "L1" | "L2" | "L3" | "L4";
    levelName: string;
    primaryPct: number; // e.g. 10 for 10%
    companionPct: number; // e.g. 5 for 5%
    maxCapMinor: number; // paise or INR? Let's use INR, e.g. 150
    steppingStoneNote?: string;
  }[];
}

export const OPERATOR_OFFERS_DATABASE: OperatorOfferConfig[] = [
  {
    id: "skb",
    name: "SKB Travels",
    badge: "Verified Diamond Fleet",
    routes: [
      { name: "Chennai ➔ Coimbatore", from: "Chennai", to: "Coimbatore", defaultPrice: 999 },
      { name: "Bangalore ➔ Coimbatore", from: "Bangalore", to: "Coimbatore", defaultPrice: 850 },
      { name: "Salem ➔ Chennai", from: "Salem", to: "Chennai", defaultPrice: 750 },
    ],
    levelOffers: [
      {
        level: "L1",
        levelName: "Welcome Pass",
        primaryPct: 10,
        companionPct: 5,
        maxCapMinor: 150,
      },
      {
        level: "L2",
        levelName: "Explorer Tier",
        primaryPct: 12,
        companionPct: 5,
        maxCapMinor: 200,
        steppingStoneNote: "Rides 2 & 3: 7% single-digit off; Ride 4: 12% double-digit off",
      },
      {
        level: "L3",
        levelName: "Elite Loyalty",
        primaryPct: 15,
        companionPct: 6,
        maxCapMinor: 250,
      },
      {
        level: "L4",
        levelName: "Champion VIP",
        primaryPct: 20,
        companionPct: 7,
        maxCapMinor: 350,
      },
    ],
  },
  {
    id: "jubile",
    name: "Jubile Travels",
    badge: "Volvo B11R Luxury Sleeper",
    routes: [
      { name: "Chennai ➔ Madurai", from: "Chennai", to: "Madurai", defaultPrice: 899 },
      { name: "Bangalore ➔ Chennai", from: "Bangalore", to: "Chennai", defaultPrice: 799 },
      { name: "Coimbatore ➔ Chennai", from: "Coimbatore", to: "Chennai", defaultPrice: 950 },
    ],
    levelOffers: [
      {
        level: "L1",
        levelName: "Welcome Pass",
        primaryPct: 10,
        companionPct: 5,
        maxCapMinor: 150,
      },
      {
        level: "L2",
        levelName: "Explorer Tier",
        primaryPct: 12,
        companionPct: 6,
        maxCapMinor: 200,
        steppingStoneNote: "Rides 2 & 3: 8% off; Ride 4: 12% off",
      },
      {
        level: "L3",
        levelName: "Elite Loyalty",
        primaryPct: 16,
        companionPct: 7,
        maxCapMinor: 275,
      },
      {
        level: "L4",
        levelName: "Champion VIP",
        primaryPct: 22,
        companionPct: 8,
        maxCapMinor: 400,
      },
    ],
  },
  {
    id: "red-express",
    name: "Red Express Travels",
    badge: "BharatBenz AC Sleeper",
    routes: [
      { name: "Bangalore ➔ Hyderabad", from: "Bangalore", to: "Hyderabad", defaultPrice: 1100 },
      { name: "Chennai ➔ Trichy", from: "Chennai", to: "Trichy", defaultPrice: 650 },
      { name: "Salem ➔ Bangalore", from: "Salem", to: "Bangalore", defaultPrice: 550 },
    ],
    levelOffers: [
      {
        level: "L1",
        levelName: "Welcome Pass",
        primaryPct: 8,
        companionPct: 5,
        maxCapMinor: 120,
      },
      {
        level: "L2",
        levelName: "Explorer Tier",
        primaryPct: 11,
        companionPct: 5,
        maxCapMinor: 180,
      },
      {
        level: "L3",
        levelName: "Elite Loyalty",
        primaryPct: 14,
        companionPct: 6,
        maxCapMinor: 220,
      },
      {
        level: "L4",
        levelName: "Champion VIP",
        primaryPct: 18,
        companionPct: 7,
        maxCapMinor: 300,
      },
    ],
  },
  {
    id: "rathimeena",
    name: "Rathimeena Travels",
    badge: "Volvo 9600 Grand Luxury",
    routes: [
      { name: "Chennai ➔ Kumbakonam", from: "Chennai", to: "Kumbakonam", defaultPrice: 699 },
      { name: "Chennai ➔ Thanjavur", from: "Chennai", to: "Thanjavur", defaultPrice: 750 },
      { name: "Madurai ➔ Chennai", from: "Madurai", to: "Chennai", defaultPrice: 850 },
    ],
    levelOffers: [
      {
        level: "L1",
        levelName: "Welcome Pass",
        primaryPct: 10,
        companionPct: 5,
        maxCapMinor: 150,
      },
      {
        level: "L2",
        levelName: "Explorer Tier",
        primaryPct: 13,
        companionPct: 6,
        maxCapMinor: 200,
      },
      {
        level: "L3",
        levelName: "Elite Loyalty",
        primaryPct: 16,
        companionPct: 7,
        maxCapMinor: 260,
      },
      {
        level: "L4",
        levelName: "Champion VIP",
        primaryPct: 20,
        companionPct: 8,
        maxCapMinor: 350,
      },
    ],
  },
  {
    id: "lion",
    name: "Lion Travels",
    badge: "Mercedes-Benz Glider",
    routes: [
      { name: "Bangalore ➔ Chennai", from: "Bangalore", to: "Chennai", defaultPrice: 850 },
      { name: "Coimbatore ➔ Bangalore", from: "Coimbatore", to: "Bangalore", defaultPrice: 799 },
      { name: "Chennai ➔ Salem", from: "Chennai", to: "Salem", defaultPrice: 620 },
    ],
    levelOffers: [
      {
        level: "L1",
        levelName: "Welcome Pass",
        primaryPct: 9,
        companionPct: 5,
        maxCapMinor: 140,
      },
      {
        level: "L2",
        levelName: "Explorer Tier",
        primaryPct: 12,
        companionPct: 5,
        maxCapMinor: 190,
      },
      {
        level: "L3",
        levelName: "Elite Loyalty",
        primaryPct: 15,
        companionPct: 6,
        maxCapMinor: 240,
      },
      {
        level: "L4",
        levelName: "Champion VIP",
        primaryPct: 20,
        companionPct: 7,
        maxCapMinor: 320,
      },
    ],
  },
];

interface FareSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FareSimulatorModal({ isOpen, onClose }: FareSimulatorModalProps) {
  const [selectedOperatorId, setSelectedOperatorId] = useState<string>("skb");
  const [selectedRouteIdx, setSelectedRouteIdx] = useState<number>(0);
  const [customPrice, setCustomPrice] = useState<number>(999);
  const [primaryCount, setPrimaryCount] = useState<number>(1);
  const [companionCount, setCompanionCount] = useState<number>(2);
  const [activeCompareLevel, setActiveCompareLevel] = useState<"L1" | "L2" | "L3" | "L4">("L1");

  const operator =
    OPERATOR_OFFERS_DATABASE.find((op) => op.id === selectedOperatorId) ??
    OPERATOR_OFFERS_DATABASE[0]!;

  const currentRoute = operator.routes[selectedRouteIdx] ?? operator.routes[0]!;

  if (!isOpen) return null;

  // Handle operator change
  const handleOperatorChange = (opId: string) => {
    setSelectedOperatorId(opId);
    setSelectedRouteIdx(0);
    const op = OPERATOR_OFFERS_DATABASE.find((o) => o.id === opId);
    if (op && op.routes[0]) {
      setCustomPrice(op.routes[0].defaultPrice);
    }
  };

  // Handle route change
  const handleRouteChange = (idx: number) => {
    setSelectedRouteIdx(idx);
    if (operator.routes[idx]) {
      setCustomPrice(operator.routes[idx].defaultPrice);
    }
  };

  // Calculate fare breakdown for a specific level offer
  const calculateLevelFare = (levelKey: "L1" | "L2" | "L3" | "L4") => {
    const levelConfig =
      operator.levelOffers.find((l) => l.level === levelKey) ?? operator.levelOffers[0]!;

    // Primary User Calculation (applying operator cap if exceeded)
    const rawPrimaryDiscount = customPrice * (levelConfig.primaryPct / 100);
    const primaryDiscountPerSeat = Math.min(rawPrimaryDiscount, levelConfig.maxCapMinor);
    const primaryFinalPerSeat = customPrice - primaryDiscountPerSeat;
    const totalPrimaryFare = primaryFinalPerSeat * primaryCount;

    // Companion User Calculation (separate single-digit companion discount)
    const rawCompanionDiscount = customPrice * (levelConfig.companionPct / 100);
    const companionDiscountPerSeat = rawCompanionDiscount; // companions get fixed companion %
    const companionFinalPerSeat = customPrice - companionDiscountPerSeat;
    const totalCompanionsFare = companionFinalPerSeat * companionCount;

    // Total PNR
    const totalFinalFare = totalPrimaryFare + totalCompanionsFare;
    const baseTotalWithoutOffer = customPrice * (primaryCount + companionCount);
    const totalSaved = baseTotalWithoutOffer - totalFinalFare;

    return {
      levelConfig,
      primaryDiscountPerSeat,
      primaryFinalPerSeat,
      totalPrimaryFare,
      companionDiscountPerSeat,
      companionFinalPerSeat,
      totalCompanionsFare,
      totalFinalFare,
      baseTotalWithoutOffer,
      totalSaved,
    };
  };

  const activeLevelCalculation = calculateLevelFare(activeCompareLevel);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-gray-100 p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 h-9 w-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors"
          aria-label="Close Modal"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6 pr-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF8EE] border border-[#F6B21A]/40 text-[11px] font-extrabold uppercase tracking-wider text-[#E68A00] mb-2">
            <Sparkles className="h-3.5 w-3.5 text-[#F6B21A]" />
            Official Travels Fare Simulator
          </div>
          <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1D1A1C] tracking-tight">
            Calculate Exact Fare Based on Operator Offer Rules
          </h3>
          <p className="text-xs sm:text-sm text-[#5C5156] mt-1 font-medium">
            UrRoute does not set the discounts. Bus operators configure their own tier discounts & caps.
            Test any route, passenger count, and see the exact fare breakdown across all 4 levels.
          </p>
        </div>

        {/* ── STEP 1: OPERATOR & ROUTE INPUTS ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* 1. Travels Name */}
          <div className="bg-[#FFF8EE]/60 rounded-2xl p-4 border border-[#F6B21A]/20">
            <label className="block text-[11px] font-bold text-[#5C5156] uppercase mb-1.5 flex items-center gap-1.5">
              <Bus className="h-3.5 w-3.5 text-[#E68A00]" />
              Select Bus Travels
            </label>
            <select
              value={selectedOperatorId}
              onChange={(e) => handleOperatorChange(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-[#1D1A1C] focus:outline-none focus:ring-2 focus:ring-[#F6B21A]"
            >
              {OPERATOR_OFFERS_DATABASE.map((op) => (
                <option key={op.id} value={op.id}>
                  {op.name}
                </option>
              ))}
            </select>
            <span className="text-[10px] text-[#E68A00] font-semibold mt-1 block">
              {operator.badge}
            </span>
          </div>

          {/* 2. Route & Fare */}
          <div className="bg-[#FFF8EE]/60 rounded-2xl p-4 border border-[#F6B21A]/20">
            <label className="block text-[11px] font-bold text-[#5C5156] uppercase mb-1.5 flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#E68A00]" />
              Corridor Route
            </label>
            <select
              value={selectedRouteIdx}
              onChange={(e) => handleRouteChange(Number(e.target.value))}
              className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-[#1D1A1C] focus:outline-none focus:ring-2 focus:ring-[#F6B21A]"
            >
              {operator.routes.map((r, idx) => (
                <option key={idx} value={idx}>
                  {r.name} (₹{r.defaultPrice})
                </option>
              ))}
            </select>
            <div className="flex items-center justify-between mt-1 text-[10px] text-gray-500 font-medium">
              <span>Per-Seat Fare:</span>
              <input
                type="number"
                min="300"
                max="3000"
                value={customPrice}
                onChange={(e) => setCustomPrice(Math.max(100, Number(e.target.value)))}
                className="w-18 text-right font-black text-[#1D1A1C] border border-gray-300 rounded px-1.5 py-0.5 bg-white text-xs"
              />
            </div>
          </div>

          {/* 3. Passenger Count (Primary + Companions) */}
          <div className="bg-[#FFF8EE]/60 rounded-2xl p-4 border border-[#F6B21A]/20">
            <label className="block text-[11px] font-bold text-[#5C5156] uppercase mb-1.5 flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-[#E68A00]" />
              Traveling Passengers
            </label>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-gray-600 font-semibold">Primary Traveler:</span>
              <span className="font-extrabold text-[#1D1A1C] bg-white border border-gray-200 px-2.5 py-0.5 rounded-lg">
                1 Booker
              </span>
            </div>
            <div className="flex items-center justify-between text-xs mt-1.5">
              <span className="text-gray-600 font-semibold">Friends Traveling:</span>
              <div className="flex items-center gap-1.5">
                {[0, 1, 2, 3].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setCompanionCount(num)}
                    className={`h-6 w-6 rounded-md text-[11px] font-bold border transition-all ${
                      companionCount === num
                        ? "bg-[#1D1A1C] text-white border-[#1D1A1C]"
                        : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
                    }`}
                  >
                    +{num}
                  </button>
                ))}
              </div>
            </div>
            <span className="text-[10px] text-emerald-700 font-semibold mt-1 block">
              Companions get separate operator discount
            </span>
          </div>
        </div>

        {/* ── STEP 2: LEVEL COMPARISON PILLS ── */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#5C5156]">
              Compare Exact Fare by Traveler Level:
            </span>
            <span className="text-[10px] font-bold text-[#E68A00] flex items-center gap-1">
              <RotateCw className="h-3 w-3" />
              L4 Cycles Back to L3 (Never L1)
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {operator.levelOffers.map((offer) => {
              const calc = calculateLevelFare(offer.level);
              const isActive = activeCompareLevel === offer.level;
              return (
                <button
                  key={offer.level}
                  type="button"
                  onClick={() => setActiveCompareLevel(offer.level)}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    isActive
                      ? "bg-[#1D1A1C] text-white border-[#1D1A1C] shadow-lg scale-102"
                      : "bg-white hover:bg-amber-50/40 text-[#1D1A1C] border-gray-200"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                        isActive
                          ? "bg-[#F6B21A] text-[#1D1A1C]"
                          : "bg-amber-100 text-amber-900"
                      }`}
                    >
                      {offer.level}
                    </span>
                    <span
                      className={`text-xs font-bold ${
                        isActive ? "text-[#F6B21A]" : "text-[#E68A00]"
                      }`}
                    >
                      {offer.primaryPct}% Off
                    </span>
                  </div>
                  <div className="font-bold text-xs truncate">{offer.levelName}</div>
                  <div className="mt-1 text-base font-black">
                    ₹{calc.totalFinalFare.toFixed(2)}
                  </div>
                  <div
                    className={`text-[10px] font-medium ${
                      isActive ? "text-emerald-400" : "text-emerald-600"
                    }`}
                  >
                    Saves ₹{calc.totalSaved.toFixed(2)}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── STEP 3: TRANSPARENT SEAT-BY-SEAT FARE BREAKDOWN ── */}
        <div className="rounded-2xl border-2 border-amber-200 bg-gradient-to-br from-[#FFFDF9] via-white to-[#FFF8EE] p-5 sm:p-6 mb-6">
          <div className="flex items-center justify-between pb-3 border-b border-amber-200/50 mb-3">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#1D1A1C]">
                Detailed PNR Breakdown · {operator.name} ({activeLevelCalculation.levelConfig.level}: {activeLevelCalculation.levelConfig.levelName})
              </span>
              <div className="text-[11px] text-gray-500 font-medium">
                Route: {currentRoute.name} • {1 + companionCount} Total Seat{companionCount > 0 ? "s" : ""}
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
                Total Saved: ₹{activeLevelCalculation.totalSaved.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="space-y-3 divide-y divide-gray-100">
            {/* Primary Seat */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1D1A1C] text-[#F6B21A] text-[10px] font-black">
                  1
                </span>
                <div>
                  <div className="text-xs font-bold text-[#1D1A1C]">
                    Primary User Seat ({activeLevelCalculation.levelConfig.primaryPct}% Operator Off)
                  </div>
                  <div className="text-[10px] text-gray-500">
                    Base ₹{customPrice.toFixed(2)} − ₹{activeLevelCalculation.primaryDiscountPerSeat.toFixed(2)} discount (Capped at ₹{activeLevelCalculation.levelConfig.maxCapMinor})
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-mono line-through text-gray-400 block">
                  ₹{customPrice.toFixed(2)}
                </span>
                <span className="text-sm font-black text-[#1D1A1C]">
                  ₹{activeLevelCalculation.primaryFinalPerSeat.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Companion Seats */}
            {companionCount > 0 && (
              <div className="flex items-center justify-between pt-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-blue-800 text-[10px] font-black">
                    +{companionCount}
                  </span>
                  <div>
                    <div className="text-xs font-bold text-[#1D1A1C]">
                      {companionCount} Traveling Friend{companionCount > 1 ? "s" : ""} ({activeLevelCalculation.levelConfig.companionPct}% Companion Off each)
                    </div>
                    <div className="text-[10px] text-gray-500">
                      {companionCount} × (₹{customPrice.toFixed(2)} − {activeLevelCalculation.levelConfig.companionPct}% = ₹{activeLevelCalculation.companionFinalPerSeat.toFixed(2)} each)
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono line-through text-gray-400 block">
                    ₹{(customPrice * companionCount).toFixed(2)}
                  </span>
                  <span className="text-sm font-black text-[#1D1A1C]">
                    ₹{activeLevelCalculation.totalCompanionsFare.toFixed(2)}
                  </span>
                </div>
              </div>
            )}

            {/* Total Final Amount */}
            <div className="flex items-center justify-between pt-4">
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wide text-[#5C5156]">
                  Total Final Payable Fare:
                </div>
                <div className="text-[10px] text-gray-500">
                  Calculated transparently per seat according to {operator.name}'s published policy
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs font-mono line-through text-gray-400">
                  ₹{activeLevelCalculation.baseTotalWithoutOffer.toFixed(2)}
                </div>
                <div className="text-2xl sm:text-3xl font-black text-[#1D1A1C]">
                  ₹{activeLevelCalculation.totalFinalFare.toFixed(2)}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── STEP 4: ACTIONS & TIP ── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <div className="flex items-start gap-2 text-xs text-[#5C5156] leading-tight">
            <Info className="h-4 w-4 text-[#E68A00] shrink-0 mt-0.5" />
            <span>
              <strong>Pro-tip for Companions:</strong> If friends want double-digit primary discounts ({activeLevelCalculation.levelConfig.primaryPct}%), they can simply log into their own UrRoute account and book as the primary user!
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-gray-300 text-xs font-bold text-gray-700 hover:bg-gray-100 transition-colors"
            >
              Close Simulator
            </button>
            <Link
              href={`/search?from=${encodeURIComponent(currentRoute.from)}&to=${encodeURIComponent(currentRoute.to)}`}
              onClick={onClose}
              className="flex-1 sm:flex-none px-6 py-2.5 rounded-full bg-[#1D1A1C] hover:bg-[#2C272A] text-[#F6B21A] text-xs font-extrabold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
            >
              <span>Book with {operator.name}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
