import { ArrowLeftRight } from "lucide-react";
import type { DealType } from "@/lib/types";

type TagSize = "sm" | "md" | "lg";

interface DealTagProps {
  dealType: DealType;
  price?: number;
  size?: TagSize;
  className?: string;
}

const SIZE_CLASSES: Record<TagSize, string> = {
  sm: "gap-1 px-2 py-1 text-[11px]",
  md: "gap-1.5 px-2.5 py-1.5 text-[13px]",
  lg: "gap-2 px-3 py-2 text-[17px]",
};

const ICON_SIZES: Record<TagSize, string> = {
  sm: "size-3",
  md: "size-3.5",
  lg: "size-4",
};

export function dealLabel(dealType: DealType, price?: number): string {
  if (dealType === "free") return "Free";
  if (dealType === "sale") return `$${price ?? 0}`;
  return "Swap";
}

/** Shelf-tag style label: every deal type is legible before the photo even loads. */
export function DealTag({ dealType, price, size = "md", className = "" }: DealTagProps) {
  const tone =
    dealType === "free"
      ? "bg-marker text-ink"
      : dealType === "sale"
        ? "bg-ink text-paper"
        : "bg-paper-soft text-ink";

  return (
    <span className={`gl-tag ${SIZE_CLASSES[size]} ${tone} ${className}`}>
      {dealType === "swap" ? (
        <ArrowLeftRight
          className={ICON_SIZES[size]}
          strokeWidth={2.6}
          aria-hidden
        />
      ) : null}
      {dealLabel(dealType, price)}
    </span>
  );
}
