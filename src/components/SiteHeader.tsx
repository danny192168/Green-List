"use client";

import { useState, type FormEvent, type ReactNode, type Ref } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Avatar } from "@astryxdesign/core/Avatar";
import { Button } from "@astryxdesign/core/Button";
import { DropdownMenu, type DropdownMenuOption } from "@astryxdesign/core/DropdownMenu";
import {
  ArrowLeft,
  ChevronDown,
  Compass,
  Heart,
  LayoutList,
  LogOut,
  MessageCircle,
  Plus,
  RotateCcw,
  Search,
} from "lucide-react";
import { Wordmark } from "@/components/Wordmark";
import { useGreenList } from "@/lib/store";

const AUTH_ROUTES = ["/sign-in", "/sign-up"];

function navLinkClass(active: boolean): string {
  return `inline-flex items-center rounded-full px-3 py-2 font-heading text-[14px] font-bold leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime ${
    active ? "bg-white/15 text-white" : "text-white/85 hover:bg-white/10 hover:text-white"
  }`;
}

function iconNavClass(active: boolean): string {
  return `group relative inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime lg:size-9 ${
    active ? "bg-white/15 text-white" : "text-white/85 hover:bg-white/10 hover:text-white"
  }`;
}

function Tip({ children }: { children: ReactNode }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-ink px-2 py-1 font-heading text-[11px] font-bold leading-none text-white opacity-0 shadow-card transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
    >
      {children}
    </span>
  );
}

function CountBadge({ count, className = "" }: { count: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={`absolute inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-lime px-1 font-heading text-[11px] font-extrabold leading-none text-ink ring-2 ring-pine ${className}`}
    >
      {count > 9 ? "9+" : count}
    </span>
  );
}

