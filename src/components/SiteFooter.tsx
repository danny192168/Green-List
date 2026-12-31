"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, RotateCcw } from "lucide-react";
import { Wordmark } from "@/components/Wordmark";
import { useGreenList } from "@/lib/store";
import { SUPPORT_CONFIG } from "@/lib/support";

const AUTH_ROUTES = ["/sign-in", "/sign-up"];

const LINKS = [
  { href: "/browse", label: "Browse" },
  { href: "/browse?sort=ending", label: "Ending soon" },
  { href: "/saved", label: "Saved" },
  { href: "/security", label: "Security" },
];

export function SiteFooter() {
  const pathname = usePathname();
  const { resetDemo, signedIn } = useGreenList();

  // Auth pages and an open chat thread are focused screens with no footer.
  if (AUTH_ROUTES.some((route) => pathname.startsWith(route))) return null;
  if (pathname.startsWith("/inbox/")) return null;

  return (
    <footer className="border-t border-line bg-white pb-[calc(72px+env(safe-area-inset-bottom))] lg:pb-0">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-5 px-4 py-6 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-8 lg:py-7">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <Link
            href="/"
            aria-label="GreenList home"
            className="inline-flex min-h-11 shrink-0 items-center self-start rounded-[8px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
          >
            <Wordmark />
          </Link>
          <p className="max-w-xs text-[13px] leading-snug text-ink-soft">
            A local board for the stuff you&apos;re done with. Front-end mockup with sample
            listings. No real payments or handoffs yet. Baguio, Benguet · 2026
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-1 gap-y-1">
          <nav aria-label="Footer" className="flex flex-wrap items-center">
            {[
              ...LINKS,
              ...(signedIn
                ? [
                    { href: "/my-listings", label: "My listings" },
                    { href: "/inbox", label: "Inbox" },
                  ]
                : [
                    { href: "/sign-in", label: "Sign in" },
                    { href: "/sign-up", label: "Join" },
                  ]),
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center rounded-md px-2.5 font-heading text-[13.5px] font-bold text-pine transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine lg:min-h-9"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={SUPPORT_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 rounded-md px-2.5 font-heading text-[13.5px] font-bold text-pine transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine lg:min-h-9"
            >
              GitHub
              <ExternalLink className="size-3.5" aria-hidden />
            </a>
          </nav>
          <button
            type="button"
            onClick={resetDemo}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line-strong bg-white px-3 font-heading text-[12.5px] font-bold text-pine transition-colors hover:border-pine hover:bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine lg:min-h-9"
          >
            <RotateCcw className="size-3.5" aria-hidden />
            Reset demo
          </button>
        </div>
      </div>
    </footer>
  );
}
