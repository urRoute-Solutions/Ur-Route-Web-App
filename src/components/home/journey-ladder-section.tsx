"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  Bus,
  MapPin,
  Users,
  CheckCircle2,
  TrendingUp,
  RotateCw,
  Snowflake,
  Percent,
  Crown,
  Info,
  ArrowRight,
  ShieldCheck,
  Check,
  Zap,
  Star,
  ArrowLeft,
  Sliders,
  X,
} from "lucide-react";

export interface FleetOperatorConfig {
  id: string;
  name: string;
  coachType: string;
  image: string;
  rating: string;
  reviews: number;
  badge: string;
  amenities: string;
  popularRoutesDisplay: string;
  routes: {
    name: string;
    from: string;
    to: string;
    defaultPrice: number;
    tripId?: string;
  }[];
  levelOffers: {
    level: "L1" | "L2" | "L3" | "L4";
    levelName: string;
    primaryPct: number;
    companionPct: number;
    maxCap: number;
    ragebaitBadge: string;
    termsSummary: string;
  }[];
  operatorTerms: string[];
}

const FLEET_OPERATORS: FleetOperatorConfig[] = [
  {
    id: "sk-babu",
    name: "SK.Babu Travels",
    coachType: "High-Tech 2+1 AC Sleeper",
    image: "/fleet-sk-babu.webp",
    rating: "4.9",
    reviews: 320,
    badge: "Night Cruiser",
    amenities: "LED Ambient · Individual Screens · USB Charging",
    popularRoutesDisplay: "Chennai ↔ Coimbatore · Madurai",
    routes: [
      { name: "Chennai ➔ Coimbatore", from: "Chennai", to: "Coimbatore", defaultPrice: 999, tripId: "cmqdghoa8004fork95u4ygen8" },
      { name: "Bengaluru ➔ Coimbatore", from: "Bengaluru", to: "Coimbatore", defaultPrice: 850, tripId: "cms50lue201froremwxnfzysk" },
      { name: "Madurai ➔ Chennai", from: "Madurai", to: "Chennai", defaultPrice: 799, tripId: "cms50lai7010horemcj79uiaz" },
    ],
    levelOffers: [
      {
        level: "L1",
        levelName: "Welcome Pass",
        primaryPct: 10,
        companionPct: 5,
        maxCap: 150,
        ragebaitBadge: "🔥 Get Flat 10% Off!",
        termsSummary: "Instant 10% off for primary traveler on Ride 1. Completing this ride jumps you to Level 2.",
      },
      {
        level: "L2",
        levelName: "Explorer Tier",
        primaryPct: 12,
        companionPct: 5,
        maxCap: 200,
        ragebaitBadge: "⚡ Unlock 12% Double-Digit Off!",
        termsSummary: "Complete Rides 2 & 3 with 7% off. On Ride 4, unlock full 12% off.",
      },
      {
        level: "L3",
        levelName: "Elite Loyalty",
        primaryPct: 15,
        companionPct: 6,
        maxCap: 250,
        ragebaitBadge: "👑 Flat 15% Off + Single Berth Lock!",
        termsSummary: "Frequent rider discount. Guaranteed single sleeper berth locking before public booking.",
      },
      {
        level: "L4",
        levelName: "Champion VIP",
        primaryPct: 20,
        companionPct: 7,
        maxCap: 350,
        ragebaitBadge: "💎 Massive 20% Off • Cycles to L3!",
        termsSummary: "Maximum route rebate. On completion, automatically resets to Level 3 (never drops to Level 1!).",
      },
    ],
    operatorTerms: [
      "Operator Margin Protection: Primary discounts capped up to ₹150 (L1), ₹200 (L2), ₹250 (L3), ₹350 (L4).",
      "Companion Policy: Co-passengers get 5%–7% companion rebate under same PNR.",
      "L4 Cycle Guarantee: After Level 4, traveler automatically cycles back to Level 3 indefinitely.",
      "Frozen Status: Trips never expire or decay even with months of zero travel.",
    ],
  },
  {
    id: "jubile",
    name: "Jubile Travels",
    coachType: "Volvo Multi-Axle Luxury Sleeper",
    image: "/fleet-jubile.webp",
    rating: "4.9",
    reviews: 210,
    badge: "Brand New 2026",
    amenities: "AC · High-Speed Wi-Fi · Wide Berths",
    popularRoutesDisplay: "Chennai ↔ Madurai · Bengaluru",
    routes: [
      { name: "Chennai ➔ Madurai", from: "Chennai", to: "Madurai", defaultPrice: 899, tripId: "cms50l5rh00wzoremnoj6o251" },
      { name: "Bengaluru ➔ Chennai", from: "Bengaluru", to: "Chennai", defaultPrice: 799, tripId: "cmqdgjko9001rory5ewrj0qu3" },
      { name: "Coimbatore ➔ Chennai", from: "Coimbatore", to: "Chennai", defaultPrice: 950, tripId: "cmrgjm8s503q7e5rcb7wtnmc9" },
    ],
    levelOffers: [
      {
        level: "L1",
        levelName: "Welcome Pass",
        primaryPct: 10,
        companionPct: 5,
        maxCap: 150,
        ragebaitBadge: "🔥 Get Flat 10% Off!",
        termsSummary: "First booking discount on Jubile Volvo coaches. Auto-advances to Level 2 upon arrival.",
      },
      {
        level: "L2",
        levelName: "Explorer Tier",
        primaryPct: 12,
        companionPct: 6,
        maxCap: 200,
        ragebaitBadge: "⚡ Unlock 12% Off on Ride 4!",
        termsSummary: "Rides 2 & 3 give 8% savings. Ride 4 unlocks the 12% milestone discount.",
      },
      {
        level: "L3",
        levelName: "Elite Loyalty",
        primaryPct: 16,
        companionPct: 7,
        maxCap: 275,
        ragebaitBadge: "👑 Flat 16% Off + Free Water & Snack!",
        termsSummary: "High-tier loyalty with 16% off, free snack kit, and WhatsApp concierge.",
      },
      {
        level: "L4",
        levelName: "Champion VIP",
        primaryPct: 22,
        companionPct: 8,
        maxCap: 400,
        ragebaitBadge: "💎 Huge 22% Off • Never Drops to L1!",
        termsSummary: "Top tier with 22% off. Cycles back to Level 3 automatically.",
      },
    ],
    operatorTerms: [
      "Operator Margin Protection: Discounts capped at ₹150 (L1), ₹200 (L2), ₹275 (L3), ₹400 (L4).",
      "Companion Privilege: Up to 8% off for friends booking together in same PNR.",
      "Zero Cancellation Fee: Elite & VIP members can reschedule free up to 6 hours before departure.",
      "Permanent Milestone Lock: Progress remains permanently linked to your Jubile profile.",
    ],
  },
  {
    id: "red-express",
    name: "Red Express Travels",
    coachType: "LEERAZ Air-Suspension Executive",
    image: "/fleet-red-express.webp",
    rating: "4.8",
    reviews: 185,
    badge: "Ultra Comfort",
    amenities: "Air Suspension · Ergonomic Berths",
    popularRoutesDisplay: "Bengaluru ↔ Salem ↔ Hyderabad",
    routes: [
      { name: "Bengaluru ➔ Hyderabad", from: "Bengaluru", to: "Hyderabad", defaultPrice: 1100, tripId: "cmqdgjoth004jory5ybazdl18" },
      { name: "Chennai ➔ Trichy", from: "Chennai", to: "Trichy", defaultPrice: 650, tripId: "cms50lxla01iborem8y8s5n5v" },
      { name: "Hyderabad ➔ Bengaluru", from: "Hyderabad", to: "Bengaluru", defaultPrice: 950, tripId: "cmqdgjzxq00b7ory5bhrjiq9g" },
    ],
    levelOffers: [
      {
        level: "L1",
        levelName: "Welcome Pass",
        primaryPct: 8,
        companionPct: 5,
        maxCap: 120,
        ragebaitBadge: "🔥 Get 8% Welcome Off!",
        termsSummary: "Instant welcome rebate on intercity routes. Advances to Level 2 on trip completion.",
      },
      {
        level: "L2",
        levelName: "Explorer Tier",
        primaryPct: 11,
        companionPct: 5,
        maxCap: 180,
        ragebaitBadge: "⚡ Unlock 11% Off on 4th Trip!",
        termsSummary: "Stepping stone rides leading to 11% double-digit discount on Ride 4.",
      },
      {
        level: "L3",
        levelName: "Elite Loyalty",
        primaryPct: 14,
        companionPct: 6,
        maxCap: 220,
        ragebaitBadge: "👑 14% Off + Front Window Berths!",
        termsSummary: "Priority berth lock and 14% discount on overnight interstate coaches.",
      },
      {
        level: "L4",
        levelName: "Champion VIP",
        primaryPct: 18,
        companionPct: 7,
        maxCap: 300,
        ragebaitBadge: "💎 18% Off • Permanent Status!",
        termsSummary: "Never resets to Level 1. Re-enters Level 3 on completion.",
      },
    ],
    operatorTerms: [
      "Operator Margin Protection: Red Express caps discounts at ₹120–₹300 per seat.",
      "Companion Perk: Co-travelers save 5%–7% automatically.",
      "Night Route Priority: Priority boarding at city pickup hubs.",
      "Status Frozen Forever: Status pauses safely if riding other fleets.",
    ],
  },
  {
    id: "rathimeena",
    name: "Rathimeena Travels",
    coachType: "Royal 1+1 Seat & Sleeper",
    image: "/fleet-rathimeena.webp",
    rating: "4.9",
    reviews: 440,
    badge: "Passenger Choice",
    amenities: "1+1 Privacy · Zero Disturbance Berths",
    popularRoutesDisplay: "Pondicherry ↔ Chennai ↔ Madurai",
    routes: [
      { name: "Chennai ➔ Pondicherry", from: "Chennai", to: "Pondicherry", defaultPrice: 699, tripId: "cms50lf1i013noremvqug4wou" },
      { name: "Pondicherry ➔ Chennai", from: "Pondicherry", to: "Chennai", defaultPrice: 750, tripId: "cms50ljsc017toremirz316pa" },
      { name: "Madurai ➔ Chennai", from: "Madurai", to: "Chennai", defaultPrice: 850, tripId: "cms50lai7010horemcj79uiaz" },
    ],
    levelOffers: [
      {
        level: "L1",
        levelName: "Welcome Pass",
        primaryPct: 10,
        companionPct: 5,
        maxCap: 150,
        ragebaitBadge: "🔥 Instant 10% Off on 1st Ride!",
        termsSummary: "Welcome pass for Delta region corridor. Advances to Level 2 upon completion.",
      },
      {
        level: "L2",
        levelName: "Explorer Tier",
        primaryPct: 13,
        companionPct: 6,
        maxCap: 200,
        ragebaitBadge: "⚡ Jump to 13% Off on Ride 4!",
        termsSummary: "Stepping stones on Rides 2 & 3; full 13% off unlocked on Ride 4.",
      },
      {
        level: "L3",
        levelName: "Elite Loyalty",
        primaryPct: 16,
        companionPct: 7,
        maxCap: 260,
        ragebaitBadge: "👑 Flat 16% Off + Single Berth!",
        termsSummary: "Guaranteed lower single berth reservation for frequent travelers.",
      },
      {
        level: "L4",
        levelName: "Champion VIP",
        primaryPct: 20,
        companionPct: 8,
        maxCap: 350,
        ragebaitBadge: "💎 Massive 20% Off • Cycles to L3!",
        termsSummary: "Permanent VIP. Completing Level 4 cycles directly back to Level 3.",
      },
    ],
    operatorTerms: [
      "Operator Margin Protection: Discounts capped at ₹150–₹350 per ticket.",
      "Delta Corridor Guarantee: Punctual arrivals with priority boarding.",
      "Group Travel Savings: Companions receive 5%–8% off per seat.",
      "Monotonic Progress: Completed trips never decay or reset.",
    ],
  },
  {
    id: "lion",
    name: "Lion Travels",
    coachType: "BharatBenz Luxury Cruiser",
    image: "/fleet-lion.webp",
    rating: "4.8",
    reviews: 195,
    badge: "Mercedes Engine",
    amenities: "Silent Cabin · Wide Berths",
    popularRoutesDisplay: "Coimbatore ↔ Bengaluru ↔ Chennai",
    routes: [
      { name: "Coimbatore ➔ Bengaluru", from: "Coimbatore", to: "Bengaluru", defaultPrice: 799, tripId: "cmrrxq4om0008l10458uoz1g6" },
      { name: "Bengaluru ➔ Chennai", from: "Bengaluru", to: "Chennai", defaultPrice: 850, tripId: "cmqdgjko9001rory5ewrj0qu3" },
      { name: "Bengaluru ➔ Mumbai", from: "Bengaluru", to: "Mumbai", defaultPrice: 1100, tripId: "cmqdgju9l0081ory571kgyep4" },
    ],
    levelOffers: [
      {
        level: "L1",
        levelName: "Welcome Pass",
        primaryPct: 9,
        companionPct: 5,
        maxCap: 140,
        ragebaitBadge: "🔥 Get Flat 9% Off!",
        termsSummary: "Direct discount on Lion BharatBenz coaches.",
      },
      {
        level: "L2",
        levelName: "Explorer Tier",
        primaryPct: 12,
        companionPct: 5,
        maxCap: 190,
        ragebaitBadge: "⚡ 12% Double-Digit on Ride 4!",
        termsSummary: "Stepping stone rides leading to 12% off.",
      },
      {
        level: "L3",
        levelName: "Elite Loyalty",
        primaryPct: 15,
        companionPct: 6,
        maxCap: 240,
        ragebaitBadge: "👑 Flat 15% Off + Single Berth!",
        termsSummary: "Frequent traveler discount with berth locking.",
      },
      {
        level: "L4",
        levelName: "Champion VIP",
        primaryPct: 20,
        companionPct: 7,
        maxCap: 320,
        ragebaitBadge: "💎 20% Off • Permanent Status!",
        termsSummary: "Highest tier rebate, automatically re-enters Level 3.",
      },
    ],
    operatorTerms: [
      "Operator Margin Protection: Discounts capped at ₹140–₹320.",
      "Companion Savings: 5%–7% companion rebate per co-traveler.",
      "Punctuality Focus: Express transit with zero unnecessary halts.",
      "Status Never Expires: Monotonic trip progression.",
    ],
  },
  {
    id: "eesan",
    name: "Eesan Travels",
    coachType: "BharatBenz Cozy Cruiser",
    image: "/fleet-eesan.webp",
    rating: "4.8",
    reviews: 165,
    badge: "Eco Smooth",
    amenities: "Plush Recliners · Live Tracking",
    popularRoutesDisplay: "Pondicherry ↔ Chennai ↔ Coimbatore",
    routes: [
      { name: "Chennai ➔ Pondicherry", from: "Chennai", to: "Pondicherry", defaultPrice: 650, tripId: "cms50lf1i013noremvqug4wou" },
      { name: "Chennai ➔ Coimbatore", from: "Chennai", to: "Coimbatore", defaultPrice: 800, tripId: "cmqdghoa8004fork95u4ygen8" },
      { name: "Bengaluru ➔ Coimbatore", from: "Bengaluru", to: "Coimbatore", defaultPrice: 750, tripId: "cms50lue201froremwxnfzysk" },
    ],
    levelOffers: [
      {
        level: "L1",
        levelName: "Welcome Pass",
        primaryPct: 10,
        companionPct: 5,
        maxCap: 150,
        ragebaitBadge: "🔥 Get Flat 10% Off!",
        termsSummary: "Instant welcome rebate on western corridor.",
      },
      {
        level: "L2",
        levelName: "Explorer Tier",
        primaryPct: 12,
        companionPct: 5,
        maxCap: 180,
        ragebaitBadge: "⚡ 12% Off on 4th Trip!",
        termsSummary: "Double-digit reward unlocked on Ride 4.",
      },
      {
        level: "L3",
        levelName: "Elite Loyalty",
        primaryPct: 15,
        companionPct: 6,
        maxCap: 230,
        ragebaitBadge: "👑 15% Off + Priority Berth!",
        termsSummary: "Frequent rider discount and priority care.",
      },
      {
        level: "L4",
        levelName: "Champion VIP",
        primaryPct: 19,
        companionPct: 7,
        maxCap: 290,
        ragebaitBadge: "💎 19% Off • Never Drops to L1!",
        termsSummary: "Permanent status, cycles to Level 3 upon completion.",
      },
    ],
    operatorTerms: [
      "Operator Margin Protection: Discounts capped at ₹150–₹290.",
      "Companion Advantage: 5%–7% companion rebate under same PNR.",
      "Clean Fleet Guarantee: Sanitized berths and fresh linen.",
      "Status Frozen Indefinitely: Pauses safely if riding other buses.",
    ],
  },
];

