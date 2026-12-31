"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Bug,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  LoaderCircle,
  LogIn,
  ThumbsUp,
  Trash2,
  UserRound,
} from "lucide-react";
import { useGreenList } from "@/lib/store";
import { SUPPORT_CONFIG } from "@/lib/support";

export type FeedbackKind = "idea" | "bug";

interface FeedbackItem {
  id: string;
  kind: FeedbackKind;
  text: string;
  authorId: string;
  authorName: string;
  anonymous: boolean;
  createdAt: number;
  likedBy: string[];
}

const STORAGE_KEY = "greenlist:feedback:v1";
const MAX_ITEMS = 40;
const MAX_TEXT = 240;
const PREVIEW_COUNT = 4;
const PAGE_SIZE = 4;
const MORE_DELAY_MS = 300;
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const COPY: Record<
  FeedbackKind,
  {
    hash: string;
    formTitle: string;
    formIntro: string;
    fieldLabel: string;
    placeholder: string;
    submitLabel: string;
    notice: string;
    listTitle: string;
    countWords: [string, string];
    emptyTitle: string;
    emptySignedIn: string;
    emptySignedOut: string;
    gateTitle: string;
    gateBody: string;
    note: string;
    itemNoun: string;
    itemNounPlural: string;
    listSub: string;
  }
> = {
  idea: {
    hash: "share-an-idea",
    formTitle: "Post a suggestion",
    formIntro:
      "What would make GreenList more useful for you? It can be a feature, a fix, or something that feels confusing.",
    fieldLabel: "Your suggestion",
    placeholder:
      "e.g. A way to filter listings by barangay, or a reminder before a deadline ends.",
    submitLabel: "Post suggestion",
    notice: "Posted. Your suggestion is on the board below.",
    listTitle: "Suggestions",
    countWords: ["idea", "ideas"],
    emptyTitle: "No suggestions yet",
    emptySignedIn: "Be the first to share one. It only takes a line or two.",
    emptySignedOut: "Sign in to be the first to share one.",
    gateTitle: "Sign in to share an idea",
    gateBody:
      "Sign in to post a suggestion or like ideas you'd like to see. You can post anonymously.",
    note: "Suggestions and likes stay in this browser for now. They'll be shared with everyone once GreenList has a real backend.",
    itemNoun: "suggestion",
    itemNounPlural: "suggestions",
    listSub: "Most liked first. One like per person.",
  },
  bug: {
    hash: "report-a-bug",
    formTitle: "New bug report",
    formIntro:
      "Something broken, confusing, or just not working? Describe what happened and what you were trying to do.",
    fieldLabel: "What went wrong?",
    placeholder: "e.g. The Filters button on Browse doesn't close on my phone.",
    submitLabel: "Post bug report",
    notice: "Posted. Your bug report is on the board below.",
    listTitle: "Reported bugs",
    countWords: ["report", "reports"],
    emptyTitle: "No bug reports yet",
    emptySignedIn: "Found something off? Describe it above so it can be fixed.",
    emptySignedOut: "Sign in to be the first to report a bug.",
    gateTitle: "Sign in to report a bug",
    gateBody:
      "Sign in to report a bug or like reports from other people. You can post anonymously.",
    note: "Bug reports and likes stay in this browser for now. They'll be shared with everyone once GreenList has a real backend.",
    itemNoun: "bug report",
    itemNounPlural: "bug reports",
    listSub: "Most liked first. One like per person.",
  },
};

function isFeedbackItem(value: unknown): value is FeedbackItem {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Partial<FeedbackItem>;
  return (
    typeof item.id === "string" &&
    (item.kind === "idea" || item.kind === "bug") &&
    typeof item.text === "string" &&
    typeof item.authorId === "string" &&
    typeof item.authorName === "string" &&
    typeof item.anonymous === "boolean" &&
    typeof item.createdAt === "number" &&
    Array.isArray(item.likedBy) &&
    item.likedBy.every((userId) => typeof userId === "string")
  );
}

