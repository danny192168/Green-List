"use client";

import { Heart } from "lucide-react";
import { useGreenList } from "@/lib/store";

interface SaveButtonProps {
  listingId: string;
  title: string;
  className?: string;
}

export function SaveButton({ listingId, title, className = "" }: SaveButtonProps) {
  const { isSaved, toggleSaved } = useGreenList();
  const saved = isSaved(listingId);

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${title} from saved` : `Save ${title} for later`}
      title={saved ? "Saved" : "Save for later"}
      onClick={() => toggleSaved(listingId)}
      className={`inline-flex size-11 shrink-0 items-center justify-center rounded-[8px] border-[1.5px] border-ink shadow-[1.5px_1.5px_0_0_var(--gl-ink)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:size-9 ${
        saved ? "bg-marker text-ink" : "bg-paper-soft text-ink hover:bg-marker"
      } ${className}`}
    >
      <Heart
        className="size-4"
        strokeWidth={2.4}
        fill={saved ? "currentColor" : "none"}
        aria-hidden
      />
    </button>
  );
}
