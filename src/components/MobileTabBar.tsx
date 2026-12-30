"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { CircleUserRound, Heart, House, Plus, Search } from "lucide-react";
import { AccountDialog } from "@/components/AccountDialog";
import { useGreenList } from "@/lib/store";

/** Bottom tabs for phones; detail pages swap this for their own sticky action bar. */
const HIDDEN_PREFIXES = ["/sign-in", "/sign-up", "/listing/", "/inbox/", "/post"];

export function MobileTabBar() {
  const pathname = usePathname();
  const router = useRouter();
  const { signedIn, savedIds, ready } = useGreenList();
  const [accountOpen, setAccountOpen] = useState(false);

  if (HIDDEN_PREFIXES.some((prefix) => pathname.startsWith(prefix))) return null;

  const isHome = pathname === "/";
  const isBrowse = pathname.startsWith("/browse");
  const isSaved = pathname.startsWith("/saved");

  const handlePost = () => {
    if (signedIn) router.push("/post");
    else router.push("/sign-in?next=%2Fpost");
  };

  const handleAccount = () => {
    if (signedIn) setAccountOpen(true);
    else router.push("/sign-in");
  };

  const tabClass = (active: boolean) =>
    `flex min-h-12 flex-col items-center justify-center gap-1 rounded-[10px] font-heading text-[11px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine ${
      active ? "text-pine" : "text-ink-soft hover:text-ink"
    }`;

  const pillClass = (active: boolean) =>
    `relative inline-flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
      active ? "bg-lime text-ink" : "text-current"
    }`;

  return (
    <>
      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-16px_rgba(16,35,26,0.35)] backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto grid h-[62px] max-w-lg grid-cols-5 items-center px-2">
          <Link href="/" aria-current={isHome ? "page" : undefined} className={tabClass(isHome)}>
            <span className={pillClass(isHome)}>
              <House className="size-[19px]" strokeWidth={2.3} aria-hidden />
            </span>
            Home
          </Link>
          <Link
            href="/browse"
            aria-current={isBrowse ? "page" : undefined}
            className={tabClass(isBrowse)}
          >
            <span className={pillClass(isBrowse)}>
              <Search className="size-[19px]" strokeWidth={2.5} aria-hidden />
            </span>
            Browse
          </Link>

          <button
            type="button"
            onClick={handlePost}
            aria-label="Post something"
            className="flex flex-col items-center justify-center gap-0.5 rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
          >
            <span className="-mt-5 inline-flex size-[52px] items-center justify-center rounded-full bg-lime text-ink shadow-[0_6px_16px_-4px_rgba(14,75,54,0.5)] ring-[3px] ring-white">
              <Plus className="size-6" strokeWidth={2.6} aria-hidden />
            </span>
            <span className="font-heading text-[11px] font-bold text-ink">Post</span>
          </button>

          <Link
            href="/saved"
            aria-current={isSaved ? "page" : undefined}
            className={tabClass(isSaved)}
          >
            <span className={pillClass(isSaved)}>
              <Heart className="size-[19px]" strokeWidth={2.3} aria-hidden />
              {ready && signedIn && savedIds.size > 0 ? (
                <span
                  aria-hidden
                  className="absolute right-1.5 top-0.5 size-2.5 rounded-full bg-pine ring-2 ring-white"
                />
              ) : null}
            </span>
            Saved
          </Link>

          <button type="button" onClick={handleAccount} className={tabClass(false)}>
            <span className={pillClass(false)}>
              <CircleUserRound className="size-[19px]" strokeWidth={2.3} aria-hidden />
            </span>
            Account
          </button>
        </div>
      </nav>

      {signedIn ? <AccountDialog isOpen={accountOpen} onOpenChange={setAccountOpen} /> : null}
    </>
  );
}
