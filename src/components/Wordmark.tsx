import { Tag } from "lucide-react";

interface WordmarkProps {
  /** "light" sits on pine surfaces (white text); "dark" sits on white or paper. */
  tone?: "light" | "dark";
  size?: "md" | "lg";
}

/** GreenList wordmark: a lime price-tag tile beside the name in heavy Archivo. */
export function Wordmark({ tone = "dark", size = "md" }: WordmarkProps) {
  const large = size === "lg";
  return (
    <span
      className={`inline-flex items-center ${large ? "gap-2.5" : "gap-2"} ${
        tone === "light" ? "text-white" : "text-pine"
      }`}
    >
      <span
        aria-hidden
        className={`inline-flex shrink-0 items-center justify-center bg-lime text-pine ${
          large ? "size-10 rounded-[10px]" : "size-8 rounded-[8px]"
        }`}
      >
        <Tag className={large ? "size-5" : "size-4"} strokeWidth={2.6} />
      </span>
      <span
        className={`font-heading font-black leading-none tracking-[-0.045em] ${
          large ? "text-[1.7rem]" : "text-[1.4rem]"
        }`}
      >
        GreenList
      </span>
    </span>
  );
}
