"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Bus,
  Calendar as CalendarIcon,
  Search,
  ArrowLeftRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Check,
} from "lucide-react";

interface FloatingSearchCapsuleProps {
  initialFrom?: string;
  initialTo?: string;
}

const POPULAR_BOARDING_HUBS: Record<string, string[]> = {
  Chennai: ["Koyambedu (CMBT)", "Tambaram", "Guindy", "Perungalathur", "Egmore"],
  Coimbatore: ["Gandhipuram", "Omni Bus Stand", "Singanallur", "Ukkadam", "KMCH"],
  Bangalore: ["Majestic (KBS)", "Electronic City", "Madiwala", "Silk Board", "Shantinagar"],
  Mysore: ["Suburban Bus Stand", "Palace Ring Road", "Infosys Campus", "Columbia Asia"],
  Madurai: ["Mattuthavani Bus Stand", "Periyar Stand", "Arappalayam", "Koodal Nagar"],
  Salem: ["New Bus Stand", "AVR Roundana", "Kondalampatti", "Seelanaickenpatti"],
  Trichy: ["Central Bus Stand", "Chatram Stand", "TVS Tollgate", "Palpannai"],
  Pondicherry: ["New Bus Stand", "East Coast Road", "Promenade Beach", "Auroville Junction"],
};

