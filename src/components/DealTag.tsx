import { ArrowLeftRight } from "lucide-react";
import { formatPeso } from "@/lib/display";
import type { DealType } from "@/lib/types";

type TagSize = "sm" | "md" | "lg";

interface DealTagProps {
  dealType: DealType;
  price?: number;
  size?: TagSize;
  className?: string;
}

const SIZE_CLASSES: Record<TagSize, string> = {
  sm: "gap-1 px-2 py-1 text-[12px]",
  md: "gap-1.5 px-2.5 py-1 text-[13.5px]",
  lg: "gap-2 px-3.5 py-2 text-[17px]",
};

const ICON_SIZES: Record<TagSize, string> = {
  sm: "size-3",
  md: "size-3.5",
  lg: "size-4",
};

export function dealLabel(dealType: DealType, price?: number): string {
  if (dealType === "free") return "Free";
  if (dealType === "sale") return formatPeso(price ?? 0);
  return "Swap";
}

/**
 * Pill label for the deal: Free is lime with ink text, For sale is pine with
 * white text, Swap is pine-tint with pine text. Every label carries its words,
 * so color is never the only signal.
 */
export function DealTag({ dealType, price, size = "md", className = "" }: DealTagProps) {
  const tone =
    dealType === "free"
      ? "bg-lime text-ink"
      : dealType === "sale"
        ? "bg-pine text-white"
        : "bg-pine-soft text-pine";

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full font-heading font-extrabold leading-none tracking-[-0.01em] ${SIZE_CLASSES[size]} ${tone} ${className}`}
    >
      {dealType === "swap" ? (
        <ArrowLeftRight className={ICON_SIZES[size]} strokeWidth={2.6} aria-hidden />
      ) : null}
      {dealLabel(dealType, price)}
    </span>
  );
}
