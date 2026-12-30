"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart } from "lucide-react";
import { useGreenList } from "@/lib/store";

interface SaveButtonProps {
  listingId: string;
  title: string;
  className?: string;
}

/** Round heart button that sits on the listing photo. Signed-out visitors are sent to sign in. */
export function SaveButton({ listingId, title, className = "" }: SaveButtonProps) {
  const pathname = usePathname();
  const { isSaved, toggleSaved, signedIn } = useGreenList();
  const saved = signedIn && isSaved(listingId);

  const base = `inline-flex size-11 shrink-0 items-center justify-center rounded-full border shadow-[0_1px_3px_rgba(16,35,26,0.2)] backdrop-blur-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine sm:size-10 ${className}`;

  if (!signedIn) {
    return (
      <Link
        href={`/sign-in?next=${encodeURIComponent(pathname)}`}
        aria-label={`Sign in to save ${title}`}
        title="Sign in to save"
        className={`${base} border-line bg-white/95 text-ink hover:border-pine hover:text-pine`}
      >
        <Heart className="size-[18px]" strokeWidth={2.2} aria-hidden />
      </Link>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${title} from saved` : `Save ${title} for later`}
      title={saved ? "Saved" : "Save for later"}
      onClick={() => toggleSaved(listingId)}
      className={`${base} ${
        saved
          ? "border-lime bg-lime text-ink hover:bg-lime-bright"
          : "border-line bg-white/95 text-ink hover:border-pine hover:text-pine"
      }`}
    >
      <Heart
        className="size-[18px]"
        strokeWidth={2.3}
        fill={saved ? "currentColor" : "none"}
        aria-hidden
      />
    </button>
  );
}
