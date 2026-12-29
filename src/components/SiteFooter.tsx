'use client';

import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { useGreenList } from "@/lib/store";

export function SiteFooter() {
  const { resetDemo } = useGreenList();

  return (
    <footer className="gl-paper border-t-[1.5px] border-ink">
      <div className="mx-auto grid max-w-[1360px] gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.2fr_1fr_auto] lg:items-end lg:gap-12 lg:px-8 lg:py-12">
        <div className="flex flex-col items-start gap-4">
          <Link
            href="/"
            className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <span className="gl-wordmark text-2xl">GreenList</span>
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-ink-soft">
            A local board for the stuff you&apos;re done with. Give it away, sell it, or
            swap it with someone nearby.
          </p>
        </div>

        <div className="flex flex-col gap-2 text-sm leading-relaxed text-ink-soft">
          <p>
            <span className="font-bold text-ink">Front-end mockup.</span> Listings, people,
            and conversations are sample data for now.
          </p>
          <p>Sample photos from Unsplash. No real payments, addresses, or handoffs.</p>
        </div>

        <div className="flex flex-col items-start gap-2 lg:items-end">
          <button
            type="button"
            onClick={resetDemo}
            className="inline-flex items-center gap-2 rounded-md border-b border-rule-strong pb-0.5 font-heading text-sm font-bold text-ink transition-colors hover:border-ink hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <RotateCcw className="size-3.5" aria-hidden />
            Reset demo data
          </button>
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-ink-soft">
            Portland, OR · 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
