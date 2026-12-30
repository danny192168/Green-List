"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Avatar } from "@astryxdesign/core/Avatar";
import { Button } from "@astryxdesign/core/Button";
import { TextInput } from "@astryxdesign/core/TextInput";
import {
  ArrowLeft,
  ArrowLeftRight,
  BadgeDollarSign,
  HandHeart,
  Inbox,
  MessageCircle,
  Search,
  Send,
} from "lucide-react";
import { DealTag } from "@/components/DealTag";
import { formatPeso } from "@/lib/display";
import { threadRole } from "@/lib/messaging";
import { useGreenList } from "@/lib/store";
import { clockTime, sentAgo } from "@/lib/time";
import type { Claim, Listing, Message, MockUser, Thread } from "@/lib/types";

function bubbleTime(ts: number, now: number): string {
  const diff = Math.max(0, now - ts);
  if (diff < 60 * 60 * 1000) return sentAgo(ts, now);
  const a = new Date(ts);
  const b = new Date(now);
  if (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  ) {
    return clockTime(ts);
  }
  return sentAgo(ts, now);
}

function claimForThread(claims: Claim[], thread: Thread): Claim | undefined {
  return claims.find(
    (claim) => claim.listingId === thread.listingId && claim.fromUserId === thread.askerId,
  );
}

function claimTitle(claim: Claim): string {
  if (claim.kind === "offer") {
    return claim.amount != null ? `Offer · ${formatPeso(claim.amount)}` : "Offer";
  }
  if (claim.kind === "swap") return "Swap idea";
  return "Request";
}

function ClaimIcon({ kind }: { kind: Claim["kind"] }) {
  if (kind === "offer") return <BadgeDollarSign className="size-4" aria-hidden />;
  if (kind === "swap") return <ArrowLeftRight className="size-4" aria-hidden />;
  return <HandHeart className="size-4" aria-hidden />;
}

function OpeningCard({ claim, now, isOwn }: { claim: Claim; now: number; isOwn: boolean }) {
  return (
    <div className="flex flex-col gap-1">
      <div className="self-center rounded-full bg-white px-2.5 py-1 font-heading text-[11px] font-bold uppercase tracking-[0.08em] text-ink-soft ring-1 ring-line">
        {isOwn ? "You started this chat" : "Opening message"}
      </div>
      <div className="rounded-[10px] border border-line bg-white px-3.5 py-3 shadow-card">
        <p className="flex items-center gap-2 font-heading text-[13.5px] font-extrabold text-ink">
          <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
            <ClaimIcon kind={claim.kind} />
          </span>
          {claimTitle(claim)}
        </p>
        <div className="mt-2 flex flex-col gap-1 text-[13.5px] leading-relaxed text-ink">
          {claim.swapOffer ? (
            <p>
              <span className="font-heading font-extrabold">Offering:</span> {claim.swapOffer}
            </p>
          ) : null}
          {claim.message ? <p>“{claim.message}”</p> : null}
        </div>
        <p className="mt-1.5 text-[11.5px] text-ink-soft">Sent {sentAgo(claim.createdAt, now)}</p>
      </div>
    </div>
  );
}

