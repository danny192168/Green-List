"use client";

import Link from "next/link";
import { Avatar } from "@astryxdesign/core/Avatar";
import { Button } from "@astryxdesign/core/Button";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import {
  Check,
  ChevronRight,
  Heart,
  LayoutList,
  LogOut,
  MessageCircle,
  RotateCcw,
} from "lucide-react";
import { useGreenList } from "@/lib/store";

interface AccountDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

/** Mobile "You" sheet: who you are, quick links, demo account switching, reset, and sign out. */
export function AccountDialog({ isOpen, onOpenChange }: AccountDialogProps) {
  const {
    currentUser,
    users,
    switchUser,
    signOut,
    resetDemo,
    savedIds,
    unreadCount,
  } = useGreenList();

  const links = [
    {
      href: "/my-listings",
      label: "My listings",
      icon: <LayoutList className="size-[18px] text-pine" aria-hidden />,
      badge: null as string | null,
    },
    {
      href: "/inbox",
      label: "Inbox",
      icon: <MessageCircle className="size-[18px] text-pine" aria-hidden />,
      badge: unreadCount > 0 ? String(unreadCount) : null,
    },
    {
      href: "/saved",
      label: "Saved",
      icon: <Heart className="size-[18px] text-pine" aria-hidden />,
      badge: savedIds.size > 0 ? String(savedIds.size) : null,
    },
  ];

  return (
    <Dialog
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      purpose="info"
      width={440}
      maxHeight="88dvh"
      padding={6}
    >
      <DialogHeader
        title="Your account"
        subtitle="Demo accounts for this mockup"
        onOpenChange={onOpenChange}
      />
      <div className="mt-3.5 flex flex-col gap-3.5">
        <div className="flex items-center gap-3 rounded-[10px] bg-pine-soft p-3">
          <Avatar name={currentUser.name} size="md" />
          <div className="min-w-0">
            <p className="font-heading text-[15px] font-extrabold text-ink">{currentUser.name}</p>
            <p className="text-[12.5px] leading-snug text-ink-soft">
              {currentUser.area}, {currentUser.city} · {currentUser.replyTime}
            </p>
          </div>
        </div>

        <nav aria-label="Your pages" className="flex flex-col overflow-hidden rounded-[10px] border border-line">
          {links.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => onOpenChange(false)}
              className={`flex min-h-12 items-center gap-3 bg-white px-3 text-left transition-colors hover:bg-pine-soft/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-pine ${
                index > 0 ? "border-t border-line" : ""
              }`}
            >
              {link.icon}
              <span className="flex-1 font-heading text-[14px] font-bold text-ink">
                {link.label}
              </span>
              {link.badge ? (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-lime px-1.5 font-heading text-[11px] font-extrabold leading-none text-ink">
                  {link.badge}
                </span>
              ) : null}
              <ChevronRight className="size-4 text-ink-soft" aria-hidden />
            </Link>
          ))}
        </nav>

        <div>
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-ink-soft">
            Switch demo account
          </p>
          <div className="mt-2 flex flex-col gap-1.5">
            {users.map((user) => {
              const active = user.id === currentUser.id;
              return (
                <button
                  key={user.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => switchUser(user.id)}
                  className={`flex min-h-[52px] items-center gap-3 rounded-[10px] border px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine ${
                    active
                      ? "border-pine bg-pine-soft"
                      : "border-line bg-white hover:border-pine hover:bg-pine-soft/60"
                  }`}
                >
                  <Avatar name={user.name} size="sm" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-heading text-[13.5px] font-extrabold leading-tight text-ink">
                      {user.name}
                    </span>
                    <span className="mt-0.5 block truncate text-[12px] leading-snug text-ink-soft">
                      {user.area}, {user.city}
                    </span>
                  </span>
                  {active ? <Check className="size-4 shrink-0 text-pine" aria-hidden /> : null}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-line pt-3.5 sm:flex-row sm:items-center sm:justify-between">
          <Button
            label="Reset demo data"
            variant="ghost"
            size="sm"
            icon={<RotateCcw className="size-4" aria-hidden />}
            onClick={() => {
              resetDemo();
              onOpenChange(false);
            }}
          />
          <Button
            label="Sign out"
            variant="secondary"
            size="sm"
            icon={<LogOut className="size-4" aria-hidden />}
            onClick={() => {
              onOpenChange(false);
              signOut();
            }}
          />
        </div>
      </div>
    </Dialog>
  );
}