export interface SimulatorSeat {
  label: string;
  deck: "LOWER" | "UPPER";
  isSingle: boolean;
  row: number;
  col: number; // 0, 1 = Left Double Berths; 2 = Right Single Window Berth
  priceDelta: number; // +100 for Lower Single, 0 for Lower Double, -50 for Upper Single, -100 for Upper Double
  isBooked?: boolean;
}

const SIMULATOR_SEATS: SimulatorSeat[] = [
  // Lower Deck (18 berths)
  { label: "L1", deck: "LOWER", isSingle: false, row: 1, col: 0, priceDelta: 0 },
  { label: "L2", deck: "LOWER", isSingle: false, row: 1, col: 1, priceDelta: 0 },
  { label: "L3", deck: "LOWER", isSingle: true, row: 1, col: 2, priceDelta: 100 },

  { label: "L4", deck: "LOWER", isSingle: false, row: 2, col: 0, priceDelta: 0, isBooked: true },
  { label: "L5", deck: "LOWER", isSingle: false, row: 2, col: 1, priceDelta: 0, isBooked: true },
  { label: "L6", deck: "LOWER", isSingle: true, row: 2, col: 2, priceDelta: 100 },

  { label: "L7", deck: "LOWER", isSingle: false, row: 3, col: 0, priceDelta: 0 },
  { label: "L8", deck: "LOWER", isSingle: false, row: 3, col: 1, priceDelta: 0 },
  { label: "L9", deck: "LOWER", isSingle: true, row: 3, col: 2, priceDelta: 100 },

  { label: "L10", deck: "LOWER", isSingle: false, row: 4, col: 0, priceDelta: 0 },
  { label: "L11", deck: "LOWER", isSingle: false, row: 4, col: 1, priceDelta: 0 },
  { label: "L12", deck: "LOWER", isSingle: true, row: 4, col: 2, priceDelta: 100 },

  { label: "L13", deck: "LOWER", isSingle: false, row: 5, col: 0, priceDelta: 0 },
  { label: "L14", deck: "LOWER", isSingle: false, row: 5, col: 1, priceDelta: 0 },
  { label: "L15", deck: "LOWER", isSingle: true, row: 5, col: 2, priceDelta: 100 },

  { label: "L16", deck: "LOWER", isSingle: false, row: 6, col: 0, priceDelta: 0 },
  { label: "L17", deck: "LOWER", isSingle: false, row: 6, col: 1, priceDelta: 0 },
  { label: "L18", deck: "LOWER", isSingle: true, row: 6, col: 2, priceDelta: 100 },

  // Upper Deck (18 berths)
  { label: "U1", deck: "UPPER", isSingle: false, row: 1, col: 0, priceDelta: -100 },
  { label: "U2", deck: "UPPER", isSingle: false, row: 1, col: 1, priceDelta: -100 },
  { label: "U3", deck: "UPPER", isSingle: true, row: 1, col: 2, priceDelta: -50 },

  { label: "U4", deck: "UPPER", isSingle: false, row: 2, col: 0, priceDelta: -100 },
  { label: "U5", deck: "UPPER", isSingle: false, row: 2, col: 1, priceDelta: -100 },
  { label: "U6", deck: "UPPER", isSingle: true, row: 2, col: 2, priceDelta: -50 },

  { label: "U7", deck: "UPPER", isSingle: false, row: 3, col: 0, priceDelta: -100, isBooked: true },
  { label: "U8", deck: "UPPER", isSingle: false, row: 3, col: 1, priceDelta: -100 },
  { label: "U9", deck: "UPPER", isSingle: true, row: 3, col: 2, priceDelta: -50 },

  { label: "U10", deck: "UPPER", isSingle: false, row: 4, col: 0, priceDelta: -100 },
  { label: "U11", deck: "UPPER", isSingle: false, row: 4, col: 1, priceDelta: -100 },
  { label: "U12", deck: "UPPER", isSingle: true, row: 4, col: 2, priceDelta: -50 },

  { label: "U13", deck: "UPPER", isSingle: false, row: 5, col: 0, priceDelta: -100 },
  { label: "U14", deck: "UPPER", isSingle: false, row: 5, col: 1, priceDelta: -100 },
  { label: "U15", deck: "UPPER", isSingle: true, row: 5, col: 2, priceDelta: -50 },

  { label: "U16", deck: "UPPER", isSingle: false, row: 6, col: 0, priceDelta: -100 },
  { label: "U17", deck: "UPPER", isSingle: false, row: 6, col: 1, priceDelta: -100 },
  { label: "U18", deck: "UPPER", isSingle: true, row: 6, col: 2, priceDelta: -50 },
];