function ThreadPane({
  thread,
  listing,
  other,
  isOwnClaim,
  onBack,
}: {
  thread: Thread;
  listing: Listing;
  other: MockUser;
  isOwnClaim: boolean;
  onBack?: () => void;
}) {
  const { now, currentUser, messages, claims, sendMessage, isThreadUnread, markThreadRead, ready, signedIn } =
    useGreenList();
  const [draft, setDraft] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const unread = isThreadUnread(thread.id);

  useEffect(() => {
    if (ready && signedIn && unread) markThreadRead(thread.id);
  }, [ready, signedIn, unread, thread.id, markThreadRead]);

  const threadMessages = useMemo(
    () =>
      messages
        .filter((message) => message.threadId === thread.id)
        .sort((a, b) => a.createdAt - b.createdAt),
    [messages, thread.id],
  );

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [threadMessages.length, thread.id]);

  const claim = claimForThread(claims, thread);

  const submit = (event?: FormEvent<HTMLFormElement>) => {
    event?.preventDefault();
    const body = draft.trim();
    if (!body) return;
    sendMessage(thread.id, body);
    setDraft("");
  };

  const statusLabel =
    listing.status === "pending"
      ? "Pending pickup"
      : listing.status === "given"
        ? "Given"
        : listing.status === "reserved"
          ? "Reserved"
          : "On the board";

  return (
    <section
      aria-label={`Conversation with ${other.name}`}
      className="flex h-[calc(100dvh-57px)] min-w-0 flex-col overflow-hidden bg-white lg:h-[calc(100dvh-92px)] lg:rounded-[12px] lg:border lg:border-line lg:shadow-panel"
    >
      <div className="flex items-center gap-2.5 border-b border-line px-3 py-2.5">
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to inbox"
            className="-ml-1 inline-flex size-11 shrink-0 items-center justify-center rounded-full text-ink transition-colors hover:bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine lg:hidden"
          >
            <ArrowLeft className="size-5" aria-hidden />
          </button>
        ) : null}
        <Avatar name={other.name} size="sm" />
        <div className="min-w-0 flex-1">
          <p className="truncate font-heading text-[14.5px] font-extrabold leading-tight text-ink">
            {other.name}
          </p>
          <p className="truncate text-[12px] leading-snug text-ink-soft">
            {other.area}, {other.city}
          </p>
        </div>
        <span className="hidden shrink-0 text-[12px] text-ink-soft sm:inline">
          {other.replyTime}
        </span>
      </div>

      {/* Listing strip */}
      <Link
        href={`/listing/${listing.id}`}
        className="flex items-center gap-2.5 border-b border-line bg-pine-soft/60 px-3 py-2 transition-colors hover:bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-pine"
      >
        <span className="relative size-10 shrink-0 overflow-hidden rounded-[8px] bg-pine-soft">
          <Image src={listing.photos[0].src} alt="" fill unoptimized={listing.photos[0].src.startsWith('data:')} sizes="40px" className="object-cover" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-heading text-[13px] font-extrabold leading-tight text-ink">
            {listing.title}
          </span>
          <span className="mt-0.5 block truncate text-[11.5px] leading-snug text-ink-soft">
            {listing.area}, {listing.city} · {statusLabel}
          </span>
        </span>
        <DealTag dealType={listing.dealType} price={listing.price} size="sm" />
      </Link>

      {/* Messages */}
      <div className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto bg-paper px-3 py-3">
        {claim ? <OpeningCard claim={claim} now={now} isOwn={isOwnClaim} /> : null}

        {threadMessages.length === 0 ? (
          <p className="mx-auto mt-2 max-w-xs rounded-[10px] bg-white px-3.5 py-2.5 text-center text-[13px] leading-relaxed text-ink-soft ring-1 ring-line">
            {isOwnClaim
              ? `Say hi to ${other.shortName} and sort out a pickup that works for you both.`
              : `No messages yet. Reply to ${other.shortName} to get the handoff sorted.`}
          </p>
        ) : (
          <ul className="flex flex-col gap-2.5">
            {threadMessages.map((message: Message) => {
              const own = message.senderId === currentUser.id;
              return (
                <li key={message.id} className={`flex flex-col ${own ? "items-end" : "items-start"}`}>
                  <p
                    className={`max-w-[86%] whitespace-pre-line break-words px-3 py-2 text-[14px] leading-snug sm:max-w-[75%] ${
                      own
                        ? "rounded-[12px] rounded-br-[4px] bg-pine text-white"
                        : "rounded-[12px] rounded-bl-[4px] border border-line bg-white text-ink"
                    }`}
                  >
                    <span className="sr-only">{own ? "You said: " : `${other.shortName} said: `}</span>
                    {message.body}
                  </p>
                  <span className="mt-0.5 px-1 text-[11px] text-ink-soft">
                    {bubbleTime(message.createdAt, now)}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
        <div ref={endRef} />
      </div>

      {/* Composer */}
      <form onSubmit={submit} className="border-t border-line bg-white px-4 py-2.5">
        <div className="flex items-end gap-2">
          <TextInput
            label={`Message ${other.shortName}`}
            isLabelHidden
            size="lg"
            value={draft}
            onChange={setDraft}
            placeholder={`Message ${other.shortName}…`}
            autoComplete="off"
            onEnter={() => submit()}
            containerClassName="min-w-0 flex-1"
          />
          <Button
            type="submit"
            label="Send"
            variant="primary"
            size="lg"
            icon={<Send className="size-4" aria-hidden />}
            isDisabled={!draft.trim()}
            className="shrink-0"
          />
        </div>
        <p className="mt-1.5 px-0.5 text-[12px] leading-snug text-ink-soft">
          Press Enter to send. Arrange a pickup spot and settle up in person.
        </p>
      </form>
    </section>
  );
}

function ConversationRow({
  thread,
  listing,
  other,
  active,
}: {
  thread: Thread;
  listing: Listing;
  other: MockUser;
  active: boolean;
}) {
  const { now, messages, claims, isThreadUnread } = useGreenList();
  const unread = isThreadUnread(thread.id);
  const threadMessages = messages.filter((message) => message.threadId === thread.id);
  const lastMessage = threadMessages.reduce<Message | undefined>(
    (latest, message) => (!latest || message.createdAt > latest.createdAt ? message : latest),
    undefined,
  );
  const claim = claimForThread(claims, thread);
  const snippet = lastMessage
    ? `${lastMessage.senderId === other.id ? "" : "You: "}${lastMessage.body}`
    : claim
      ? `${claimTitle(claim)}${claim.message ? ` — “${claim.message}”` : ""}`
      : "No messages yet";

  return (
    <li>
      <Link
        href={`/inbox/${encodeURIComponent(thread.id)}`}
        aria-current={active ? "page" : undefined}
        className={`flex items-start gap-2.5 border-b border-line px-3 py-2.5 transition-colors last:border-b-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-pine ${
          active ? "bg-pine-soft" : "hover:bg-pine-soft/50"
        }`}
      >
        <span className="relative mt-0.5 shrink-0">
          <Avatar name={other.name} size="md" />
          {unread ? (
            <span
              aria-label="Unread"
              className="absolute -right-0.5 -top-0.5 size-3 rounded-full bg-pine ring-2 ring-white"
            />
          ) : null}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline justify-between gap-2">
            <span
              className={`truncate font-heading text-[13.5px] leading-tight ${
                unread ? "font-extrabold text-ink" : "font-bold text-ink"
              }`}
            >
              {other.shortName}
            </span>
            <span className="shrink-0 text-[11px] text-ink-soft">
              {sentAgo(thread.updatedAt, now)}
            </span>
          </span>
          <span className="mt-0.5 block truncate text-[12px] leading-snug text-ink-soft">
            {listing.title}
          </span>
          <span
            className={`mt-1 block truncate text-[12.5px] leading-snug ${
              unread ? "font-semibold text-ink" : "text-ink-soft"
            }`}
          >
            {snippet}
          </span>
        </span>
      </Link>
    </li>
  );
}

export function InboxView({ threadId }: { threadId?: string }) {
  const router = useRouter();
  const {
    ready,
    signedIn,
    currentUser,
    users,
    listings,
    threads,
    claims,
    unreadCount,
  } = useGreenList();

  const list = useMemo(() => {
    if (!ready || !signedIn) return [];
    return threads
      .map((thread) => {
        const listing = listings.find((item) => item.id === thread.listingId);
        if (!listing) return null;
        if (threadRole(thread, currentUser.id, listing) === null) return null;
        const otherId = listing.giverId === currentUser.id ? thread.askerId : listing.giverId;
        const other = users.find((user) => user.id === otherId);
        if (!other) return null;
        return { thread, listing, other };
      })
      .filter((item): item is { thread: Thread; listing: Listing; other: MockUser } => item !== null)
      .sort((a, b) => b.thread.updatedAt - a.thread.updatedAt);
  }, [ready, signedIn, threads, listings, users, currentUser.id]);

  if (!ready) {
    return (
      <main className="mx-auto max-w-[1360px] px-4 py-5 sm:px-6 lg:px-8" aria-busy="true">
        <div className="h-8 w-40 gl-skeleton rounded-lg bg-line motion-reduce:animate-none" />
        <div className="mt-4 grid gap-4 lg:grid-cols-[300px_minmax(0,1fr)]">
          <div className="h-[320px] gl-skeleton rounded-[12px] border border-line bg-white motion-reduce:animate-none" />
          <div className="hidden h-[480px] gl-skeleton rounded-[12px] border border-line bg-white motion-reduce:animate-none lg:block" />
        </div>
      </main>
    );
  }

  if (!signedIn) {
    return (
      <main className="mx-auto max-w-[1360px] px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <div className="gl-panel mx-auto flex max-w-xl flex-col items-center gap-3.5 px-6 py-9 text-center sm:px-10 sm:py-11">
          <span className="inline-flex size-12 items-center justify-center rounded-full bg-pine-soft text-pine">
            <MessageCircle className="size-5" aria-hidden />
          </span>
          <div className="flex flex-col gap-1.5">
            <h1 className="font-heading text-[1.6rem] font-black leading-[1.08] tracking-[-0.035em] text-ink sm:text-[1.85rem]">
              Sign in to see your messages
            </h1>
            <p className="mx-auto max-w-md text-[14px] leading-relaxed text-ink-soft">
              Chats about listings live with your account. Pick a demo account and your
              conversations come right back.
            </p>
          </div>
          <div className="mt-1 flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <Button
              label="Sign in"
              variant="primary"
              size="lg"
              href={`/sign-in?next=${encodeURIComponent(threadId ? `/inbox/${threadId}` : "/inbox")}`}
              as={Link}
              icon={<Search className="size-4" aria-hidden />}
            />
            <Button
              label="Browse the board"
              variant="secondary"
              size="lg"
              href="/browse"
              as={Link}
              className="bg-white"
            />
          </div>
        </div>
      </main>
    );
  }

  const selected = threadId ? list.find((item) => item.thread.id === threadId) : undefined;
  const claim = selected
    ? claimForThread(claims, selected.thread)
    : undefined;
  const isOwnClaim = claim ? claim.fromUserId === currentUser.id : selected?.thread.askerId === currentUser.id;

  let threadPane: ReactNode = null;
  if (selected) {
    threadPane = (
      <ThreadPane
        key={selected.thread.id}
        thread={selected.thread}
        listing={selected.listing}
        other={selected.other}
        isOwnClaim={isOwnClaim}
        onBack={() => router.push("/inbox")}
      />
    );
  } else if (threadId) {
    threadPane = (
      <div className="hidden h-full flex-col items-center justify-center gap-2 p-8 text-center lg:flex">
        <span className="inline-flex size-11 items-center justify-center rounded-full bg-pine-soft text-pine">
          <MessageCircle className="size-5" aria-hidden />
        </span>
        <p className="font-heading text-[15px] font-extrabold text-ink">
          That conversation isn&apos;t here
        </p>
        <p className="max-w-xs text-[13px] leading-relaxed text-ink-soft">
          It may belong to another account, or it was cleared when the demo reset.
        </p>
        <Link
          href="/inbox"
          className="mt-1 inline-flex min-h-10 items-center gap-1.5 rounded-[8px] border border-line-strong bg-white px-3.5 font-heading text-[13px] font-bold text-pine transition-colors hover:border-pine hover:bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Back to inbox
        </Link>
      </div>
    );
  } else {
    threadPane = (
      <div className="hidden h-full flex-col items-center justify-center gap-2.5 p-8 text-center lg:flex">
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-pine-soft text-pine">
          <MessageCircle className="size-5" aria-hidden />
        </span>
        <p className="font-heading text-[16px] font-extrabold text-ink">Pick a conversation</p>
        <p className="max-w-xs text-[13px] leading-relaxed text-ink-soft">
          Choose someone on the left to read their messages and reply about a pickup.
        </p>
      </div>
    );
  }

  // Mobile thread route with an unknown id: show the missing state on its own.
  if (threadId && !selected) {
    return (
      <main className="mx-auto flex max-w-[1360px] flex-col items-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="gl-panel flex max-w-md flex-col items-center gap-3 px-6 py-8 text-center">
          <span className="inline-flex size-11 items-center justify-center rounded-full bg-pine-soft text-pine">
            <MessageCircle className="size-5" aria-hidden />
          </span>
          <h1 className="font-heading text-[1.4rem] font-black tracking-[-0.03em] text-ink">
            That conversation isn&apos;t here
          </h1>
          <p className="text-[13.5px] leading-relaxed text-ink-soft">
            It may belong to another demo account, or it was cleared when the demo reset.
          </p>
          <Button
            label="Back to inbox"
            variant="primary"
            href="/inbox"
            as={Link}
            icon={<ArrowLeft className="size-4" aria-hidden />}
          />
        </div>
      </main>
    );
  }

  return (
    <main
      className={
        threadId
          ? "mx-auto max-w-[1360px] lg:px-8 lg:py-4"
          : "mx-auto max-w-[1360px] px-4 pb-10 pt-4 sm:px-6 lg:px-8 lg:pb-12 lg:pt-5"
      }
    >
      {!threadId ? (
        <div className="mb-3 flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
          <div>
            <h1 className="gl-display text-[1.8rem] text-ink sm:text-[2rem]">
              Your <span className="gl-mark">inbox</span>
            </h1>
            <p className="mt-1 text-[13.5px] leading-relaxed text-ink-soft">
              Chats about listings, one thread per neighbor and pickup.
            </p>
          </div>
          {unreadCount > 0 ? (
            <p className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-pine">
              {unreadCount} unread
            </p>
          ) : null}
        </div>
      ) : (
        <h1 className="sr-only">Conversation</h1>
      )}

      <div className="lg:grid lg:grid-cols-[300px_minmax(0,1fr)] lg:items-start lg:gap-4">
        <section
          aria-label="Conversations"
          className={`${threadId ? "hidden lg:flex" : "flex"} flex-col overflow-hidden rounded-[12px] border border-line bg-white shadow-panel lg:h-[calc(100dvh-92px)] lg:rounded-[12px]`}
        >
          <div className="flex items-center justify-between gap-2 border-b border-line px-3.5 py-2.5">
            <h2 className="font-heading text-[14px] font-extrabold text-ink">Conversations</h2>
            <span className="text-[12px] text-ink-soft">
              {list.length === 0 ? "None yet" : `${list.length} ${list.length === 1 ? "chat" : "chats"}`}
            </span>
          </div>
          {list.length > 0 ? (
            <ul className="min-h-0 flex-1 overflow-y-auto">
              {list.map((item) => (
                <ConversationRow
                  key={item.thread.id}
                  thread={item.thread}
                  listing={item.listing}
                  other={item.other}
                  active={item.thread.id === threadId}
                />
              ))}
            </ul>
          ) : (
            <div className="flex flex-col items-center gap-2.5 px-5 py-9 text-center">
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-pine-soft text-pine">
                <Inbox className="size-5" aria-hidden />
              </span>
              <p className="font-heading text-[14.5px] font-extrabold text-ink">No chats yet</p>
              <p className="text-[13px] leading-relaxed text-ink-soft">
                Ask about something on the board, or message a giver, and the conversation lands
                here.
              </p>
              <Button
                label="Browse the board"
                variant="secondary"
                href="/browse"
                as={Link}
                className="mt-1 bg-white"
              />
            </div>
          )}
        </section>

        <div className={`${threadId ? "block" : "hidden lg:block"} min-w-0`}>{threadPane}</div>
      </div>
    </main>
  );
}