function DesktopNav({ children }: { children: ReactNode }) {
  return (
    <nav aria-label="Main" className="ml-auto hidden items-center gap-0.5 lg:flex">
      {children}
    </nav>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    ready,
    currentUser,
    users,
    savedIds,
    signedIn,
    unreadCount,
    switchUser,
    signOut,
    resetDemo,
  } = useGreenList();
  const [searchValue, setSearchValue] = useState("");

  const isAuth = AUTH_ROUTES.some((route) => pathname.startsWith(route));
  const isBrowse = pathname === "/browse" || pathname.startsWith("/listing/");
  const isSaved = pathname.startsWith("/saved");
  const isMyListings = pathname.startsWith("/my-listings");
  const isInbox = pathname.startsWith("/inbox");

  // Auth pages get a plain brand bar and no navigation or tab bar.
  if (isAuth) {
    return (
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6 lg:h-[60px] lg:px-8">
          <Link
            href="/"
            aria-label="GreenList home"
            className="inline-flex min-h-11 shrink-0 items-center rounded-[8px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
          >
            <Wordmark />
          </Link>
          <Link
            href="/browse"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 font-heading text-[13.5px] font-bold text-pine transition-colors hover:bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Browse the board
          </Link>
        </div>
      </header>
    );
  }

  const showSavedCount = ready && signedIn && savedIds.size > 0;
  const showUnread = ready && signedIn && unreadCount > 0;

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const q = searchValue.trim();
    router.push(q ? `/browse?q=${encodeURIComponent(q)}` : "/browse");
  };

  const handlePost = () => {
    if (signedIn) router.push("/post");
    else router.push("/sign-in?next=%2Fpost");
  };

  const menuItems: DropdownMenuOption[] = [
    ...users.map((user) => ({
      id: user.id,
      label: <span className="font-heading font-bold">{user.name}</span>,
      description: `${user.id === currentUser.id ? "Current" : "Demo user"} · ${user.area}, ${user.city}`,
      icon: <Avatar name={user.name} size="sm" />,
      onClick: () => switchUser(user.id),
    })),
    { type: "divider" as const },
    {
      id: "reset",
      label: "Reset demo data",
      description: "Restore the original listings, saves, and chats",
      icon: <RotateCcw className="size-4" aria-hidden />,
      onClick: resetDemo,
    },
    { type: "divider" as const },
    {
      id: "sign-out",
      label: "Sign out",
      description: "See the signed-out side of the board",
      icon: <LogOut className="size-4" aria-hidden />,
      onClick: signOut,
    },
  ];

  return (
    <header className="sticky top-0 z-40 bg-pine text-white">
      <div className="mx-auto flex h-14 max-w-[1360px] items-center gap-2 px-4 sm:gap-3 sm:px-6 lg:h-[60px] lg:px-8">
        <Link
          href="/"
          aria-label="GreenList home"
          className="inline-flex min-h-11 shrink-0 items-center rounded-[8px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
        >
          <Wordmark tone="light" />
        </Link>

        <form
          role="search"
          onSubmit={handleSearch}
          className="mx-1 hidden min-w-0 flex-1 md:flex lg:mx-2"
        >
          <div className="relative flex w-full max-w-[400px] items-center">
            <Search
              className="pointer-events-none absolute left-3 size-4 text-ink-soft"
              aria-hidden
            />
            <input
              type="search"
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              aria-label="Search the board"
              placeholder="Search the board — try “lamp”"
              className="h-9 w-full rounded-full border border-transparent bg-white pl-9 pr-3 text-[13.5px] text-ink placeholder:text-ink-soft focus:border-lime focus:outline-none focus:ring-2 focus:ring-lime/70"
            />
          </div>
        </form>

        {signedIn ? (
          <DesktopNav>
            <Link
              href="/browse"
              aria-current={isBrowse ? "page" : undefined}
              aria-label="Browse listings"
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3 font-heading text-[14px] font-bold leading-none text-white/90 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime aria-[current=page]:bg-white/15 aria-[current=page]:text-white"
            >
              <Compass className="size-[18px]" strokeWidth={2.2} aria-hidden />
              Browse
            </Link>
            <Link
              href="/saved"
              aria-current={isSaved ? "page" : undefined}
              aria-label={showSavedCount ? `Saved, ${savedIds.size} items` : "Saved"}
              className={`${iconNavClass(isSaved)}`}
            >
              <Heart className="size-[19px]" strokeWidth={2.2} aria-hidden />
              {showSavedCount ? (
                <CountBadge count={savedIds.size} className="-right-0.5 -top-0.5" />
              ) : null}
              <Tip>Saved</Tip>
            </Link>
            <Link
              href="/my-listings"
              aria-current={isMyListings ? "page" : undefined}
              aria-label="My listings"
              className={`${iconNavClass(isMyListings)}`}
            >
              <LayoutList className="size-[19px]" strokeWidth={2.2} aria-hidden />
              <Tip>My listings</Tip>
            </Link>
            <Link
              href="/inbox"
              aria-current={isInbox ? "page" : undefined}
              aria-label={showUnread ? `Inbox, ${unreadCount} unread` : "Inbox"}
              className={`${iconNavClass(isInbox)}`}
            >
              <MessageCircle className="size-[19px]" strokeWidth={2.2} aria-hidden />
              {showUnread ? <CountBadge count={unreadCount} className="-right-0.5 -top-0.5" /> : null}
              <Tip>Inbox</Tip>
            </Link>
          </DesktopNav>
        ) : (
          <DesktopNav>
            <Link
              href="/browse"
              aria-current={isBrowse ? "page" : undefined}
              className={`${navLinkClass(isBrowse)}`}
            >
              Browse
            </Link>
            <Link
              href="/sign-in"
              className="inline-flex items-center rounded-full px-3 py-2 font-heading text-[14px] font-bold leading-none text-white/90 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            >
              Sign in
            </Link>
            <Link
              href="/sign-up"
              className="inline-flex h-9 items-center rounded-full border border-white/45 px-3.5 font-heading text-[13px] font-bold leading-none text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            >
              Join
            </Link>
          </DesktopNav>
        )}

        {signedIn ? (
          <>
            <Link
              href="/inbox"
              aria-label={showUnread ? `Inbox, ${unreadCount} unread` : "Inbox"}
              className={`${iconNavClass(isInbox)} ml-auto lg:ml-0 lg:hidden`}
            >
              <MessageCircle className="size-[20px]" strokeWidth={2.2} aria-hidden />
              {showUnread ? (
                <CountBadge count={unreadCount} className="-right-0.5 -top-0.5 ring-pine" />
              ) : null}
            </Link>
            <DropdownMenu
              items={menuItems}
              placement="below"
              alignment="end"
              menuWidth={300}
              menuMaxHeight={420}
              header={
                <div className="flex flex-col gap-1 px-3.5 pb-2 pt-3">
                  <p className="font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                    Demo account
                  </p>
                  <p className="text-[12.5px] leading-relaxed text-ink-soft">
                    Switch accounts to see the board from both sides of a handoff.
                  </p>
                </div>
              }
              renderTrigger={(triggerProps) => {
                const { ref, ...rest } = triggerProps;
                return (
                  <button
                    {...rest}
                    ref={ref as Ref<HTMLButtonElement>}
                    type="button"
                    aria-label={`Signed in as ${currentUser.name}. Account and demo switcher`}
                    title={`Signed in as ${currentUser.name}`}
                    className="relative inline-flex h-11 shrink-0 items-center gap-1 rounded-full border border-white/25 bg-white/10 pl-1 pr-1.5 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime aria-expanded:bg-white/20 lg:h-9 lg:pr-2"
                  >
                    <Avatar name={currentUser.name} size="xsm" />
                    <ChevronDown className="size-4 text-white/85" aria-hidden />
                  </button>
                );
              }}
            />
          </>
        ) : null}

        <span className="hidden lg:inline-flex">
          <Button
            label="Post"
            variant="primary"
            icon={<Plus className="size-4" aria-hidden />}
            onClick={handlePost}
            className="shrink-0 focus-visible:outline-lime"
          >
            Post
          </Button>
        </span>

        {!signedIn ? (
          <Link
            href="/sign-in"
            className="ml-auto inline-flex min-h-11 items-center rounded-full px-3 font-heading text-[13.5px] font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime lg:hidden"
          >
            Sign in
          </Link>
        ) : null}
      </div>

    </header>
  );
}
