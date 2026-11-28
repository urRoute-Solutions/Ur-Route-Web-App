"use client";

const STATS = [
  {
    label: "Routes across India",
    value: "200+",
  },
  {
    label: "Trusted bus partners",
    value: "50+",
  },
  {
    label: "UrRoute Smart Gamers",
    value: "4.8K+",
    highlight: true,
  },
  {
    label: "Services with discounts",
    value: "42+",
  },
];

export function SmartGamersStatsSection() {
  return (
    <section
      aria-label="UrRoute platform statistics"
      className="relative z-10 w-full py-6 sm:py-10 px-4 sm:px-8 max-w-7xl mx-auto"
    >
      <div
        className="relative overflow-hidden rounded-3xl px-6 py-10 sm:px-10 sm:py-12 shadow-[0_20px_50px_-15px_rgba(29,26,28,0.35)] border border-[#F39419]/25"
        style={{
          background:
            "linear-gradient(135deg, #1D1A1C 0%, #2A2224 55%, #382A24 100%)",
        }}
      >
        {/* Top golden accent hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#F39419]/75 to-transparent"
        />

        {/* Subtle ambient warm glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-56 w-[480px] rounded-full opacity-20 blur-3xl"
          style={{
            background: "radial-gradient(circle, #F39419 0%, transparent 70%)",
          }}
        />

        {/* Architectural subtle route-arc SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 180"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        >
          <path
            d="M-40 155 C 220 35, 480 175, 760 65 C 940 -5, 1100 95, 1240 25"
            stroke="#F39419"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <path
            d="M-20 175 C 280 85, 560 185, 860 95 C 1020 45, 1130 120, 1240 70"
            stroke="#F7D9C6"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <circle cx="240" cy="93" r="3.5" fill="#F6B21A" />
          <circle cx="760" cy="65" r="4" fill="#F6B21A" />
          <circle cx="1060" cy="68" r="3" fill="#F7D9C6" />
        </svg>

        {/* 4-Column Responsive Stats Grid */}
        <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-4 lg:gap-0 lg:divide-x lg:divide-white/15">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center text-center px-3 sm:px-6"
            >
              <span className="text-xs sm:text-sm font-medium text-white/85 tracking-wide">
                {stat.label}
              </span>
              <span
                className={`mt-1.5 text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-none ${
                  stat.highlight ? "text-[#F6B21A]" : "text-white"
                }`}
              >
                {stat.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
