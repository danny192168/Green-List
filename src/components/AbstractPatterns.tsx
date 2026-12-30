/**
 * Mild abstract background patterns for the pine and pine-soft bands.
 * Decorative only: kept low-opacity, static, and out of the text flow.
 */

interface PatternProps {
  className?: string;
}

const CONTOUR_OFFSETS = [0, 26, 52, 78, 104, 130, 156];

/** Topographic / terrace-style contour lines, like hillside steps around Baguio. */
export function PatternContours({ className = "" }: PatternProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        {CONTOUR_OFFSETS.map((offset) => (
          <path
            key={offset}
            d={`M-80 ${140 + offset} C 130 ${72 + offset}, 270 ${172 + offset}, 450 ${118 + offset} S 760 ${34 + offset}, 975 ${96 + offset} S 1180 ${156 + offset}, 1290 ${108 + offset}`}
          />
        ))}
        <path d="M-80 512 C 180 444, 360 528, 590 470 S 980 392, 1290 456" />
        <path d="M-80 538 C 180 470, 360 554, 590 496 S 980 418, 1290 482" />
        <path d="M-80 564 C 180 496, 360 580, 590 522 S 980 444, 1290 508" />
      </g>
    </svg>
  );
}

/** Ripple arcs: one thing passed on and then passed on again. */
export function PatternRipples({ className = "" }: PatternProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      <g stroke="currentColor" strokeWidth="1.2">
        {Array.from({ length: 11 }).map((_, index) => (
          <circle key={`a-${index}`} cx="1060" cy="70" r={46 + index * 48} />
        ))}
        {Array.from({ length: 7 }).map((_, index) => (
          <circle
            key={`b-${index}`}
            cx="70"
            cy="610"
            r={60 + index * 52}
            strokeDasharray={index % 2 === 0 ? "2 10" : undefined}
          />
        ))}
      </g>
      <g fill="currentColor">
        <circle cx="1060" cy="70" r="5" />
        <circle cx="70" cy="610" r="5" />
        <circle cx="640" cy="470" r="3" />
        <circle cx="720" cy="410" r="2.4" />
      </g>
    </svg>
  );
}
