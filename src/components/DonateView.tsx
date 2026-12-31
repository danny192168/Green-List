"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  HeartHandshake,
  Info,
} from "lucide-react";
import { BackdropShapes } from "@/components/BackdropShapes";
import { copyText } from "@/lib/clipboard";
import { SUPPORT_CONFIG } from "@/lib/support";

type CopyKey = "gcash" | "gotyme";

const CARD =
  "flex flex-col rounded-[12px] border border-line bg-white p-4 text-ink shadow-card sm:p-5";

const SAMPLE_PILL =
  "rounded-full bg-pine-soft px-2.5 py-1 font-heading text-[11px] font-bold leading-none text-pine";

const COPY_BUTTON =
  "mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-[8px] border px-3 font-heading text-[13px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine";

const QUIET_LINK =
  "inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line-strong bg-white px-3.5 font-heading text-[13px] font-bold text-pine transition-colors hover:border-pine hover:bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine";

export function DonateView() {
  const [copied, setCopied] = useState<CopyKey | null>(null);
  const { githubUrl, buyMeACoffee, gcash, gotyme } = SUPPORT_CONFIG;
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
    <main>
      <section className="relative overflow-hidden bg-pine-deep text-white">
        <BackdropShapes variant="contribute" />
        <div className="relative mx-auto max-w-[1360px] px-4 pb-9 pt-6 sm:px-6 lg:px-8 lg:pb-11 lg:pt-7">
          <Link
            href="/#contribute"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-1 font-heading text-[13px] font-bold text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
          >
            <ArrowLeft className="size-4" strokeWidth={2.4} aria-hidden />
            Back to GreenList
          </Link>
          <div className="mt-3 flex items-start gap-3">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
              <HeartHandshake className="size-5" strokeWidth={2.3} aria-hidden />
            </span>
            <div>
              <h1 className="gl-display text-[2.1rem] leading-[1.03] text-white sm:text-[2.6rem]">
                Make a <span className="gl-mark">donation</span>
              </h1>
              <p className="mt-2.5 max-w-[62ch] text-[15px] leading-relaxed text-white/85">
                GreenList is free to use, and it&apos;s built by a really small team. Donations
                help keep the site online and make it bigger — any amount is very much appreciated
                ❤️. Donating is optional.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="donation-methods-heading"
        className="mx-auto max-w-[1100px] px-4 py-7 sm:px-6 lg:px-8 lg:py-9"
      >
        <h2 id="donation-methods-heading" className="sr-only">
          Ways to donate
        </h2>

        <div className="grid gap-3 sm:grid-cols-3 sm:gap-3.5">
          {/* Buy Me a Coffee */}
          <article className={CARD}>
            <div className="flex items-start justify-between gap-2">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-[10px] bg-ink">
                <Image
                  src="/brand/bmc.svg"
                  alt=""
                  width={26}
                  height={26}
                  className="size-[26px]"
                />
              </span>
              {buyMeACoffee.isPlaceholder ? (
                <span className={SAMPLE_PILL}>Sample</span>
              ) : null}
            </div>
            <h3 className="mt-3 font-heading text-[1.05rem] font-extrabold tracking-[-0.01em] text-ink">
              Buy Me a Coffee
            </h3>
            <p className="mt-1 flex-1 text-[13px] leading-relaxed text-ink-soft">
              A one-off tip for the team. Opens in a new tab.
            </p>
            {buyMeACoffee.isPlaceholder ? (
              <span className="mt-4 inline-flex min-h-12 items-center justify-center rounded-[8px] border border-dashed border-line-strong bg-paper px-3 font-heading text-[12.5px] font-bold text-ink-soft">
                Link goes here soon
              </span>
            ) : (
              <a
                href={buyMeACoffee.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-[8px] bg-lime px-3 font-heading text-[13px] font-extrabold text-ink transition-colors hover:bg-lime-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
              >
                Open Buy Me a Coffee
                <ExternalLink className="size-4" aria-hidden />
              </a>
            )}
          </article>

          {/* GCash */}
          <article className={CARD}>
            <div className="flex items-start justify-between gap-2">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-[10px] border border-line bg-white">
                <Image
                  src="/brand/gcash.svg"
                  alt=""
                  width={30}
                  height={30}
                  className="size-[30px]"
                />
              </span>
              {gcash.isPlaceholder ? <span className={SAMPLE_PILL}>Sample</span> : null}
            </div>
            <h3 className="mt-3 font-heading text-[1.05rem] font-extrabold tracking-[-0.01em] text-ink">
              GCash
            </h3>
            <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">
              Send a tip from your GCash app.
            </p>
            <div className="mt-3 flex-1">
              <p className="font-heading text-[13.5px] font-bold text-ink">{gcash.name}</p>
              <p className="mt-0.5 text-[12px] text-ink-soft">GCash number</p>
              <p className="mt-0.5 font-heading text-[1.15rem] font-black tracking-[0.01em] text-pine">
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
              className={`${COPY_BUTTON} ${
                copied === "gcash"
                  ? "border-pine bg-pine text-white"
                  : "border-line-strong bg-white text-ink hover:border-pine hover:bg-pine-soft"
              }`}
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
          <article className={CARD}>
            <div className="flex items-start justify-between gap-2">
              <span className="inline-flex h-12 w-[104px] shrink-0 items-center justify-center rounded-[10px] border border-line bg-white px-2.5">
                <Image
                  src="/brand/gotyme.svg"
                  alt=""
                  width={168}
                  height={42}
                  className="h-[21px] w-auto"
                />
              </span>
              {gotyme.isPlaceholder ? <span className={SAMPLE_PILL}>Sample</span> : null}
            </div>
            <h3 className="mt-3 font-heading text-[1.05rem] font-extrabold tracking-[-0.01em] text-ink">
              GoTyme
            </h3>
            <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">
              Bank transfer from your GoTyme app.
            </p>
            <div className="mt-3 flex-1">
              <p className="font-heading text-[13.5px] font-bold text-ink">{gotyme.name}</p>
              <p className="mt-0.5 text-[12px] text-ink-soft">GoTyme account number</p>
              <p className="mt-0.5 font-heading text-[1.15rem] font-black tracking-[0.01em] text-pine">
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
              className={`${COPY_BUTTON} ${
                copied === "gotyme"
                  ? "border-pine bg-pine text-white"
                  : "border-line-strong bg-white text-ink hover:border-pine hover:bg-pine-soft"
              }`}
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

        <p role="status" className="sr-only">
          {copied === "gcash"
            ? "GCash number copied."
            : copied === "gotyme"
              ? "GoTyme account number copied."
              : ""}
        </p>

        {anyPlaceholder ? (
          <p className="mt-3 flex items-start gap-2 text-[12.5px] leading-relaxed text-ink-soft">
            <Info className="mt-0.5 size-4 shrink-0 text-pine" aria-hidden />
            <span>
              These are sample details for now. The real donation link and numbers will be
              swapped in before launch.
            </span>
          </p>
        ) : null}

        <div className="mt-7 flex flex-col gap-3 rounded-[14px] border border-line bg-paper p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13.5px] leading-relaxed text-ink-soft">
            Not able to donate? You can still help a lot.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href="/#share-an-idea" className={QUIET_LINK}>
              Share an idea
            </Link>
            <Link href="/#report-a-bug" className={QUIET_LINK}>
              Report a bug
            </Link>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={QUIET_LINK}
            >
              GitHub
              <ExternalLink className="size-3.5" aria-hidden />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