export function JourneyLadderSection() {
  const router = useRouter();

  // Modal Flow: null | 'select-partner' | 'simulator'
  const [modalStep, setModalStep] = useState<null | "select-partner" | "simulator">(null);
  const [selectedOperatorId, setSelectedOperatorId] = useState<string>("sk-babu");
  const [selectedRouteIdx, setSelectedRouteIdx] = useState<number>(0);
  const [ticketPrice, setTicketPrice] = useState<number>(999);
  const [selectedSeats, setSelectedSeats] = useState<string[]>(["L3", "U2"]); // Default: L3 (Primary) + U2 (Companion)
  const [activeDeckTab, setActiveDeckTab] = useState<"BOTH" | "LOWER" | "UPPER">("BOTH");
  const [activeLevel, setActiveLevel] = useState<"L1" | "L2" | "L3" | "L4">("L1");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock body scroll when modal is active
  useEffect(() => {
    if (modalStep !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [modalStep]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalStep(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const operator =
    FLEET_OPERATORS.find((op) => op.id === selectedOperatorId) ?? FLEET_OPERATORS[0]!;

  const currentRoute = operator.routes[selectedRouteIdx] ?? operator.routes[0]!;

  // Handle clicking a partner card in Step 1
  const handlePartnerSelect = (partner: FleetOperatorConfig) => {
    setSelectedOperatorId(partner.id);
    setSelectedRouteIdx(0);
    if (partner.routes[0]) {
      setTicketPrice(partner.routes[0].defaultPrice);
    }
    setSelectedSeats(["L3", "U2"]);
    setModalStep("simulator");
  };

  const handleRouteChange = (idx: number) => {
    setSelectedRouteIdx(idx);
    if (operator.routes[idx]) {
      setTicketPrice(operator.routes[idx].defaultPrice);
    }
  };

  const handleToggleSeat = (label: string, isBooked?: boolean) => {
    if (isBooked) return;
    setSelectedSeats((prev) => {
      if (prev.includes(label)) {
        return prev.filter((s) => s !== label);
      }
      if (prev.length >= 5) {
        return prev; // Maximum 5 seats per simulated group
      }
      return [...prev, label];
    });
  };

  // Helper to get base price of seat
  const getSeatBasePrice = (seat: SimulatorSeat) => Math.max(100, ticketPrice + seat.priceDelta);

  // Calculations for active level offer in simulator
  const levelConfig =
    operator.levelOffers.find((l) => l.level === activeLevel) ?? operator.levelOffers[0]!;

  // 1. Primary Seat (First selected seat)
  const primarySeatLabel = selectedSeats[0];
  const primarySeat = SIMULATOR_SEATS.find((s) => s.label === primarySeatLabel);
  const primarySeatPrice = primarySeat ? getSeatBasePrice(primarySeat) : ticketPrice;
  const rawPrimaryDiscount = selectedSeats.length > 0 ? primarySeatPrice * (levelConfig.primaryPct / 100) : 0;
  const primaryDiscount = Math.min(rawPrimaryDiscount, levelConfig.maxCap);
  const primaryFinalFare = selectedSeats.length > 0 ? primarySeatPrice - primaryDiscount : 0;

  // 2. Companion Seats (Subsequent selected seats)
  const companionDetails = selectedSeats.slice(1).map((lbl, idx) => {
    const seat = SIMULATOR_SEATS.find((s) => s.label === lbl);
    const basePrice = seat ? getSeatBasePrice(seat) : ticketPrice;
    const discount = basePrice * (levelConfig.companionPct / 100);
    const finalPrice = basePrice - discount;
    return {
      index: idx + 1,
      label: lbl,
      seat,
      basePrice,
      discount,
      finalPrice,
    };
  });

  const totalCompanionsBase = companionDetails.reduce((sum, c) => sum + c.basePrice, 0);
  const totalCompanionsDiscount = companionDetails.reduce((sum, c) => sum + c.discount, 0);
  const totalCompanionsFinal = companionDetails.reduce((sum, c) => sum + c.finalPrice, 0);

  const totalBaseWithoutOffer = (selectedSeats.length > 0 ? primarySeatPrice : 0) + totalCompanionsBase;
  const totalPayableFare = primaryFinalFare + totalCompanionsFinal;
  const totalSavings = totalBaseWithoutOffer - totalPayableFare;

  // Once Book Tickets button is clicked: navigate directly to level deal / booking page flow with pre-selected seats
  const handleBookTickets = () => {
    setModalStep(null);
    const seatsQuery = selectedSeats.length > 0 ? `?seats=${selectedSeats.join(",")}` : "";
    if (currentRoute.tripId) {
      router.push(`/book/${currentRoute.tripId}${seatsQuery}`);
    } else {
      router.push(
        `/search?from=${encodeURIComponent(currentRoute.from)}&to=${encodeURIComponent(currentRoute.to)}&operator=${encodeURIComponent(operator.name)}`
      );
    }
  };

  function renderSeatButton(seat: SimulatorSeat) {
    const isSelected = selectedSeats.includes(seat.label);
    const selectedIndex = selectedSeats.indexOf(seat.label);
    const isPrimary = selectedIndex === 0;
    const isCompanion = selectedIndex > 0;
    const seatPrice = Math.max(100, ticketPrice + seat.priceDelta);

    return (
      <button
        key={seat.label}
        type="button"
        disabled={seat.isBooked}
        onClick={() => handleToggleSeat(seat.label, seat.isBooked)}
        title={`${seat.label} · ${seat.deck === "LOWER" ? "Lower" : "Upper"} ${seat.isSingle ? "Single Window" : "Double"} Berth · ₹${seatPrice}${seat.isBooked ? " (Sold)" : ""}`}
        className={`group relative flex flex-col items-center justify-between transition-all cursor-pointer rounded-t-xl rounded-b-md border-2 overflow-hidden ${
          seat.isSingle ? "w-13 sm:w-14 h-16 sm:h-17" : "w-12 sm:w-13 h-16 sm:h-17"
        } ${
          seat.isBooked
            ? "cursor-not-allowed border-gray-200 bg-gray-100 opacity-60"
            : isPrimary
            ? "border-[#F6B21A] bg-[#08254B] text-white shadow-md ring-2 ring-[#F6B21A]/50 -translate-y-0.5"
            : isCompanion
            ? "border-[#E68A00] bg-[#FFF8EE] text-[#08254B] shadow-sm ring-1 ring-[#E68A00]/40 -translate-y-0.5"
            : "border-[#EAD8B6] bg-white hover:border-[#F6B21A] hover:bg-[#FFFDF9] hover:-translate-y-0.5"
        }`}
      >
        {/* Pillow Cap */}
        <div
          className={`w-full h-2.5 shrink-0 border-b ${
            seat.isBooked
              ? "bg-gray-200 border-gray-300"
              : isPrimary
              ? "bg-[#F6B21A] border-[#E68A00]"
              : isCompanion
              ? "bg-amber-200 border-amber-300"
              : "bg-[#FFF8EE] border-[#EAD8B6]"
          }`}
        />

        {/* Booked Texture */}
        {seat.isBooked && (
          <div
            className="absolute inset-0 opacity-40 pointer-events-none"
            style={{
              backgroundImage: "repeating-linear-gradient(135deg, #9ca3af 0 2px, transparent 2px 6px)",
            }}
          />
        )}

        {/* Role / Type Badge */}
        <div className="relative z-10 flex flex-col items-center">
          {isPrimary ? (
            <span className="inline-flex items-center gap-0.5 text-[7.5px] font-black text-[#F6B21A] uppercase tracking-wider bg-white/10 px-1 rounded">
              👑 You
            </span>
          ) : isCompanion ? (
            <span className="inline-flex items-center gap-0.5 text-[7.5px] font-black text-[#E68A00] uppercase tracking-wider bg-[#E68A00]/10 px-1 rounded">
              👥 Guest #{selectedIndex}
            </span>
          ) : (
            <span className="text-[7.5px] font-bold text-gray-400 uppercase tracking-tight">
              {seat.isSingle ? "Window" : "Double"}
            </span>
          )}
          <span
            className={`text-[11px] font-black leading-none mt-0.5 ${
              seat.isBooked
                ? "text-gray-400"
                : isPrimary
                ? "text-white"
                : "text-[#08254B]"
            }`}
          >
            {seat.label}
          </span>
        </div>

        {/* Price / Sold label */}
        <div className="relative z-10 pb-1">
          {seat.isBooked ? (
            <span className="text-[8px] font-black text-gray-400 uppercase">SOLD</span>
          ) : (
            <span
              className={`text-[9px] font-black ${
                isPrimary
                  ? "text-[#F6B21A]"
                  : isCompanion
                  ? "text-[#E68A00]"
                  : "text-gray-500"
              }`}
            >
              ₹{seatPrice}
            </span>
          )}
        </div>
      </button>
    );
  }

  function renderDeck(deckName: "LOWER" | "UPPER", label: string) {
    const seats = SIMULATOR_SEATS.filter((s) => s.deck === deckName);
    const rows = [1, 2, 3, 4, 5, 6];

    return (
      <div className="rounded-2xl bg-white border border-[#EAD8B6] overflow-hidden shadow-xs">
        {/* Deck Header */}
        <div className="flex items-center justify-between px-3.5 py-2 bg-[#08254B] text-white">
          <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#F6B21A]">
            <Bus className="h-3.5 w-3.5" />
            <span>{label}</span>
          </div>
          <span className="text-[10px] font-bold text-white/70 uppercase tracking-wide">
            Driver End ➔
          </span>
        </div>

        {/* Rows Container */}
        <div className="p-3 bg-[#FFFDF8] space-y-2">
          {rows.map((rowNum) => {
            const rowSeats = seats.filter((s) => s.row === rowNum);
            const leftSeats = rowSeats.filter((s) => s.col < 2);
            const rightSeat = rowSeats.find((s) => s.col === 2);

            return (
              <div key={rowNum}>
                <div className="flex items-center justify-between gap-2">
                  {/* Left 2 Double Berths */}
                  <div className="flex items-center gap-1.5">
                    {leftSeats.map((seat) => renderSeatButton(seat))}
                  </div>

                  {/* Aisle Walkway */}
                  <div className="flex-1 flex items-center justify-center">
                    <div className="w-full border-t border-dashed border-[#EAD8B6]/60 mx-1" />
                    <span className="text-[8px] font-black text-gray-300 uppercase tracking-widest px-1">
                      Aisle
                    </span>
                    <div className="w-full border-t border-dashed border-[#EAD8B6]/60 mx-1" />
                  </div>

                  {/* Right 1 Single Window Berth */}
                  <div className="flex items-center">
                    {rightSeat && renderSeatButton(rightSeat)}
                  </div>
                </div>

                {/* Emergency Exit midway */}
                {rowNum === 3 && (
                  <div className="flex items-center gap-1.5 my-1.5 px-1">
                    <div className="flex-1 border-t border-dashed border-red-200" />
                    <span className="text-[8px] font-bold uppercase tracking-widest text-red-400">
                      Emergency Exit
                    </span>
                    <div className="flex-1 border-t border-dashed border-red-200" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const tierMicroTags: Record<"L1" | "L2" | "L3" | "L4", { label: string; cls: string }> = {
    L1: { label: "Active Tier", cls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
    L2: { label: "Next Milestone", cls: "bg-stone-100 text-stone-600 border-stone-200" },
    L3: { label: "Cycle Destination", cls: "bg-amber-50 text-amber-800 border-amber-200" },
    L4: { label: "Max Rebate & Loop", cls: "bg-purple-50 text-purple-700 border-purple-200" },
  };

  return (
    <section id="loyalty" className="relative z-10 w-full py-16 sm:py-20 px-4 sm:px-8 max-w-6xl mx-auto">
      {/* ── AMBIENT BACKGROUND GLOW ── */}
      <div
        className="absolute left-1/2 top-10 -translate-x-1/2 w-[700px] h-[380px] rounded-full pointer-events-none opacity-35 blur-3xl -z-10"
        style={{
          background: "radial-gradient(ellipse at center, rgba(246, 178, 26, 0.35) 0%, rgba(243, 148, 25, 0.15) 50%, transparent 80%)",
        }}
      />

      {/* ── SECTION HEADER ── */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#F6B21A]/50 bg-white/95 backdrop-blur-md px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#E68A00] mb-3 shadow-2xs">
          <Sparkles className="h-3.5 w-3.5 text-[#F6B21A] animate-pulse" />
          UrRoute Gamified Travel Ladder · Live Operator Offers
        </div>

        <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl text-[#1D1A1C] font-normal tracking-tight leading-[1.08]">
          Book Your Tickets by Simulating Your{" "}
          <span className="bg-gradient-to-r from-[#1D1A1C] via-[#E68A00] to-[#F6B21A] bg-clip-text text-transparent font-bold">
            Best Offers
          </span>
        </h2>

        <p className="text-xs sm:text-sm text-[#5C5156] mt-3 font-medium leading-relaxed max-w-2xl mx-auto">
          Travel to your destination with guaranteed operator discounts. Bus operators fix their own tier offers and margin caps.
          Simulate your fare below, see exact seat-by-seat savings, and unlock lifetime progress that never decays.
        </p>
      </div>

      {/* ── 1. UPPER CARD: RIDES PROGRESSION & PERMANENT CYCLE ── */}
      <div className="bg-white/95 backdrop-blur-md rounded-3xl p-5 sm:p-9 lg:p-10 border border-[#1D1A1C]/8 shadow-[0_14px_45px_-14px_rgba(29,26,28,0.14)] relative overflow-hidden">
        {/* Card Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-6 border-b border-stone-100">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF8EE] border border-[#F6B21A]/35 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#B86800] mb-2.5">
              <Sparkles className="h-3 w-3 text-[#F39419]" />
              Permanent Loyalty Architecture
            </span>
            <h3 className="font-editorial text-2xl sm:text-3xl text-[#1D1A1C] font-normal tracking-tight">
              Rides Progression &amp; Permanent Cycle
            </h3>
            <p className="text-xs sm:text-sm text-[#5C5156] mt-1 font-medium">
              Accumulate lifetime rides with guaranteed status protection and zero seasonal expiration.
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FFF8EE] border border-[#F39419]/30 text-[11px] font-extrabold text-[#B86800] self-start shrink-0 shadow-2xs">
            <RotateCw className="h-3.5 w-3.5 text-[#F39419]" />
            <span>L4 Completes · Cycles to L3 (Never drops to L1!)</span>
          </div>
        </div>

        {/* Horizontal Stepper Track */}
        <div className="relative pt-7 pb-4 px-0 sm:px-4">
          {/* Connecting track line (Desktop/Tablet) */}
          <div className="hidden sm:block absolute left-16 right-16 top-[92px] h-[2px] bg-stone-200 rounded-full -z-0">
            <div className="h-full w-1/3 bg-gradient-to-r from-[#1D1A1C] via-[#F39419] to-[#F6B21A] rounded-full" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 relative z-10">
            {operator.levelOffers.map((offer) => {
              const isSelected = activeLevel === offer.level;
              const micro = tierMicroTags[offer.level];
              return (
                <button
                  key={offer.level}
                  type="button"
                  onClick={() => {
                    setActiveLevel(offer.level);
                    setModalStep("select-partner");
                  }}
                  className="flex flex-col items-center group cursor-pointer text-center min-w-0 w-full p-2.5 sm:p-0 rounded-2xl sm:rounded-none bg-[#FFFDF9] sm:bg-transparent border border-stone-100 sm:border-0"
                >
                  {/* Top Offer Pill */}
                  <div
                    className={`mb-3 px-2.5 sm:px-3 py-1 rounded-xl sm:rounded-full text-[10px] sm:text-[11px] font-extrabold tracking-tight text-center leading-tight max-w-full lg:whitespace-nowrap min-h-[32px] sm:min-h-[28px] flex items-center justify-center shadow-2xs transition-all duration-300 ${
                      isSelected
                        ? "bg-[#1D1A1C] text-[#F6B21A] ring-2 ring-[#F6B21A]/40"
                        : "bg-[#FFF8EE] text-[#6B4E23] border border-[#F39419]/25 group-hover:border-[#F39419]"
                    }`}
                  >
                    {offer.ragebaitBadge}
                  </div>

                  {/* Node Circle */}
                  <div
                    className={`flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                      isSelected
                        ? "border-[#F6B21A] bg-[#1D1A1C] text-[#F6B21A] scale-110 shadow-lg ring-4 ring-[#F6B21A]/20"
                        : offer.level === "L4"
                        ? "border-[#F6B21A] bg-white text-[#E68A00] group-hover:scale-105 shadow-sm"
                        : "border-stone-200 bg-white text-[#1D1A1C] group-hover:border-[#F39419] group-hover:scale-105 shadow-xs"
                    }`}
                  >
                    {offer.level === "L4" ? (
                      <Crown className="h-5 w-5 text-[#F39419]" />
                    ) : (
                      <span className="font-extrabold text-xs sm:text-sm">{offer.level}</span>
                    )}
                  </div>

                  {/* Milestone Name */}
                  <span
                    className={`text-xs sm:text-sm font-extrabold mt-2.5 transition-colors ${
                      isSelected ? "text-[#1D1A1C]" : "text-[#1D1A1C]/85 group-hover:text-[#1D1A1C]"
                    }`}
                  >
                    {offer.levelName}
                  </span>
                  <span className="text-[10px] text-[#8A7F83] font-bold uppercase tracking-wider mt-0.5">
                    {offer.level === "L1"
                      ? "Ride 1 (Welcome)"
                      : offer.level === "L2"
                      ? "Rides 2–4 (Explorer)"
                      : offer.level === "L3"
                      ? "Rides 5–8 (Elite)"
                      : "Rides 9+ (VIP)"}
                  </span>

                  {/* Micro Status Tag */}
                  <span
                    className={`mt-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-[9px] font-extrabold border ${micro.cls}`}
                  >
                    {micro.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Wide Dark CTA Bar */}
        <div className="mt-6 pt-6 border-t border-stone-100 flex flex-col items-center">
          <button
            type="button"
            onClick={() => setModalStep("select-partner")}
            className="w-full max-w-2xl rounded-2xl bg-[#1D1A1C] hover:bg-[#282326] p-3 sm:p-3.5 sm:pl-5 shadow-[0_14px_32px_-10px_rgba(29,26,28,0.45)] border border-[#F39419]/25 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 transition-all duration-300 hover:border-[#F39419]/60 group text-left"
          >
            <div className="flex items-center gap-3.5 px-1 sm:px-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F39419]/15 border border-[#F39419]/35 text-[#F6B21A]">
                <Sliders className="h-4.5 w-4.5" />
              </div>
              <div>
                <div className="text-sm sm:text-base font-extrabold text-white leading-tight">
                  Book Tickets by Simulating
                </div>
                <div className="text-[11px] text-white/65 font-medium mt-0.5">
                  Simulate live tiered fares with partner operators
                </div>
              </div>
            </div>

            <span className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F39419] group-hover:bg-[#F6B21A] text-[#1D1A1C] text-xs font-black uppercase tracking-wider transition-colors shrink-0 shadow-sm">
              <span>Select Travel Partner</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </button>

          <p className="text-[11px] sm:text-xs text-[#5C5156] mt-3 font-medium text-center">
            Click to choose your travel company, simulate live fare discounts, and unlock direct seat booking!
          </p>
        </div>
      </div>

      {/* ── 2. SEPARATE ARCHITECTURE SECTION: WHY OUR GAMIFIED OFFERS STAND APART ── */}
      <div className="mt-14 sm:mt-16">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#B86800]">
            The UrRoute Loyalty Architecture
          </span>
          <h3 className="font-editorial text-2xl sm:text-4xl text-[#1D1A1C] font-normal tracking-tight mt-1.5">
            Why Our Gamified Offers Stand Apart
          </h3>
          <p className="text-xs sm:text-sm text-[#5C5156] mt-2 font-medium leading-relaxed">
            Unlike ephemeral loyalty schemes, our gamified framework is mathematically balanced between passengers and bus operators for sustained viability.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {/* Pillar 1: Operator-Fixed Offers */}
          <div className="rounded-2xl bg-white/95 p-5 sm:p-6 border border-[#1D1A1C]/8 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF4E0] text-[#E68A00] border border-[#F6B21A]/30 mb-4">
                <Bus className="h-4.5 w-4.5" />
              </div>
              <h4 className="font-extrabold text-sm text-[#1D1A1C] mb-1.5">
                Operator-Fixed Offers
              </h4>
              <p className="text-xs text-[#5C5156] leading-relaxed">
                Operators decide their own % rebates and margin caps to safeguard route profitability.
              </p>
            </div>
            <div className="mt-5 pt-3.5 border-t border-stone-100 flex flex-wrap items-center gap-1.5">
              <span className="rounded-md bg-stone-100 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-stone-600">
                Guaranteed Margins
              </span>
              <span className="rounded-md bg-amber-50 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-amber-800">
                Direct Sync
              </span>
            </div>
          </div>

          {/* Pillar 2: Separate Seat Calculation */}
          <div className="rounded-2xl bg-white/95 p-5 sm:p-6 border border-[#1D1A1C]/8 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600 border border-sky-200/80 mb-4">
                <Percent className="h-4.5 w-4.5" />
              </div>
              <h4 className="font-extrabold text-sm text-[#1D1A1C] mb-1.5">
                Separate Seat Calculation
              </h4>
              <p className="text-xs text-[#5C5156] leading-relaxed">
                Primary traveler receives unlocked tier discount; companions receive designated group offers.
              </p>
            </div>
            <div className="mt-5 pt-3.5 border-t border-stone-100 flex flex-wrap items-center gap-1.5">
              <span className="rounded-md bg-stone-100 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-stone-600">
                Per-Seat Pricing
              </span>
              <span className="rounded-md bg-sky-50 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-sky-700">
                Fair Billing
              </span>
            </div>
          </div>

          {/* Pillar 3: L4 -> L3 Infinite Cycle */}
          <div className="rounded-2xl bg-white/95 p-5 sm:p-6 border border-[#1D1A1C]/8 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600 border border-orange-200/80 mb-4">
                <RotateCw className="h-4.5 w-4.5" />
              </div>
              <h4 className="font-extrabold text-sm text-[#1D1A1C] mb-1.5">
                L4 ➔ L3 Infinite Cycle
              </h4>
              <p className="text-xs text-[#5C5156] leading-relaxed">
                Completing Level 4 automatically resets you to Level 3 — you never drop back to Level 1.
              </p>
            </div>
            <div className="mt-5 pt-3.5 border-t border-stone-100 flex flex-wrap items-center gap-1.5">
              <span className="rounded-md bg-stone-100 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-stone-600">
                Infinite Loop
              </span>
              <span className="rounded-md bg-orange-50 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-orange-700">
                Retain Perks
              </span>
            </div>
          </div>

          {/* Pillar 4: Frozen Status Guarantee */}
          <div className="rounded-2xl bg-white/95 p-5 sm:p-6 border border-[#1D1A1C]/8 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200/80 mb-4">
                <Snowflake className="h-4.5 w-4.5" />
              </div>
              <h4 className="font-extrabold text-sm text-[#1D1A1C] mb-1.5">
                Frozen Status Guarantee
              </h4>
              <p className="text-xs text-[#5C5156] leading-relaxed">
                If you take a break or ride another operator, your completed rides pause and stay locked forever.
              </p>
            </div>
            <div className="mt-5 pt-3.5 border-t border-stone-100 flex flex-wrap items-center gap-1.5">
              <span className="rounded-md bg-stone-100 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-stone-600">
                Zero Expiration
              </span>
              <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-emerald-700">
                Forever Locked
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── DEDICATED MODAL EXPERIENCE: ONCE "BOOK TICKETS BY SIMULATING" IS CLICKED ── */}
      {mounted && modalStep !== null && typeof document !== "undefined" && createPortal(
        <div
          className="fixed inset-0 z-[99999] flex items-start justify-center p-3 sm:p-6 md:p-8 pt-8 sm:pt-14 pb-16 bg-black/80 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto"
          onClick={() => setModalStep(null)}
        >
          <div
            className="relative w-full max-w-5xl my-auto bg-white rounded-3xl shadow-2xl border border-gray-100 p-6 sm:p-8 md:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* ── STEP 1 VIEW: PLEASE SELECT YOUR TRAVEL PARTNER (NEW FLEETS CARDS) ── */}
            {modalStep === "select-partner" && (
              <div>
                {/* Modal Top Header Bar */}
                <div className="flex items-start justify-between gap-4 pb-6 border-b border-gray-100 mb-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF8EE] border border-[#F6B21A]/30 text-[10px] font-extrabold uppercase tracking-widest text-[#E68A00] mb-2">
                      <Sparkles className="h-3.5 w-3.5 text-[#F6B21A]" />
                      Step 1 of 2 · Partner Selection
                    </span>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1D1A1C] tracking-tight">
                      Please Select Your Travel Partner
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5C5156] mt-1 font-medium">
                      Select your preferred travel company to simulate live route fares, companion bonuses & operator loyalty discounts.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setModalStep(null)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold transition-colors cursor-pointer shrink-0"
                    aria-label="Close"
                  >
                    <X className="h-4 w-4" />
                    <span>Close</span>
                  </button>
                </div>

                {/* Fleet Operator Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-2">
                  {FLEET_OPERATORS.map((fleet) => (
                    <div
                      key={fleet.id}
                      onClick={() => handlePartnerSelect(fleet)}
                      className={`group cursor-pointer rounded-2xl bg-white border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between ${
                        selectedOperatorId === fleet.id
                          ? "border-[#F6B21A] ring-2 ring-[#F6B21A]/30 shadow-lg"
                          : "border-gray-200 shadow-sm"
                      }`}
                    >
                      <div>
                        {/* Bus Image */}
                        <div className="h-44 relative overflow-hidden bg-gray-100">
                          <Image
                            src={fleet.image}
                            alt={fleet.name}
                            fill
                            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                            sizes="(max-width: 768px) 100vw, 33vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

                          {/* Top Badges */}
                          <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                            <span className="bg-[#1D1A1C]/85 text-[#F6B21A] text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-[#F6B21A]/30 backdrop-blur-md">
                              {fleet.badge}
                            </span>
                            <div className="bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-black text-[#1D1A1C] shadow-md flex items-center gap-1">
                              <Star className="h-3.5 w-3.5 fill-[#F6B21A] text-[#F6B21A]" />
                              <span>{fleet.rating}</span>
                            </div>
                          </div>

                          {/* Popular Routes */}
                          <div className="absolute bottom-3 left-3 right-3 text-white">
                            <div className="text-[11px] font-bold text-amber-300">
                              {fleet.popularRoutesDisplay}
                            </div>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-4">
                          <div className="flex items-center justify-between">
                            <h4 className="font-editorial text-lg font-bold text-[#1D1A1C]">
                              {fleet.name}
                            </h4>
                            <span className="text-[11px] font-black text-[#E68A00] bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                              Up to 20% Off
                            </span>
                          </div>
                          <div className="text-xs text-[#5C5156] font-medium mt-0.5">
                            {fleet.coachType}
                          </div>
                          <div className="text-[11px] text-gray-500 mt-2 truncate">
                            ✨ {fleet.amenities}
                          </div>
                        </div>
                      </div>

                      {/* Select Action */}
                      <div className="p-4 pt-0">
                        <button
                          type="button"
                          className="w-full py-2.5 rounded-xl bg-[#1D1A1C] group-hover:bg-[#E68A00] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                        >
                          <span>Select & Open Simulator</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── STEP 2 VIEW: ACTUAL SIMULATOR PAGE ── */}
            {modalStep === "simulator" && (
              <div>
                {/* Modal Top Header Bar */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-6 border-b border-gray-100 mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#E68A00] bg-[#FFF8EE] border border-[#F6B21A]/30 px-3 py-1 rounded-full">
                        Step 2 of 2 · Travels Fare Simulator
                      </span>
                      <button
                        type="button"
                        onClick={() => setModalStep("select-partner")}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#E68A00] hover:underline cursor-pointer"
                      >
                        <ArrowLeft className="h-3 w-3" />
                        Change Travel Partner
                      </button>
                    </div>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1D1A1C]">
                      Simulate Your Fare with {operator.name}
                    </h3>
                    <p className="text-xs text-[#5C5156] mt-0.5">
                      Exact transparent calculation: Primary traveler gets {levelConfig.primaryPct}% operator rebate; companions get {levelConfig.companionPct}% companion rebate.
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0 self-start">
                    {/* Operator Switcher Chips */}
                    <div className="hidden lg:flex items-center gap-1 bg-gray-100 p-1 rounded-xl">
                      {FLEET_OPERATORS.map((op) => (
                        <button
                          key={op.id}
                          type="button"
                          onClick={() => {
                            setSelectedOperatorId(op.id);
                            setSelectedRouteIdx(0);
                            if (op.routes[0]) {
                              setTicketPrice(op.routes[0].defaultPrice);
                            }
                          }}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all whitespace-nowrap ${
                            selectedOperatorId === op.id
                              ? "bg-white text-[#1D1A1C] shadow-xs"
                              : "text-gray-500 hover:text-black"
                          }`}
                        >
                          {op.name}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setModalStep(null)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold transition-colors cursor-pointer"
                      aria-label="Close"
                    >
                      <X className="h-4 w-4" />
                      <span>Close</span>
                    </button>
                  </div>
                </div>

                {/* Level Comparison Tabs */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
                  {operator.levelOffers.map((offer) => {
                    const isLActive = activeLevel === offer.level;
                    return (
                      <button
                        key={offer.level}
                        type="button"
                        onClick={() => setActiveLevel(offer.level)}
                        className={`p-3 rounded-2xl border text-left transition-all ${
                          isLActive
                            ? "bg-[#1D1A1C] text-white border-[#1D1A1C] shadow-md scale-101"
                            : "bg-white hover:bg-amber-50/40 text-[#1D1A1C] border-gray-200"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span
                            className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                              isLActive ? "bg-[#F6B21A] text-[#1D1A1C]" : "bg-amber-100 text-amber-900"
                            }`}
                          >
                            {offer.level}
                          </span>
                          <span className={`text-xs font-bold ${isLActive ? "text-[#F6B21A]" : "text-[#E68A00]"}`}>
                            {offer.primaryPct}% Off
                          </span>
                        </div>
                        <div className="text-xs font-bold truncate">{offer.levelName}</div>
                      </button>
                    );
                  })}
                </div>

                {/* Simulator Route & Operator Selection Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                  {/* Selected Travel Partner */}
                  <div className="bg-[#FFF8EE]/60 rounded-2xl p-4 border border-[#F6B21A]/20">
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-[11px] font-bold text-[#5C5156] uppercase flex items-center gap-1.5">
                        <Bus className="h-3.5 w-3.5 text-[#E68A00]" />
                        Selected Travel Partner
                      </label>
                      <button
                        type="button"
                        onClick={() => setModalStep("select-partner")}
                        className="text-[10px] text-[#E68A00] font-bold hover:underline"
                      >
                        Change Partner
                      </button>
                    </div>
                    <div className="flex items-center gap-3 p-2.5 bg-white rounded-xl border border-gray-200">
                      <div className="h-10 w-14 relative rounded-lg overflow-hidden shrink-0">
                        <Image
                          src={operator.image}
                          alt={operator.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="truncate">
                        <div className="text-xs font-black text-[#1D1A1C] truncate">
                          {operator.name}
                        </div>
                        <div className="text-[10px] text-gray-500 truncate">
                          {operator.coachType}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] text-[#E68A00] font-semibold mt-1.5 block">
                      ⭐ {operator.badge} · {operator.rating} Rating
                    </span>
                  </div>

                  {/* Route & Base Fare */}
                  <div className="bg-[#FFF8EE]/60 rounded-2xl p-4 border border-[#F6B21A]/20">
                    <label className="block text-[11px] font-bold text-[#5C5156] uppercase mb-1.5 flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#E68A00]" />
                      Route & Base Fare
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
                    <div className="flex items-center justify-between mt-2 text-[10px] text-gray-500 font-medium">
                      <span>Edit Base Fare per Seat:</span>
                      <div className="flex items-center gap-1">
                        <span className="font-bold text-gray-500">₹</span>
                        <input
                          type="number"
                          min="200"
                          max="3000"
                          value={ticketPrice}
                          onChange={(e) => setTicketPrice(Math.max(100, Number(e.target.value)))}
                          className="w-20 text-right font-black text-[#1D1A1C] border border-gray-300 rounded px-1.5 py-0.5 bg-white text-xs"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* ── INTERACTIVE COACH SEAT DECK PREVIEW ── */}
                <div className="rounded-3xl bg-gradient-to-br from-[#FFFDF9] to-[#FFF8EE] border-2 border-amber-200/80 p-5 sm:p-6 mb-6 shadow-xs">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-amber-200/60 mb-4">
                    <div>
                      <h4 className="text-sm font-black text-[#1D1A1C] flex items-center gap-2">
                        <Bus className="h-4 w-4 text-[#E68A00]" />
                        <span>Interactive Coach Seat Deck & Berth Price Preview</span>
                      </h4>
                      <p className="text-[11px] text-[#5C5156] mt-0.5">
                        Click berths to simulate your booking • 👑 First seat gets <strong className="text-[#08254B]">{levelConfig.primaryPct}% Primary Off</strong>, 👥 additional seats get <strong className="text-[#E68A00]">{levelConfig.companionPct}% Companion Off</strong>
                      </p>
                    </div>

                    {/* Deck View Filter Tabs */}
                    <div className="flex items-center gap-1 bg-white/80 border border-amber-200 p-1 rounded-xl shrink-0 self-start md:self-auto text-xs font-bold">
                      <button
                        type="button"
                        onClick={() => setActiveDeckTab("BOTH")}
                        className={`px-3 py-1 rounded-lg transition-all ${
                          activeDeckTab === "BOTH"
                            ? "bg-[#1D1A1C] text-[#F6B21A] shadow-xs"
                            : "text-gray-600 hover:text-black"
                        }`}
                      >
                        Both Decks
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveDeckTab("LOWER")}
                        className={`px-3 py-1 rounded-lg transition-all ${
                          activeDeckTab === "LOWER"
                            ? "bg-[#1D1A1C] text-[#F6B21A] shadow-xs"
                            : "text-gray-600 hover:text-black"
                        }`}
                      >
                        Lower Deck
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveDeckTab("UPPER")}
                        className={`px-3 py-1 rounded-lg transition-all ${
                          activeDeckTab === "UPPER"
                            ? "bg-[#1D1A1C] text-[#F6B21A] shadow-xs"
                            : "text-gray-600 hover:text-black"
                        }`}
                      >
                        Upper Deck
                      </button>
                    </div>
                  </div>

                  {/* Seat Decks Display */}
                  <div className={`grid gap-4 mb-4 ${activeDeckTab === "BOTH" ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1 max-w-lg mx-auto"}`}>
                    {(activeDeckTab === "BOTH" || activeDeckTab === "LOWER") && renderDeck("LOWER", `Lower Deck (₹${ticketPrice} – ₹${ticketPrice + 100})`)}
                    {(activeDeckTab === "BOTH" || activeDeckTab === "UPPER") && renderDeck("UPPER", `Upper Deck (₹${ticketPrice - 100} – ₹${ticketPrice - 50})`)}
                  </div>

                  {/* Legend & Selected Seats Bar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-amber-200/50 text-[11px]">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 font-bold text-[#08254B]">
                        <span className="w-4 h-4 rounded bg-[#08254B] text-[#F6B21A] text-[9px] flex items-center justify-center font-black">👑</span>
                        Primary (Level Discount)
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-bold text-[#E68A00]">
                        <span className="w-4 h-4 rounded bg-[#FFF8EE] border border-[#E68A00] text-[#E68A00] text-[9px] flex items-center justify-center font-black">👥</span>
                        Companion ({levelConfig.companionPct}% Off)
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-medium text-gray-500">
                        <span className="w-4 h-4 rounded bg-white border border-[#EAD8B6]" />
                        Available
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-medium text-gray-400">
                        <span className="w-4 h-4 rounded bg-gray-200 border border-gray-300" />
                        Sold
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="font-bold text-[#5C5156]">Selected Berths: </span>
                      <span className="font-extrabold text-[#1D1A1C]">
                        {selectedSeats.length > 0 ? selectedSeats.join(", ") : "None (Tap berths above)"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Transparent Live Calculation Box */}
                <div className="rounded-2xl border-2 border-amber-200 bg-gradient-to-br from-[#FFFDF9] via-white to-[#FFF8EE] p-5 sm:p-6 mb-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-3 border-b border-amber-200/50 gap-2 mb-3">
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#1D1A1C] flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        Exact PNR Breakdown · {operator.name} ({levelConfig.level}: {levelConfig.levelName})
                      </span>
                      <div className="text-[11px] text-gray-500 font-medium">
                        {currentRoute.name} • {selectedSeats.length > 0 ? `1 Primary + ${companionDetails.length} Companion${companionDetails.length === 1 ? "" : "s"}` : "No berths selected"}
                      </div>
                    </div>
                    <div className="self-start sm:self-auto">
                      <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
                        Total Saved: ₹{totalSavings.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3 divide-y divide-gray-100">
                    {/* Primary User Seat */}
                    {selectedSeats.length > 0 ? (
                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1D1A1C] text-[#F6B21A] text-[10px] font-black shrink-0">
                            👑
                          </span>
                          <div>
                            <div className="text-xs font-bold text-[#1D1A1C]">
                              Seat {primarySeatLabel} · {primarySeat?.deck === "LOWER" ? "Lower Deck" : "Upper Deck"} {primarySeat?.isSingle ? "Single Window Berth" : "Double Sharing Berth"} ({levelConfig.primaryPct}% Primary Offer)
                            </div>
                            <div className="text-[10px] text-gray-500">
                              Base ₹{primarySeatPrice.toFixed(2)} − ₹{primaryDiscount.toFixed(2)} discount (Capped at ₹{levelConfig.maxCap})
                            </div>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-xs font-mono line-through text-gray-400 block">
                            ₹{primarySeatPrice.toFixed(2)}
                          </span>
                          <span className="text-sm font-black text-[#1D1A1C]">
                            ₹{primaryFinalFare.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="py-2 text-xs text-amber-800 font-semibold">
                        Please click a seat on the deck above to assign your primary booking.
                      </div>
                    )}

                    {/* Companion Seats (Each calculated individually with their real seat price!) */}
                    {companionDetails.map((c) => (
                      <div key={c.label} className="flex items-center justify-between pt-3">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-blue-800 text-[10px] font-black shrink-0">
                            +{c.index}
                          </span>
                          <div>
                            <div className="text-xs font-bold text-[#1D1A1C]">
                              Seat {c.label} · {c.seat?.deck === "LOWER" ? "Lower Deck" : "Upper Deck"} {c.seat?.isSingle ? "Single Window Berth" : "Double Sharing Berth"} ({levelConfig.companionPct}% Companion Off)
                            </div>
                            <div className="text-[10px] text-gray-500">
                              Base ₹{c.basePrice.toFixed(2)} − {levelConfig.companionPct}% companion discount (−₹{c.discount.toFixed(2)})
                            </div>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-xs font-mono line-through text-gray-400 block">
                            ₹{c.basePrice.toFixed(2)}
                          </span>
                          <span className="text-sm font-black text-[#1D1A1C]">
                            ₹{c.finalPrice.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    ))}

                    {/* Total PNR Payable Fare */}
                    <div className="flex items-center justify-between pt-4">
                      <div>
                        <div className="text-xs font-extrabold uppercase tracking-wide text-[#5C5156]">
                          Total Final Payable Fare:
                        </div>
                        <div className="text-[10px] text-gray-500">
                          Calculated separately per seat according to {operator.name}'s published policy
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs font-mono line-through text-gray-400 block">
                          ₹{totalBaseWithoutOffer.toFixed(2)}
                        </span>
                        <span className="text-2xl sm:text-3xl font-black text-[#1D1A1C]">
                          ₹{totalPayableFare.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Specific Operator Terms & Conditions */}
                <div className="bg-amber-50/70 rounded-2xl p-4.5 border border-amber-200/70 mb-5">
                  <div className="flex items-center gap-2 mb-2 text-xs font-extrabold text-[#1D1A1C]">
                    <ShieldCheck className="h-4 w-4 text-[#E68A00]" />
                    {operator.name} Published Terms & Conditions:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-[#5C5156]">
                    {operator.operatorTerms.map((term, i) => (
                      <div key={i} className="flex items-start gap-1.5">
                        <Check className="h-3 w-3 text-emerald-600 mt-0.5 shrink-0" />
                        <span>{term}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Book Tickets Action (Navigates directly to the level page before seat booking) */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                  <div className="flex items-center gap-2 text-xs text-[#5C5156]">
                    <Info className="h-4 w-4 text-[#E68A00] shrink-0" />
                    <span>Clicking Book Tickets locks this simulated offer and takes you to your personal deal page!</span>
                  </div>

                  <button
                    type="button"
                    onClick={handleBookTickets}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#1D1A1C] hover:bg-[#2C272A] text-[#F6B21A] text-sm font-extrabold shadow-xl hover:shadow-2xl hover:scale-102 transition-all cursor-pointer"
                  >
                    <span>Book Tickets with {operator.name} ({selectedSeats.length} Seat{selectedSeats.length === 1 ? "" : "s"})</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
