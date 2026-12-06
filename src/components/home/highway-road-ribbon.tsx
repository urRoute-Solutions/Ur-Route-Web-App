"use client";

import { useId, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Search, ShieldCheck, Trophy, Sparkles } from "lucide-react";

const MILESTONES = [
  { step: "01", title: "Search Corridor", sub: "200+ Routes", icon: Search, x: 150, y: 88 },
  { step: "02", title: "Lock Your Berth", sub: "Single Sleeper", icon: ShieldCheck, x: 450, y: 66 },
  { step: "03", title: "Earn Lifetime Tier", sub: "Never Expires", icon: Trophy, x: 750, y: 94 },
  { step: "04", title: "Save Up to 20%", sub: "Direct Rebate", icon: Sparkles, x: 1050, y: 68 },
];

const ROAD_PATH =
  "M -20 96 C 180 96, 260 66, 450 66 C 620 66, 660 94, 780 94 C 920 94, 980 68, 1220 68";

export function HighwayRoadRibbon() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.25 });
  const reduceMotion = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const roadId = `highway-road-${uid}`;
  const beamId = `headlight-beam-${uid}`;
  const dashClipId = `dash-clip-${uid}`;

  return (
    <section
      ref={containerRef}
      aria-label="How urRoute works"
      className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 pt-2 pb-4 sm:pb-6"
    >
      {/* ── TOP MILESTONE PILLS (Desktop / Tablet aligned above road) ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 mb-2 sm:mb-1">
        {MILESTONES.map((m, idx) => {
          const Icon = m.icon;
          return (
            <motion.div
              key={m.step}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{
                duration: 0.45,
                delay: reduceMotion ? 0 : 0.25 + idx * 0.16,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex items-center gap-2 sm:gap-2.5 rounded-2xl bg-white/85 backdrop-blur-md border border-[#1D1A1C]/10 px-2.5 sm:px-3.5 py-2 shadow-2xs"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#1D1A1C] text-[#F6B21A]">
                <Icon className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] sm:text-xs font-extrabold text-[#1D1A1C] leading-snug">
                  <span className="text-[#E68A00] mr-1">{m.step}</span>
                  {m.title}
                </p>
                <p className="text-[10px] font-semibold text-[#5C5156] leading-tight mt-0.5">
                  {m.sub}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ── ANIMATED LEFT-TO-RIGHT ROAD + MOVING LUXURY COACH ── */}
      <div className="relative w-full overflow-hidden rounded-2xl">
        <svg
          viewBox="0 0 1200 132"
          fill="none"
          className="w-full h-[76px] sm:h-[96px] lg:h-[112px] block"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id={beamId} x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#F6B21A" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#F6B21A" stopOpacity="0" />
            </linearGradient>
            <clipPath id={dashClipId}>
              <motion.rect
                x="-30"
                y="0"
                height="140"
                initial={reduceMotion ? { width: 1260 } : { width: 0 }}
                animate={inView ? { width: 1260 } : undefined}
                transition={{ duration: 1.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              />
            </clipPath>
          </defs>

          {/* Soft ground shadow under road */}
          <motion.path
            d={ROAD_PATH}
            stroke="#1D1A1C"
            strokeOpacity="0.14"
            strokeWidth="30"
            strokeLinecap="round"
            transform="translate(0, 6)"
            initial={reduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
            animate={inView ? { pathLength: 1 } : undefined}
            transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Main Espresso Asphalt Road laying Left -> Right */}
          <motion.path
            id={roadId}
            d={ROAD_PATH}
            stroke="#1D1A1C"
            strokeWidth="22"
            strokeLinecap="round"
            initial={reduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
            animate={inView ? { pathLength: 1 } : undefined}
            transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Subtle Road Edge Highlight */}
          <motion.path
            d={ROAD_PATH}
            stroke="#F7D9C6"
            strokeOpacity="0.22"
            strokeWidth="24"
            strokeLinecap="round"
            style={{ mixBlendMode: "overlay" }}
            initial={reduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
            animate={inView ? { pathLength: 1 } : undefined}
            transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Golden Dashed Center Lane (revealed Left -> Right via clipPath so dashes stay crisp) */}
          <path
            d={ROAD_PATH}
            stroke="#F6B21A"
            strokeWidth="2.4"
            strokeDasharray="16 14"
            strokeLinecap="round"
            clipPath={`url(#${dashClipId})`}
          />

          {/* Milestone Waypoint Nodes on the Road */}
          {MILESTONES.map((m, idx) => (
            <motion.g
              key={m.step}
              initial={reduceMotion ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
              animate={inView ? { scale: 1, opacity: 1 } : undefined}
              transition={{
                duration: 0.35,
                delay: reduceMotion ? 0 : 0.35 + idx * 0.22,
                ease: "backOut",
              }}
            >
              <circle cx={m.x} cy={m.y} r="10" fill="#F39419" fillOpacity="0.28" />
              <circle cx={m.x} cy={m.y} r="5" fill="#F6B21A" stroke="#1D1A1C" strokeWidth="2" />
            </motion.g>
          ))}

          {/* Luxury Coach gliding Left -> Right along the laid road */}
          {!reduceMotion && (
            <g transform="translate(0, -14)">
              {/* Headlight beam cone */}
              <polygon points="24,-4 76,-15 76,7" fill={`url(#${beamId})`} />

              {/* Coach body */}
              <rect
                x="-26"
                y="-15"
                width="52"
                height="21"
                rx="6"
                fill="#FFF8EE"
                stroke="#1D1A1C"
                strokeWidth="2"
              />
              {/* Amber luxury livery stripe */}
              <rect x="-25" y="-2" width="50" height="4" fill="#F39419" />

              {/* Panoramic windows */}
              <rect x="-21" y="-12" width="9" height="7" rx="1.5" fill="#1D1A1C" />
              <rect x="-10" y="-12" width="9" height="7" rx="1.5" fill="#1D1A1C" />
              <rect x="1" y="-12" width="9" height="7" rx="1.5" fill="#1D1A1C" />
              <rect x="12" y="-12" width="10" height="8" rx="2" fill="#1D1A1C" />

              {/* Glowing headlight */}
              <circle cx="24" cy="0" r="2.2" fill="#F6B21A" />

              {/* Wheels */}
              <circle cx="-15" cy="7" r="4.5" fill="#1D1A1C" stroke="#FFF8EE" strokeWidth="1.5" />
              <circle cx="14" cy="7" r="4.5" fill="#1D1A1C" stroke="#FFF8EE" strokeWidth="1.5" />

              <animateMotion
                dur="8.5s"
                begin="0.6s"
                repeatCount="indefinite"
                rotate="auto"
              >
                <mpath href={`#${roadId}`} />
              </animateMotion>
            </g>
          )}
        </svg>
      </div>
    </section>
  );
}
