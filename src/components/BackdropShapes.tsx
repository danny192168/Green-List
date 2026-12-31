/**
 * Big, softly tilted background shapes for the landing bands.
 * Decorative only: low-opacity, static, clipped by the section, and always behind content.
 */

type ShapeVariant = "hero" | "steps" | "preview" | "contribute";

interface BackdropShapesProps {
  variant: ShapeVariant;
}

export function BackdropShapes({ variant }: BackdropShapesProps) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {variant === "hero" && (
        <>
          <svg
            viewBox="0 0 200 200"
            focusable="false"
            className="absolute -right-16 -top-20 h-[300px] w-[300px] rotate-[20deg] text-lime opacity-[0.13] sm:-right-20 sm:-top-28 sm:h-[440px] sm:w-[440px] lg:-right-10 lg:-top-32 lg:h-[540px] lg:w-[540px]"
          >
            <rect x="16" y="16" width="168" height="168" rx="56" fill="currentColor" />
          </svg>
          <svg
            viewBox="0 0 200 200"
            focusable="false"
            className="absolute -bottom-28 -left-24 h-[280px] w-[280px] -rotate-[18deg] text-white opacity-[0.15] sm:-bottom-36 sm:-left-28 sm:h-[420px] sm:w-[420px]"
          >
            <rect
              x="12"
              y="12"
              width="176"
              height="176"
              rx="58"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            />
          </svg>
          <svg
            viewBox="0 0 200 200"
            focusable="false"
            className="absolute bottom-[14%] right-[6%] hidden h-[150px] w-[150px] rotate-[38deg] text-lime opacity-[0.1] lg:block"
          >
            <rect x="20" y="20" width="160" height="160" rx="52" fill="currentColor" />
          </svg>
        </>
      )}

      {variant === "steps" && (
        <>
          <svg
            viewBox="0 0 200 200"
            focusable="false"
            className="absolute -left-24 -top-24 h-[280px] w-[280px] -rotate-[22deg] text-lime opacity-[0.12] sm:-left-24 sm:h-[400px] sm:w-[400px]"
          >
            <rect
              x="12"
              y="12"
              width="176"
              height="176"
              rx="56"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            />
          </svg>
          <svg
            viewBox="0 0 200 200"
            focusable="false"
            className="absolute -bottom-28 -right-20 h-[280px] w-[280px] rotate-[26deg] text-lime opacity-[0.09] sm:-bottom-32 sm:-right-24 sm:h-[440px] sm:w-[440px]"
          >
            <rect x="16" y="16" width="168" height="168" rx="54" fill="currentColor" />
          </svg>
          <svg
            viewBox="0 0 200 200"
            focusable="false"
            className="absolute right-[12%] top-8 hidden h-[130px] w-[130px] rotate-[14deg] text-white opacity-[0.1] lg:block"
          >
            <rect
              x="12"
              y="12"
              width="176"
              height="176"
              rx="56"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            />
          </svg>
        </>
      )}

      {variant === "preview" && (
        <>
          <svg
            viewBox="0 0 200 200"
            focusable="false"
            className="absolute -right-24 top-[6%] h-[300px] w-[300px] rotate-[18deg] text-lime opacity-60 sm:-right-10 sm:top-[10%] sm:h-[420px] sm:w-[420px] lg:right-[2%] lg:h-[520px] lg:w-[520px]"
          >
            <rect x="16" y="16" width="168" height="168" rx="54" fill="currentColor" />
          </svg>
          <svg
            viewBox="0 0 200 200"
            focusable="false"
            className="absolute -left-28 top-[20%] h-[260px] w-[260px] -rotate-[20deg] text-pine opacity-[0.1] sm:-left-24 sm:h-[380px] sm:w-[380px] lg:left-[4%] lg:h-[440px] lg:w-[440px]"
          >
            <rect
              x="12"
              y="12"
              width="176"
              height="176"
              rx="56"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            />
          </svg>
          <svg
            viewBox="0 0 200 200"
            focusable="false"
            className="absolute -bottom-20 left-[6%] h-[220px] w-[220px] rotate-[30deg] text-pine-soft opacity-80 sm:h-[300px] sm:w-[300px]"
          >
            <rect x="18" y="18" width="164" height="164" rx="52" fill="currentColor" />
          </svg>
        </>
      )}

      {variant === "contribute" && (
        <>
          <svg
            viewBox="0 0 200 200"
            focusable="false"
            className="absolute -left-24 -top-24 h-[280px] w-[280px] -rotate-[22deg] text-lime opacity-[0.1] sm:h-[440px] sm:w-[440px]"
          >
            <rect x="16" y="16" width="168" height="168" rx="54" fill="currentColor" />
          </svg>
          <svg
            viewBox="0 0 200 200"
            focusable="false"
            className="absolute -right-28 top-[16%] h-[320px] w-[320px] rotate-[26deg] text-white opacity-[0.13] sm:-right-24 sm:h-[480px] sm:w-[480px]"
          >
            <rect
              x="12"
              y="12"
              width="176"
              height="176"
              rx="58"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            />
          </svg>
          <svg
            viewBox="0 0 200 200"
            focusable="false"
            className="absolute -bottom-24 left-[10%] h-[220px] w-[220px] -rotate-[14deg] text-lime opacity-[0.07] sm:h-[360px] sm:w-[360px]"
          >
            <rect x="20" y="20" width="160" height="160" rx="52" fill="currentColor" />
          </svg>
        </>
      )}
    </div>
  );
}
