import { useId } from "react";

interface AnimatedRouteMapBgProps {
  className?: string;
}

/**
 * Decorative animated map grid with highway curves, waypoint pins,
 * and a glowing bus symbol gliding along the route path.
 */
export function AnimatedRouteMapBg({ className = "opacity-45" }: AnimatedRouteMapBgProps) {
  const uid = useId().replace(/:/g, "");
  const gridId = `map-grid-${uid}`;
  const glowId = `bus-glow-${uid}`;
  const routeId = `bus-route-${uid}`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 340"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      <defs>
        <pattern id={gridId} width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#F7D9C6" strokeWidth="0.6" strokeOpacity="0.12" />
        </pattern>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F6B21A" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#F39419" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Map grid */}
      <rect width="1440" height="340" fill={`url(#${gridId})`} />

      {/* Secondary topographic / highway curves */}
      <path
        d="M -60 95 C 240 20, 480 185, 790 85 C 1040 5, 1260 150, 1500 65"
        stroke="#F7D9C6"
        strokeOpacity="0.14"
        strokeWidth="1.2"
      />
      <path
        d="M -40 285 C 280 210, 560 320, 920 220 C 1150 155, 1320 265, 1500 195"
        stroke="#F7D9C6"
        strokeOpacity="0.12"
        strokeWidth="1.2"
      />

      {/* Primary glowing route path */}
      <path
        id={routeId}
        d="M -40 235 C 180 120, 390 270, 670 155 C 910 55, 1140 215, 1480 105"
        stroke="#F39419"
        strokeOpacity="0.45"
        strokeWidth="2.2"
        strokeDasharray="7 7"
      />

      {/* Waypoint map pins */}
      {[
        { x: 210, y: 173 },
        { x: 670, y: 155 },
        { x: 1125, y: 147 },
      ].map((pt, idx) => (
        <g key={idx}>
          <circle cx={pt.x} cy={pt.y} r="9" fill="#F39419" fillOpacity="0.15" />
          <circle cx={pt.x} cy={pt.y} r="3.5" fill="#F6B21A" fillOpacity="0.85" />
        </g>
      ))}

      {/* Animated Bus Symbol moving along the map route */}
      <g>
        <circle cx="0" cy="0" r="22" fill={`url(#${glowId})`} />
        <rect x="-13" y="-8" width="26" height="16" rx="4.5" fill="#F6B21A" stroke="#1D1A1C" strokeWidth="1.5" />
        <rect x="-9" y="-5" width="5" height="5" rx="1" fill="#1D1A1C" fillOpacity="0.8" />
        <rect x="-2" y="-5" width="5" height="5" rx="1" fill="#1D1A1C" fillOpacity="0.8" />
        <rect x="5" y="-5" width="5" height="6" rx="1.2" fill="#1D1A1C" fillOpacity="0.9" />
        <circle cx="-7" cy="8" r="2.3" fill="#1D1A1C" stroke="#FFF8EE" strokeWidth="1" />
        <circle cx="7" cy="8" r="2.3" fill="#1D1A1C" stroke="#FFF8EE" strokeWidth="1" />
        <animateMotion dur="14s" repeatCount="indefinite" rotate="auto">
          <mpath href={`#${routeId}`} />
        </animateMotion>
      </g>
    </svg>
  );
}