function readFromStorage(): FeedbackItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isFeedbackItem).slice(0, MAX_ITEMS);
  } catch {
    return [];
  }
}

// Both boards (ideas and bugs) share one list, so edits go through a tiny
// module store instead of per-component state that could overwrite each other.
const EMPTY: FeedbackItem[] = [];
let cache: FeedbackItem[] | null = null;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): FeedbackItem[] {
  return cache ?? EMPTY;
}

function getServerSnapshot(): FeedbackItem[] {
  return EMPTY;
}

function loadItems(): FeedbackItem[] {
  if (cache === null) cache = readFromStorage();
  return cache;
}

function writeItems(next: FeedbackItem[]) {
  cache = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage is blocked or full; the list still works for this visit.
  }
  emit();
}

function authorLabel(item: FeedbackItem): string {
  return item.anonymous ? "Anonymous neighbor" : item.authorName;
}

function relativeTime(createdAt: number, now: number): string {
  const minutes = Math.max(0, Math.floor((now - createdAt) / 60000));
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  const date = new Date(createdAt);
  return `${MONTHS[date.getMonth()]} ${date.getDate()}`;
}

function likeWord(count: number): string {
  return count === 1 ? "like" : "likes";
}

interface FeedbackBoardProps {
  kind: FeedbackKind;
  /** Where sign-in should send people back to. Defaults to the landing section anchor. */
  returnTo?: string;
  /** h4 under a section h3 on the landing page; h3 under the page h2 on `/report-bug`. */
  headingLevel?: 3 | 4;
}

