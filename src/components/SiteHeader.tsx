'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type Ref } from "react";
import { Avatar } from "@astryxdesign/core/Avatar";
import { Button } from "@astryxdesign/core/Button";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { DropdownMenu, type DropdownMenuOption } from "@astryxdesign/core/DropdownMenu";
import { ChevronDown, MapPin, Plus, RotateCcw } from "lucide-react";
import { useGreenList } from "@/lib/store";

function SoonTag({ dense = false }: { dense?: boolean }) {
  return (
    <span
      className={`${dense ? 'ml-0.5 px-1' : 'ml-0.5 px-1.5'} rounded-[4px] border border-rule-strong py-0.5 font-heading text-[11px] font-bold uppercase leading-none tracking-[0.08em] text-ink-soft`}
    >
      soon
    </span>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const { currentUser, users, savedIds, ready, switchUser, resetDemo } = useGreenList();
  const [isPostOpen, setIsPostOpen] = useState(false);

  const isBrowse = pathname === "/" || pathname.startsWith("/listing/");
  const isSaved = pathname === "/saved";

  const menuItems: DropdownMenuOption[] = [
    ...users.map((user) => ({
      id: user.id,
      label: <span className="font-heading font-bold">{user.name}</span>,
      description: `${user.id === currentUser.id ? "Current" : "Demo user"} · ${user.area}`,
      icon: <Avatar name={user.name} size="sm" />,
      onClick: () => switchUser(user.id),
    })),
    { type: "divider" as const },
    {
      id: "reset",
      label: "Reset demo data",
      description: "Restore the original listings and saved items",
      icon: <RotateCcw className="size-4" aria-hidden />,
      onClick: resetDemo,
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b-[1.5px] border-ink bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center gap-3 px-4 sm:px-6 lg:h-[72px] lg:gap-5 lg:px-8">
        <Link
          href="/"
          aria-label="GreenList home"
          className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <span className="gl-wordmark text-[1.65rem] sm:text-[1.8rem]">GreenList</span>
        </Link>

        <span className="ml-1 hidden items-center gap-1.5 border-l border-rule-strong pl-4 font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-ink-soft xl:inline-flex">
          <MapPin className="size-3.5 text-ink" aria-hidden />
          Portland, OR
        </span>

        <nav aria-label="Main" className="ml-auto hidden items-center gap-0.5 lg:flex">
          <Link
            href="/"
            aria-current={isBrowse ? "page" : undefined}
            className={`rounded-md px-3 py-2 font-heading text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              isBrowse ? "gl-underline text-ink" : "text-ink-soft hover:bg-ink/5 hover:text-ink"
            }`}
          >
            Browse
          </Link>
          <Link
            href="/saved"
            aria-current={isSaved ? "page" : undefined}
            className={`inline-flex items-center gap-1 rounded-md px-3 py-2 font-heading text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              isSaved ? "gl-underline text-ink" : "text-ink-soft hover:bg-ink/5 hover:text-ink"
            }`}
          >
            Saved
            {ready && savedIds.size > 0 ? (
              <span className="ml-0.5 inline-flex min-w-5 items-center justify-center rounded-full bg-ink px-1.5 py-0.5 font-heading text-[11px] font-bold leading-none text-paper">
                {savedIds.size}
              </span>
            ) : null}
          </Link>
          <span
            title="Coming in the next slice"
            className="inline-flex cursor-default items-center rounded-md px-3 py-2 font-heading text-sm font-semibold text-ink-soft"
          >
            My listings
            <SoonTag />
          </span>
          <span
            title="Coming in the next slice"
            className="inline-flex cursor-default items-center rounded-md px-3 py-2 font-heading text-sm font-semibold text-ink-soft"
          >
            Inbox
            <SoonTag />
          </span>
        </nav>

        <span className="hidden h-7 w-px bg-rule-strong lg:block" aria-hidden />

        <DropdownMenu
          items={menuItems}
          placement="below"
          alignment="end"
          menuWidth={300}
          header={
            <div className="flex flex-col gap-1">
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                Demo user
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
                aria-label={`Demo user: ${currentUser.name}. Switch user`}
                className="inline-flex h-10 shrink-0 items-center gap-2 rounded-[10px] border-[1.5px] border-ink bg-paper-soft px-1.5 pr-2.5 text-left transition-colors hover:bg-marker focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-expanded:bg-marker sm:gap-2.5 sm:pr-3"
              >
                <Avatar name={currentUser.name} size="sm" />
                <span className="hidden flex-col leading-none sm:flex">
                  <span className="font-heading text-[11px] font-bold uppercase tracking-[0.1em] text-ink-soft">
                    Demo as
                  </span>
                  <span className="mt-0.5 font-heading text-sm font-bold text-ink">
                    {currentUser.shortName}
                  </span>
                </span>
                <ChevronDown className="size-4 text-ink" aria-hidden />
              </button>
            );
          }}
        />

        <Button
          label="Post something"
          variant="primary"
          icon={<Plus className="size-4" aria-hidden />}
          onClick={() => setIsPostOpen(true)}
          className="shrink-0 px-3 sm:px-4"
        >
          <span className="sm:hidden">Post</span>
          <span className="hidden sm:inline">Post something</span>
        </Button>
      </div>

      <nav
        aria-label="Main, compact"
        className="gl-hide-scrollbar flex items-center gap-0.5 overflow-x-auto border-t border-ink/15 px-2.5 py-1.5 sm:px-5 lg:hidden"
      >
        <Link
          href="/"
          aria-current={isBrowse ? "page" : undefined}
          className={`whitespace-nowrap rounded-md px-1.5 py-1.5 font-heading text-[13px] font-bold ${
            isBrowse ? "gl-underline text-ink" : "text-ink-soft"
          }`}
        >
          Browse
        </Link>
        <Link
          href="/saved"
          aria-current={isSaved ? "page" : undefined}
          className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-1.5 py-1.5 font-heading text-[13px] font-bold ${
            isSaved ? "gl-underline text-ink" : "text-ink-soft"
          }`}
        >
          Saved
          {ready && savedIds.size > 0 ? (
            <span className="inline-flex min-w-[18px] items-center justify-center rounded-full bg-ink px-1 py-0.5 font-heading text-[11px] leading-none text-paper">
              {savedIds.size}
            </span>
          ) : null}
        </Link>
        <span className="inline-flex cursor-default items-center whitespace-nowrap px-1.5 py-1.5 font-heading text-[13px] font-semibold text-ink-soft">
          My listings
          <SoonTag dense />
        </span>
        <span className="inline-flex cursor-default items-center whitespace-nowrap px-1.5 py-1.5 font-heading text-[13px] font-semibold text-ink-soft">
          Inbox
          <SoonTag dense />
        </span>
      </nav>

      <Dialog
        isOpen={isPostOpen}
        onOpenChange={setIsPostOpen}
        purpose="info"
        width={480}
        padding={6}
      >
        <DialogHeader
          title="Posting comes next"
          subtitle="This first slice is the browsing side of GreenList."
          onOpenChange={setIsPostOpen}
        />
        <div className="mt-4 flex flex-col gap-4">
          <p className="text-[15px] leading-relaxed text-ink-soft">
            The posting wizard, with its optional end date and time picker, is the next
            slice. For now, have a look around the board and try asking for something.
          </p>
          <div>
            <Button
              label="Back to the board"
              variant="primary"
              onClick={() => setIsPostOpen(false)}
            />
          </div>
        </div>
      </Dialog>
    </header>
  );
}
