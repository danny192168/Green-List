"use client";

import { useState } from "react";
import { Check, Coffee, Copy, ExternalLink, Landmark, Smartphone } from "lucide-react";
import { PatternRipples } from "@/components/AbstractPatterns";
import { copyText } from "@/lib/clipboard";
import { SUPPORT_CONFIG } from "@/lib/support";

type CopyKey = "gcash" | "gotyme";

export function SupportSection() {
  const [copied, setCopied] = useState<CopyKey | null>(null);
  const { buyMeACoffee, gcash, gotyme } = SUPPORT_CONFIG;
  const anyPlaceholder =
    buyMeACoffee.isPlaceholder || gcash.isPlaceholder || gotyme.isPlaceholder;

  const copyNumber = async (key: CopyKey, number: string) => {
    const ok = await copyText(number);
    if (!ok) return;
    setCopied(key);
    window.setTimeout(() => {
      setCopied((current) => (current === key ? null : current));
    }, 2200);
  };

  return (
    <section
      id="fund"
      aria-labelledby="fund-heading"
      className="relative scroll-mt-20 overflow-hidden bg-pine text-white"
    >
      <PatternRipples className="text-lime opacity-[0.13]" />
      <div className="relative mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-7 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-10">
          <div>
            <h2
              id="fund-heading"
              className="gl-display text-[2rem] leading-[1.03] text-white sm:text-[2.45rem]"
            >
              Fund the <span className="gl-mark">project</span>
            </h2>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/85">
              GreenList is free to use and built in the open. If the idea feels worth keeping
              around, you can chip in for hosting, a domain, and small printed signs for future
              shelf spots.
            </p>
            <p className="mt-3 max-w-md text-[14px] leading-relaxed text-white/75">
              Supporting is optional. It won&apos;t unlock extra features or change how the board
              works.
            </p>
            {anyPlaceholder ? (
              <p className="mt-4 inline-flex items-start gap-2 rounded-[10px] border border-white/20 bg-white/10 px-3 py-2 text-[12.5px] leading-snug text-white/85">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-lime" aria-hidden />
                Sample details for now. The real links and numbers get swapped in before launch.
              </p>
            ) : null}
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {/* Buy Me a Coffee */}
            <article className="flex flex-col rounded-[12px] border border-white/15 bg-white/[0.07] p-4">
              <div className="flex items-start justify-between gap-2">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                  <Coffee className="size-5" strokeWidth={2.2} aria-hidden />
                </span>
                {buyMeACoffee.isPlaceholder ? (
                  <span className="rounded-full border border-white/25 px-2.5 py-1 font-heading text-[11px] font-bold leading-none text-white/80">
                    Sample
                  </span>
                ) : null}
              </div>
              <h3 className="mt-3 font-heading text-[1.05rem] font-extrabold tracking-[-0.01em] text-white">
                Buy Me a Coffee
              </h3>
              <p className="mt-1 flex-1 text-[13px] leading-relaxed text-white/80">
                A one-off tip for the person keeping the shelf tidy. Opens in a new tab.
              </p>
              {buyMeACoffee.isPlaceholder ? (
                <span className="mt-4 inline-flex min-h-11 items-center justify-center rounded-[8px] border border-dashed border-white/30 px-3 font-heading text-[12.5px] font-bold text-white/70">
                  Link goes here soon
                </span>
              ) : (
                <a
                  href={buyMeACoffee.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-[8px] bg-lime px-3 font-heading text-[13px] font-extrabold text-ink transition-colors hover:bg-lime-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                >
                  Open Buy Me a Coffee
                  <ExternalLink className="size-4" aria-hidden />
                </a>
              )}
            </article>

            {/* GCash */}
            <article className="flex flex-col rounded-[12px] border border-white/15 bg-white/[0.07] p-4">
              <div className="flex items-start justify-between gap-2">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                  <Smartphone className="size-5" strokeWidth={2.2} aria-hidden />
                </span>
                {gcash.isPlaceholder ? (
                  <span className="rounded-full border border-white/25 px-2.5 py-1 font-heading text-[11px] font-bold leading-none text-white/80">
                    Sample
                  </span>
                ) : null}
              </div>
              <h3 className="mt-3 font-heading text-[1.05rem] font-extrabold tracking-[-0.01em] text-white">
                GCash
              </h3>
              <p className="mt-1 text-[13px] leading-relaxed text-white/80">
                Send a tip from your GCash app.
              </p>
              <div className="mt-3 flex-1">
                <p className="font-heading text-[13.5px] font-bold text-white">{gcash.name}</p>
                <p className="mt-0.5 text-[12px] text-white/70">GCash number</p>
                <p className="mt-0.5 font-heading text-[1.1rem] font-black tracking-[0.01em] text-lime">
                  {gcash.number}
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyNumber("gcash", gcash.number)}
                aria-label={
                  copied === "gcash"
                    ? "GCash number copied"
                    : `Copy GCash number ${gcash.number}`
                }
                className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-[8px] border border-white/25 bg-white/10 px-3 font-heading text-[13px] font-bold text-white transition-colors hover:border-lime hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
              >
                {copied === "gcash" ? (
                  <Check className="size-4 text-lime" strokeWidth={2.8} aria-hidden />
                ) : (
                  <Copy className="size-4" aria-hidden />
                )}
                {copied === "gcash" ? "Copied" : "Copy number"}
              </button>
            </article>

            {/* GoTyme */}
            <article className="flex flex-col rounded-[12px] border border-white/15 bg-white/[0.07] p-4">
              <div className="flex items-start justify-between gap-2">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                  <Landmark className="size-5" strokeWidth={2.2} aria-hidden />
                </span>
                {gotyme.isPlaceholder ? (
                  <span className="rounded-full border border-white/25 px-2.5 py-1 font-heading text-[11px] font-bold leading-none text-white/80">
                    Sample
                  </span>
                ) : null}
              </div>
              <h3 className="mt-3 font-heading text-[1.05rem] font-extrabold tracking-[-0.01em] text-white">
                GoTyme
              </h3>
              <p className="mt-1 text-[13px] leading-relaxed text-white/80">
                Bank transfer from your GoTyme app.
              </p>
              <div className="mt-3 flex-1">
                <p className="font-heading text-[13.5px] font-bold text-white">{gotyme.name}</p>
                <p className="mt-0.5 text-[12px] text-white/70">GoTyme account number</p>
                <p className="mt-0.5 font-heading text-[1.1rem] font-black tracking-[0.01em] text-lime">
                  {gotyme.number}
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyNumber("gotyme", gotyme.number)}
                aria-label={
                  copied === "gotyme"
                    ? "GoTyme account number copied"
                    : `Copy GoTyme account number ${gotyme.number}`
                }
                className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-[8px] border border-white/25 bg-white/10 px-3 font-heading text-[13px] font-bold text-white transition-colors hover:border-lime hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
              >
                {copied === "gotyme" ? (
                  <Check className="size-4 text-lime" strokeWidth={2.8} aria-hidden />
                ) : (
                  <Copy className="size-4" aria-hidden />
                )}
                {copied === "gotyme" ? "Copied" : "Copy number"}
              </button>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