export function FloatingSearchCapsule({
  initialFrom = "Chennai",
  initialTo = "Coimbatore",
}: FloatingSearchCapsuleProps) {
  const router = useRouter();

  const [from, setFrom] = useState(initialFrom);
  const [to, setTo] = useState(initialTo);
  const [activePopover, setActivePopover] = useState<"from" | "to" | "calendar" | null>(null);

  const getToday = () => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  };

  const [today] = useState<Date>(getToday);
  const [selectedDateObj, setSelectedDateObj] = useState<Date>(getToday);
  const [calMonth, setCalMonth] = useState(() => getToday().getMonth());
  const [calYear, setCalYear] = useState(() => getToday().getFullYear());
  const [swapAnim, setSwapAnim] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  // Close popovers on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setActivePopover(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSwap = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSwapAnim(true);
    setTimeout(() => setSwapAnim(false), 300);
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  const fullMonthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);

  const formatDateDisplay = (date: Date) => {
    const day = date.getDate();
    const mon = monthNames[date.getMonth()];
    const yr = date.getFullYear();
    const dayName = dayNames[date.getDay()];

    const isToday =
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear();
    const isTomorrow =
      date.getDate() === tomorrow.getDate() &&
      date.getMonth() === tomorrow.getMonth() &&
      date.getFullYear() === tomorrow.getFullYear();

    let tag = `(${dayName})`;
    if (isToday) tag = "(Today)";
    if (isTomorrow) tag = "(Tomorrow)";

    return {
      text: `${day} ${mon}, ${yr}`,
      tag,
      isToday,
      isTomorrow,
    };
  };

  const setDateToday = (e: React.MouseEvent) => {
    e.stopPropagation();
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    setSelectedDateObj(d);
    setCalMonth(d.getMonth());
    setCalYear(d.getFullYear());
    setActivePopover(null);
  };

  const setDateTomorrow = (e: React.MouseEvent) => {
    e.stopPropagation();
    const d = new Date(tomorrow.getFullYear(), tomorrow.getMonth(), tomorrow.getDate());
    setSelectedDateObj(d);
    setCalMonth(d.getMonth());
    setCalYear(d.getFullYear());
    setActivePopover(null);
  };

  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const firstDayIndex = (new Date(calYear, calMonth, 1).getDay() + 6) % 7;

  const prevMonth = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (calMonth === 0) {
      setCalMonth(11);
      setCalYear((y) => y - 1);
    } else {
      setCalMonth((m) => m - 1);
    }
  };

  const nextMonth = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (calMonth === 11) {
      setCalMonth(0);
      setCalYear((y) => y + 1);
    } else {
      setCalMonth((m) => m + 1);
    }
  };

  const handleSearch = () => {
    const d = formatDateDisplay(selectedDateObj);
    const params = new URLSearchParams({
      origin: from,
      destination: to,
      date: d.text,
    });
    router.push(`/search?${params.toString()}`);
  };

  const dateInfo = formatDateDisplay(selectedDateObj);

  const getCity = (str: string) => str.split(",")[0]?.trim() || str;
  const currentFromHubs = from.trim() ? (POPULAR_BOARDING_HUBS[getCity(from)] ?? []) : [];
  const currentToHubs = to.trim() ? (POPULAR_BOARDING_HUBS[getCity(to)] ?? []) : [];
  const MAJOR_DESTINATIONS = [
    "Chennai",
    "Coimbatore",
    "Bengaluru",
    "Madurai",
    "Hyderabad",
    "Mysore",
    "Trichy",
    "Pondicherry",
    "Salem",
    "Mumbai",
    "Pune",
  ];
  const filteredDestinations = to.trim()
    ? MAJOR_DESTINATIONS.filter((c) => c.toLowerCase().includes(to.trim().toLowerCase()))
    : MAJOR_DESTINATIONS;

  return (
    <div ref={containerRef} className="relative z-30 w-full max-w-5xl mx-auto px-4">
      {/* ── ULTRA-COMPACT SINGLE-ROW CAPSULE ── */}
      <div className="relative rounded-3xl md:rounded-full bg-white/95 backdrop-blur-2xl border border-white shadow-[0_20px_50px_-10px_rgba(29,26,28,0.18)] p-2.5 md:p-2.5 transition-all flex flex-col md:flex-row items-stretch md:items-center gap-1.5 md:gap-0">
        
        {/* 1. FROM FIELD */}
        <div
          onClick={() => setActivePopover(activePopover === "from" ? null : "from")}
          className={`group flex-1 flex items-center gap-3 px-3.5 py-2.5 rounded-2xl md:rounded-full cursor-pointer transition-all ${
            activePopover === "from"
              ? "bg-[#FFF8EE] ring-2 ring-[#F39419]/60 shadow-xs"
              : "hover:bg-[#FFF8EE]/60"
          }`}
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF3E0] text-[#E68A00] transition-transform group-hover:scale-105">
            <Bus className="h-4 w-4" />
          </div>
          <div className="flex flex-col min-w-0 flex-1">
            <span className="text-[9px] font-bold uppercase tracking-wider text-[#5C5156]">
              From
            </span>
            <input
              type="text"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              placeholder="Departure City"
              className="w-full bg-transparent text-xs sm:text-sm font-extrabold text-[#1D1A1C] outline-none placeholder:text-gray-400 truncate"
            />
            <span className="text-[10px] text-[#8A7F83] font-medium truncate">
              Boarding points & stands
            </span>
          </div>
        </div>

        {/* SWAP BUTTON (Centered between From & To) */}
        <div className="relative flex items-center justify-center -my-1 md:my-0 md:-mx-2.5 z-10">
          <button
            type="button"
            onClick={handleSwap}
            aria-label="Swap origin and destination"
            className={`flex h-8 w-8 items-center justify-center rounded-full bg-white border border-[#EAD8B6] text-[#1D1A1C] shadow-sm transition-all hover:scale-110 hover:border-[#F39419] hover:text-[#F39419] active:scale-95 ${
              swapAnim ? "rotate-180" : ""
            }`}
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* 2. TO FIELD */}
        <div
          onClick={() => setActivePopover(activePopover === "to" ? null : "to")}
          className={`group flex-1 flex items-center gap-3 px-3.5 py-2.5 rounded-2xl md:rounded-full cursor-pointer transition-all ${
            activePopover === "to"
              ? "bg-[#FFF8EE] ring-2 ring-[#F39419]/60 shadow-xs"
              : "hover:bg-[#FFF8EE]/60"
          }`}
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#08254B] transition-transform group-hover:scale-105">
            <Bus className="h-4 w-4" />
          </div>
          <div className="flex flex-col min-w-0 flex-1">
            <span className="text-[9px] font-bold uppercase tracking-wider text-[#5C5156]">
              To
            </span>
            <input
              type="text"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              placeholder="Destination City"
              className="w-full bg-transparent text-xs sm:text-sm font-extrabold text-[#1D1A1C] outline-none placeholder:text-gray-400 truncate"
            />
            <span className="text-[10px] text-[#8A7F83] font-medium truncate">
              Dropping points & terminal
            </span>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden md:block h-8 w-px bg-gray-200/80 mx-1" />

        {/* 3. DATE OF JOURNEY (with Today / Tomorrow Pills) */}
        <div
          onClick={() => setActivePopover(activePopover === "calendar" ? null : "calendar")}
          className={`group flex-1 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-2xl md:rounded-full cursor-pointer transition-all ${
            activePopover === "calendar"
              ? "bg-[#FFF8EE] ring-2 ring-[#F39419]/60 shadow-xs"
              : "hover:bg-[#FFF8EE]/60"
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF8EE] text-[#F39419] transition-transform group-hover:scale-105">
              <CalendarIcon className="h-4 w-4" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[9px] font-bold uppercase tracking-wider text-[#5C5156]">
                Date of Journey
              </span>
              <div className="flex items-baseline gap-1 whitespace-nowrap">
                <span className="text-xs sm:text-sm font-extrabold text-[#1D1A1C]">
                  {dateInfo.text}
                </span>
                <span className="text-[10px] font-semibold text-[#8A7F83]">
                  {dateInfo.tag}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Action Pills: Today & Tomorrow */}
          <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={setDateToday}
              className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition-all ${
                dateInfo.isToday
                  ? "bg-[#F39419] text-[#1D1A1C] shadow-xs scale-105"
                  : "bg-gray-100 hover:bg-gray-200 text-[#5C5156]"
              }`}
            >
              Today
            </button>
            <button
              type="button"
              onClick={setDateTomorrow}
              className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition-all ${
                dateInfo.isTomorrow
                  ? "bg-[#F39419] text-[#1D1A1C] shadow-xs scale-105"
                  : "bg-gray-100 hover:bg-gray-200 text-[#5C5156]"
              }`}
            >
              Tomorrow
            </button>
          </div>
        </div>

        {/* 4. SEARCH BUTTON (Directly fitted in the highlighted spot!) */}
        <div className="shrink-0 p-1 md:pl-2">
          <button
            type="button"
            onClick={handleSearch}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-xs sm:text-sm font-extrabold shadow-md transition-all hover:shadow-xl hover:scale-105 active:scale-95 bg-[#1D1A1C] hover:bg-[#F39419] text-white hover:text-[#1D1A1C]"
          >
            <Search className="h-4 w-4" />
            <span>Search Buses</span>
          </button>
        </div>

      </div>

      {/* ─────────────────────────────────────────────────────────
         POPOVERS (From, To & Calendar)
      ───────────────────────────────────────────────────────── */}

      {/* 1. FROM POPOVER */}
      {activePopover === "from" && (
        <div className="absolute left-4 right-4 md:right-auto md:left-6 top-full mt-2.5 md:top-16 md:mt-0 md:w-80 rounded-3xl bg-white p-5 shadow-2xl border border-gray-100 z-50">
          {currentFromHubs.length > 0 && (
            <>
              <p className="text-xs font-bold uppercase tracking-wider text-[#5C5156] mb-3">
                Popular Boarding Hubs
              </p>
              <div className="flex flex-col gap-1.5 mb-3 pb-3 border-b border-gray-100">
                {currentFromHubs.map((hub) => (
                  <button
                    key={hub}
                    type="button"
                    onClick={() => {
                      setFrom(hub);
                      setActivePopover(null);
                    }}
                    className="flex items-center justify-between p-2 rounded-xl text-left text-xs font-bold text-[#1D1A1C] hover:bg-[#FFF8EE] hover:text-[#F39419] transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-[#8A7F83]" /> {hub}
                    </span>
                    <Check className={`h-3.5 w-3.5 ${from === hub ? "text-[#F39419]" : "opacity-0"}`} />
                  </button>
                ))}
              </div>
            </>
          )}
          <div>
            <span className="text-[11px] text-[#8A7F83]">Or select major city:</span>
            <div className="flex flex-wrap gap-1.5 mt-1.5">
              {["Chennai", "Coimbatore", "Bangalore", "Madurai", "Salem"].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setFrom(c);
                    setActivePopover(null);
                  }}
                  className="rounded-full bg-[#FFF8EE] px-2.5 py-1 text-[11px] font-bold text-[#1D1A1C] hover:bg-[#F39419] hover:text-white transition-colors"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. TO POPOVER */}
      {activePopover === "to" && (
        <div className="absolute left-4 right-4 md:right-auto md:left-64 top-full mt-2.5 md:top-16 md:mt-0 md:w-80 rounded-3xl bg-white p-5 shadow-2xl border border-gray-100 z-50">
          <p className="text-xs font-bold uppercase tracking-wider text-[#5C5156] mb-3">
            Major Destination Cities
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(filteredDestinations.length > 0 ? filteredDestinations : MAJOR_DESTINATIONS).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setTo(c);
                  setActivePopover(null);
                }}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                  to.trim().toLowerCase() === c.toLowerCase()
                    ? "bg-[#F39419] text-[#1D1A1C]"
                    : "bg-[#FFF8EE] text-[#1D1A1C] hover:bg-[#F39419] hover:text-[#1D1A1C]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {currentToHubs.length > 0 && (
            <div className="mt-4 pt-3 border-t border-gray-100">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#8A7F83] mb-2">
                {getCity(to)} Dropping Hubs
              </p>
              <div className="flex flex-col gap-1">
                {currentToHubs.map((hub) => (
                  <button
                    key={hub}
                    type="button"
                    onClick={() => {
                      setTo(hub);
                      setActivePopover(null);
                    }}
                    className="flex items-center justify-between p-2 rounded-xl text-left text-xs font-bold text-[#1D1A1C] hover:bg-[#FFF8EE] hover:text-[#F39419] transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-[#8A7F83]" /> {hub}
                    </span>
                    <Check className={`h-3.5 w-3.5 ${to === hub ? "text-[#F39419]" : "opacity-0"}`} />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. CALENDAR POPOVER */}
      {activePopover === "calendar" && (
        <div className="absolute left-4 right-4 md:left-auto md:right-24 top-full mt-2.5 md:top-16 md:mt-0 md:w-80 rounded-3xl bg-white p-5 shadow-2xl border border-gray-100 z-50">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={prevMonth}
              className="p-1.5 rounded-full hover:bg-[#FFF8EE] text-[#1D1A1C] transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="font-extrabold text-sm text-[#1D1A1C]">
              {fullMonthNames[calMonth]} {calYear}
            </span>
            <button
              onClick={nextMonth}
              className="p-1.5 rounded-full hover:bg-[#FFF8EE] text-[#1D1A1C] transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Weekday Labels */}
          <div className="grid grid-cols-7 text-center text-[11px] font-bold text-[#8A7F83] mb-2">
            <div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div className="text-[#FF4D5E]">Sa</div><div className="text-[#FF4D5E]">Su</div>
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1 text-center text-xs">
            {[...Array(firstDayIndex)].map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {[...Array(daysInMonth)].map((_, i) => {
              const d = i + 1;
              const dateObj = new Date(calYear, calMonth, d);
              const isPast = dateObj < today;
              const isSelected =
                selectedDateObj.getDate() === d &&
                selectedDateObj.getMonth() === calMonth &&
                selectedDateObj.getFullYear() === calYear;
              const isToday =
                d === today.getDate() && calMonth === today.getMonth() && calYear === today.getFullYear();

              return (
                <button
                  key={d}
                  type="button"
                  disabled={isPast}
                  onClick={() => {
                    setSelectedDateObj(dateObj);
                    setActivePopover(null);
                  }}
                  className={`h-9 w-9 rounded-full flex flex-col items-center justify-center font-bold transition-all relative ${
                    isPast
                      ? "opacity-25 cursor-not-allowed text-gray-400"
                      : isSelected
                      ? "bg-[#1D1A1C] text-white shadow-md scale-105"
                      : isToday
                      ? "bg-[#FFF8EE] border border-[#F39419] text-[#E68A00]"
                      : "hover:bg-[#FFF8EE] text-[#1D1A1C]"
                  }`}
                >
                  <span>{d}</span>
                  {isToday && (
                    <span className="h-1 w-1 rounded-full bg-[#F39419] absolute bottom-1" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Bottom Shortcuts */}
          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
            <button
              type="button"
              onClick={setDateToday}
              className="font-bold text-[#E68A00] hover:underline"
            >
              Today ({today.getDate()} {monthNames[today.getMonth()]})
            </button>
            <button
              type="button"
              onClick={setDateTomorrow}
              className="font-bold text-[#1D1A1C] hover:underline"
            >
              Tomorrow ({tomorrow.getDate()} {monthNames[tomorrow.getMonth()]})
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