export function FeedbackBoard({
  kind,
  returnTo: returnToProp,
  headingLevel = 4,
}: FeedbackBoardProps) {
  const Heading = headingLevel === 3 ? "h3" : "h4";
  const router = useRouter();
  const { signedIn, currentUser, now } = useGreenList();
  const config = COPY[kind];
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [loaded, setLoaded] = useState(false);
  const [text, setText] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [loadedCount, setLoadedCount] = useState(PAGE_SIZE);
  const [loadingMore, setLoadingMore] = useState(false);
  const [scrollTarget, setScrollTarget] = useState<string | null>(null);
  const textRef = useRef<HTMLTextAreaElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLButtonElement>(null);

  const returnTo = returnToProp ?? `/#${config.hash}`;
  const signInHref = `/sign-in?next=${encodeURIComponent(returnTo)}`;
  const signUpHref = `/sign-up?next=${encodeURIComponent(returnTo)}`;

  useEffect(() => {
    // Feedback lives in localStorage, which only exists after mount.
    loadItems();
    emit();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoaded(true);

    const syncFromOtherTabs = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY && event.key !== null) return;
      cache = readFromStorage();
      emit();
    };
    window.addEventListener("storage", syncFromOtherTabs);
    return () => window.removeEventListener("storage", syncFromOtherTabs);
  }, []);

  const visible = items.filter((item) => item.kind === kind);
  const sorted = [...visible].sort(
    (a, b) => b.likedBy.length - a.likedBy.length || b.createdAt - a.createdAt,
  );
  const shown = sorted.slice(0, PREVIEW_COUNT);
  const extra = sorted.slice(PREVIEW_COUNT);
  const moreId = `${kind}-feedback-more`;
  const previewId = `${kind}-feedback-preview`;
  const hasMore = expanded && loadedCount < sorted.length;
  const expandedItems = sorted.slice(0, loadedCount);

  // Feedback is local, so this is a short client-side pause that behaves like a
  // real page load. It can be swapped for a fetch when the backend exists.
  useEffect(() => {
    if (!loadingMore) return;
    const timer = window.setTimeout(() => {
      setLoadedCount((current) => Math.min(sorted.length, current + PAGE_SIZE));
      setLoadingMore(false);
    }, MORE_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [loadingMore, sorted.length]);

  // Fetch the next page when the button at the bottom of the panel comes into view.
  useEffect(() => {
    if (!expanded || !hasMore || loadingMore) return;
    const root = scrollRef.current;
    const sentinel = sentinelRef.current;
    if (!root || !sentinel || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setLoadingMore(true);
      },
      { root, rootMargin: "60px 0px" },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [expanded, hasMore, loadingMore, loadedCount]);

  // Bring a newly posted item into view inside the open panel.
  useEffect(() => {
    if (!expanded || !scrollTarget) return;
    const frame = window.requestAnimationFrame(() => {
      const root = scrollRef.current;
      const node = document.getElementById(`${kind}-feedback-item-${scrollTarget}`);
      if (root && node) {
        const nodeRect = node.getBoundingClientRect();
        const rootRect = root.getBoundingClientRect();
        if (nodeRect.bottom > rootRect.bottom) {
          root.scrollTop += nodeRect.bottom - rootRect.bottom + 16;
        } else if (nodeRect.top < rootRect.top) {
          root.scrollTop -= rootRect.top - nodeRect.top + 16;
        }
      }
      setScrollTarget(null);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [expanded, scrollTarget, loadedCount, kind]);

  const toggleLike = (id: string) => {
    if (!signedIn) {
      router.push(signInHref);
      return;
    }
    const next = loadItems().map((item) => {
      if (item.id !== id) return item;
      const liked = item.likedBy.includes(currentUser.id);
      return {
        ...item,
        likedBy: liked
          ? item.likedBy.filter((userId) => userId !== currentUser.id)
          : [...item.likedBy, currentUser.id],
      };
    });
    writeItems(next);
  };

  const removeItem = (id: string) => {
    writeItems(loadItems().filter((item) => item.id !== id));
  };

  const toggleExpanded = () => {
    if (expanded) {
      setExpanded(false);
      setLoadedCount(PAGE_SIZE);
      setLoadingMore(false);
      setScrollTarget(null);
      return;
    }
    setExpanded(true);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!signedIn) {
      router.push(signInHref);
      return;
    }
    const trimmed = text.trim();
    if (trimmed.length < 4) {
      setError("Write a few words first.");
      textRef.current?.focus();
      return;
    }
    const item: FeedbackItem = {
      id: `${kind}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
      kind,
      text: trimmed.slice(0, MAX_TEXT),
      authorId: currentUser.id,
      authorName: currentUser.shortName,
      anonymous,
      createdAt: Date.now(),
      likedBy: [],
    };
    const nextItems = [item, ...loadItems()].slice(0, MAX_ITEMS);
    writeItems(nextItems);
    const newRank = nextItems
      .filter((entry) => entry.kind === kind)
      .sort((a, b) => b.likedBy.length - a.likedBy.length || b.createdAt - a.createdAt)
      .findIndex((entry) => entry.id === item.id);
    if (newRank >= PREVIEW_COUNT) {
      setExpanded(true);
      setLoadedCount((current) => {
        const needed = Math.ceil((newRank + 1) / PAGE_SIZE) * PAGE_SIZE;
        return Math.max(current, needed);
      });
      setScrollTarget(item.id);
    }
    setText("");
    setError(null);
    setNotice(config.notice);
    window.setTimeout(() => {
      setNotice((current) => (current === config.notice ? null : current));
    }, 6000);
  };

  const renderItem = (item: FeedbackItem) => {
    const likes = item.likedBy.length;
    const liked = signedIn && item.likedBy.includes(currentUser.id);
    const isOwn = signedIn && item.authorId === currentUser.id;
    const author = authorLabel(item);
    return (
      <li
        key={item.id}
        id={`${kind}-feedback-item-${item.id}`}
        className="rounded-[12px] border border-line bg-white p-3.5 text-ink shadow-card"
      >
        <p className="text-[14px] leading-relaxed text-ink [overflow-wrap:anywhere]">
          {item.text}
        </p>
        <div className="mt-2.5 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-2">
          <p className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1 text-[12px] leading-snug text-ink-soft">
            <span className="font-heading font-bold text-pine">{author}</span>
            {isOwn ? (
              <span className="rounded-full bg-pine-soft px-2 py-0.5 font-heading text-[11px] font-bold leading-none text-pine">
                You
              </span>
            ) : null}
            <span>· {relativeTime(item.createdAt, now)}</span>
          </p>

          <div className="flex shrink-0 items-center gap-0.5 self-end">
            {isOwn ? (
              <button
                type="button"
                onClick={() => removeItem(item.id)}
                aria-label={`Remove your ${config.itemNoun}`}
                title={`Remove your ${config.itemNoun}`}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-pine-soft hover:text-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
              >
                <Trash2 className="size-4" aria-hidden />
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => toggleLike(item.id)}
              aria-pressed={signedIn ? liked : undefined}
              aria-label={
                signedIn
                  ? `${liked ? "Unlike" : "Like"} this ${config.itemNoun} by ${author}. ${likes} ${likeWord(likes)}.`
                  : `Sign in to like this ${config.itemNoun} by ${author}. ${likes} ${likeWord(likes)}.`
              }
              className={`inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full border px-2.5 font-heading text-[12.5px] font-bold leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine ${
                liked
                  ? "border-pine bg-pine text-white hover:bg-pine-deep"
                  : "border-line-strong bg-white text-ink hover:border-pine hover:bg-pine-soft"
              }`}
            >
              <ThumbsUp
                className={`size-4 shrink-0 ${liked ? "fill-lime text-lime" : "text-pine"}`}
                strokeWidth={2.3}
                aria-hidden
              />
              <span>{liked ? "Liked" : "Like"}</span>
              <span
                className={`text-[12px] font-extrabold tabular-nums ${
                  liked ? "text-lime" : "text-pine"
                }`}
              >
                {likes}
              </span>
            </button>
          </div>
        </div>
      </li>
    );
  };

  const textId = `${kind}-feedback-text`;
  const hintId = `${kind}-feedback-hint`;
  const errorId = `${kind}-feedback-error`;

  return (
    <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-7">
      {/* Form / sign-in gate */}
      <div className="gl-panel h-fit p-4 text-ink sm:p-5">
        {signedIn ? (
          <>
            <Heading className="font-heading text-[1.15rem] font-extrabold tracking-[-0.015em] text-ink">
              {config.formTitle}
            </Heading>
            <p className="mt-1 text-[13.5px] leading-relaxed text-ink-soft">{config.formIntro}</p>

            <form onSubmit={handleSubmit} noValidate className="mt-4 flex flex-col gap-3.5">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor={textId}
                    className="font-heading text-[12.5px] font-bold text-ink"
                  >
                    {config.fieldLabel}
                  </label>
                  <span className="text-[12px] text-ink-soft">
                    {text.length}/{MAX_TEXT}
                  </span>
                </div>
                <textarea
                  ref={textRef}
                  id={textId}
                  value={text}
                  onChange={(event) => {
                    setText(event.target.value.slice(0, MAX_TEXT));
                    if (error) setError(null);
                  }}
                  rows={4}
                  maxLength={MAX_TEXT}
                  placeholder={config.placeholder}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? `${hintId} ${errorId}` : hintId}
                  className="mt-1.5 min-h-[112px] w-full resize-y rounded-[8px] border border-line-strong bg-white px-3 py-2.5 text-[14px] leading-relaxed text-ink placeholder:text-ink-soft focus:border-pine focus:outline-none focus:ring-2 focus:ring-pine/25"
                />
                <p id={hintId} className="mt-1 text-[12.5px] leading-snug text-ink-soft">
                  Posting saves it on this board in this browser right away.
                </p>
              </div>

              <div className="rounded-[10px] bg-pine-soft px-3 py-2.5">
                <p className="flex items-center gap-2 text-[13px] text-ink-soft">
                  <span
                    aria-hidden
                    className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-pine"
                  >
                    <UserRound className="size-4" strokeWidth={2.4} />
                  </span>
                  <span>
                    Posting as{" "}
                    <span className="font-heading font-extrabold text-ink">
                      {currentUser.shortName}
                    </span>
                  </span>
                </p>
                <label className="mt-2.5 flex min-h-11 cursor-pointer items-start gap-2.5 border-t border-pine/15 pt-2.5">
                  <input
                    type="checkbox"
                    checked={anonymous}
                    onChange={(event) => setAnonymous(event.target.checked)}
                    aria-describedby={`${kind}-anon-hint`}
                    className="mt-0.5 size-6 shrink-0 cursor-pointer accent-pine"
                  />
                  <span>
                    <span className="block font-heading text-[13.5px] font-extrabold leading-tight text-ink">
                      Post anonymously
                    </span>
                    <span
                      id={`${kind}-anon-hint`}
                      className="mt-0.5 block text-[12.5px] leading-snug text-ink-soft"
                    >
                      Your name won&apos;t be shown. It will appear as “Anonymous neighbor”.
                    </span>
                  </span>
                </label>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[8px] bg-lime px-5 font-heading text-[14px] font-extrabold text-ink shadow-[inset_0_0_0_1px_rgba(14,75,54,0.22)] transition-colors hover:bg-lime-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                >
                  {config.submitLabel}
                  <ArrowRight className="size-4" strokeWidth={2.4} aria-hidden />
                </button>
              </div>

              {notice ? (
                <p role="status" className="text-[12.5px] font-semibold leading-snug text-pine">
                  {notice}
                </p>
              ) : null}
              {error ? (
                <p id={errorId} role="alert" className="text-[12.5px] font-semibold text-coral-ink">
                  {error}
                </p>
              ) : null}
            </form>
          </>
        ) : (
          <div className="flex flex-col">
            <span className="inline-flex size-11 items-center justify-center rounded-full bg-pine-soft text-pine">
              <LogIn className="size-5" strokeWidth={2.2} aria-hidden />
            </span>
            <Heading className="mt-3 font-heading text-[1.15rem] font-extrabold tracking-[-0.015em] text-ink">
              {config.gateTitle}
            </Heading>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-soft">{config.gateBody}</p>
            <Link
              href={signInHref}
              className="mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-[8px] bg-pine px-4 font-heading text-[14px] font-extrabold text-white transition-colors hover:bg-pine-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
            >
              Sign in to continue
              <ArrowRight className="size-4" strokeWidth={2.4} aria-hidden />
            </Link>
            <p className="mt-2 text-center text-[13px] text-ink-soft">
              New here?{" "}
              <Link
                href={signUpHref}
                className="inline-flex min-h-11 items-center rounded-md px-1 font-heading font-bold text-pine underline decoration-pine/35 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
              >
                Create an account
              </Link>
            </p>
          </div>
        )}
      </div>

      {/* Board list */}
      <div className="flex min-w-0 flex-col">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <Heading className="font-heading text-[1.1rem] font-extrabold tracking-[-0.015em] text-white">
              {config.listTitle}
            </Heading>
            <p className="mt-0.5 text-[13px] leading-snug text-white/70">{config.listSub}</p>
          </div>
          {loaded && visible.length > 0 ? (
            <span className="rounded-full bg-white/10 px-2.5 py-1 font-heading text-[12px] font-bold leading-none text-white">
              {visible.length} {visible.length === 1 ? config.countWords[0] : config.countWords[1]}
            </span>
          ) : null}
        </div>

        {!loaded ? (
          <div
            aria-hidden
            className="mt-3 h-28 rounded-[12px] border border-white/15 bg-white/[0.06]"
          />
        ) : sorted.length === 0 ? (
          <div className="mt-3 flex flex-1 flex-col items-center justify-center rounded-[12px] border border-dashed border-white/25 px-5 py-9 text-center">
            <span className="inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-lime">
              {kind === "idea" ? (
                <Lightbulb className="size-5" strokeWidth={2.2} aria-hidden />
              ) : (
                <Bug className="size-5" strokeWidth={2.2} aria-hidden />
              )}
            </span>
            <p className="mt-3 font-heading text-[14.5px] font-extrabold text-white">
              {config.emptyTitle}
            </p>
            <p className="mt-1 max-w-xs text-[13px] leading-relaxed text-white/70">
              {signedIn ? config.emptySignedIn : config.emptySignedOut}
            </p>
          </div>
        ) : expanded ? (
          <>
            <div
              ref={scrollRef}
              id={moreId}
              role="region"
              aria-label={`All ${config.itemNounPlural}`}
              tabIndex={0}
              className="mt-3 max-h-[min(440px,60vh)] overflow-y-auto overscroll-contain rounded-[12px] pr-1 [scrollbar-width:thin] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            >
              <ul className="flex flex-col gap-2.5">
                {expandedItems.map(renderItem)}
              </ul>

              {hasMore || loadingMore ? (
                <div className="mt-2.5 flex min-h-14 items-center justify-center">
                  {loadingMore ? (
                    <p
                      role="status"
                      className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-white/80"
                    >
                      <LoaderCircle
                        className="size-4 animate-spin text-lime motion-reduce:animate-none"
                        strokeWidth={2.4}
                        aria-hidden
                      />
                      Loading more {config.itemNounPlural}...
                    </p>
                  ) : (
                    <button
                      ref={sentinelRef}
                      type="button"
                      onClick={() => setLoadingMore(true)}
                      className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 bg-white/[0.07] px-4 font-heading text-[12.5px] font-bold text-white transition-colors hover:border-lime hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                    >
                      Load more {config.itemNounPlural}
                    </button>
                  )}
                </div>
              ) : (
                <p className="mt-2.5 text-center text-[12px] leading-snug text-white/60">
                  That&apos;s everything for now.
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={toggleExpanded}
              aria-expanded={true}
              aria-controls={moreId}
              className="mt-2.5 inline-flex min-h-11 items-center justify-center gap-1.5 self-start rounded-full border border-white/25 bg-white/[0.07] px-4 font-heading text-[13px] font-bold text-white transition-colors hover:border-lime hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            >
              <ChevronUp className="size-4 text-lime" strokeWidth={2.4} aria-hidden />
              Show fewer
            </button>
          </>
        ) : (
          <>
            <ul id={previewId} className="mt-3 flex flex-col gap-2.5">
              {shown.map(renderItem)}
            </ul>

            {extra.length > 0 ? (
              <button
                type="button"
                onClick={toggleExpanded}
                aria-expanded={false}
                aria-controls={previewId}
                className="mt-2.5 inline-flex min-h-11 items-center justify-center gap-1.5 self-start rounded-full border border-white/25 bg-white/[0.07] px-4 font-heading text-[13px] font-bold text-white transition-colors hover:border-lime hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
              >
                <ChevronDown className="size-4 text-lime" strokeWidth={2.4} aria-hidden />
                See {extra.length} more{" "}
                {extra.length === 1 ? config.itemNoun : config.itemNounPlural}
              </button>
            ) : null}
          </>
        )}

        <p className="mt-3 text-[12.5px] leading-relaxed text-white/70">{config.note}</p>
        {kind === "bug" ? (
          <p className="mt-1 text-[12.5px] leading-relaxed text-white/70">
            Prefer GitHub?{" "}
            <a
              href={`${SUPPORT_CONFIG.githubUrl}/issues`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-lime decoration-2 underline-offset-4 transition-colors hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            >
              Open an issue
            </a>
            .
          </p>
        ) : null}
      </div>
    </div>
  );
}
