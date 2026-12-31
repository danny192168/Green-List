"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ChevronUp,
  EyeOff,
  Lightbulb,
  LogIn,
  Mail,
  Trash2,
  UserRound,
} from "lucide-react";
import { useGreenList } from "@/lib/store";
import { SUPPORT_CONFIG } from "@/lib/support";

interface Suggestion {
  id: string;
  text: string;
  authorId: string;
  authorName: string;
  anonymous: boolean;
  createdAt: number;
  votedBy: string[];
}

const STORAGE_KEY = "greenlist:suggestions:v1";
const MAX_SUGGESTIONS = 40;
const MAX_TEXT = 240;
const RETURN_TO = "/#contribute";
const SIGN_IN_HREF = `/sign-in?next=${encodeURIComponent(RETURN_TO)}`;
const SIGN_UP_HREF = `/sign-up?next=${encodeURIComponent(RETURN_TO)}`;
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

function isSuggestion(value: unknown): value is Suggestion {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Partial<Suggestion>;
  return (
    typeof item.id === "string" &&
    typeof item.text === "string" &&
    typeof item.authorId === "string" &&
    typeof item.authorName === "string" &&
    typeof item.anonymous === "boolean" &&
    typeof item.createdAt === "number" &&
    Array.isArray(item.votedBy) &&
    item.votedBy.every((userId) => typeof userId === "string")
  );
}

function readSuggestions(): Suggestion[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isSuggestion).slice(0, MAX_SUGGESTIONS);
  } catch {
    return [];
  }
}

function authorLabel(suggestion: Suggestion): string {
  return suggestion.anonymous ? "Anonymous neighbor" : suggestion.authorName;
}

function mailtoFor(suggestion: Suggestion): string {
  const subject = "GreenList suggestion";
  const body = `${suggestion.text}\n\n— ${authorLabel(suggestion)}\nSent from GreenList (suggestions)`;
  return `mailto:${SUPPORT_CONFIG.suggestionsEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function openMailClient(href: string) {
  const link = document.createElement("a");
  link.href = href;
  link.rel = "noopener noreferrer";
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  link.remove();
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

function voteWord(count: number): string {
  return count === 1 ? "vote" : "votes";
}

const IDENTITY_BUTTON =
  "inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3.5 font-heading text-[13px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine";

export function SuggestionsBoard() {
  const router = useRouter();
  const { signedIn, currentUser, now } = useGreenList();
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [text, setText] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const textRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    // Suggestions live in localStorage, which only exists after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSuggestions(readSuggestions());
    setLoaded(true);
  }, []);

  const persist = (next: Suggestion[]) => {
    setSuggestions(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage is blocked or full; the list still works for this visit.
    }
  };

  const sorted = [...suggestions].sort(
    (a, b) => b.votedBy.length - a.votedBy.length || b.createdAt - a.createdAt,
  );

  const toggleVote = (id: string) => {
    if (!signedIn) {
      router.push(SIGN_IN_HREF);
      return;
    }
    const next = suggestions.map((item) => {
      if (item.id !== id) return item;
      const voted = item.votedBy.includes(currentUser.id);
      return {
        ...item,
        votedBy: voted
          ? item.votedBy.filter((userId) => userId !== currentUser.id)
          : [...item.votedBy, currentUser.id],
      };
    });
    persist(next);
  };

  const removeSuggestion = (id: string) => {
    persist(suggestions.filter((item) => item.id !== id));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!signedIn) {
      router.push(SIGN_IN_HREF);
      return;
    }
    const trimmed = text.trim();
    if (trimmed.length < 4) {
      setError("Write a few words first.");
      textRef.current?.focus();
      return;
    }
    const suggestion: Suggestion = {
      id: `suggestion-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
      text: trimmed.slice(0, MAX_TEXT),
      authorId: currentUser.id,
      authorName: currentUser.shortName,
      anonymous,
      createdAt: Date.now(),
      votedBy: [],
    };
    persist([suggestion, ...suggestions].slice(0, MAX_SUGGESTIONS));
    setText("");
    setError(null);
    openMailClient(mailtoFor(suggestion));
    const message = "Posted here. Opening your email app so it reaches the team too.";
    setNotice(message);
    window.setTimeout(() => {
      setNotice((current) => (current === message ? null : current));
    }, 6500);
  };

  return (
    <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-7">
      {/* Form / sign-in gate */}
      <div className="gl-panel h-fit p-4 text-ink sm:p-5">
        {signedIn ? (
          <>
            <h4 className="font-heading text-[1.15rem] font-extrabold tracking-[-0.015em] text-ink">
              Post a suggestion
            </h4>
            <p className="mt-1 text-[13.5px] leading-relaxed text-ink-soft">
              What would make GreenList more useful for you? It can be a feature, a fix, or
              something that feels confusing.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-4 flex flex-col gap-3.5">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="suggestion-text"
                    className="font-heading text-[12.5px] font-bold text-ink"
                  >
                    Your suggestion
                  </label>
                  <span className="text-[12px] text-ink-soft">
                    {text.length}/{MAX_TEXT}
                  </span>
                </div>
                <textarea
                  ref={textRef}
                  id="suggestion-text"
                  value={text}
                  onChange={(event) => {
                    setText(event.target.value.slice(0, MAX_TEXT));
                    if (error) setError(null);
                  }}
                  rows={4}
                  maxLength={MAX_TEXT}
                  placeholder="e.g. A way to filter listings by barangay, or a reminder before a deadline ends."
                  aria-invalid={error ? true : undefined}
                  aria-describedby={
                    error ? "suggestion-hint suggestion-error" : "suggestion-hint"
                  }
                  className="mt-1.5 min-h-[116px] w-full resize-y rounded-[8px] border border-line-strong bg-white px-3 py-2.5 text-[14px] leading-relaxed text-ink placeholder:text-ink-soft focus:border-pine focus:outline-none focus:ring-2 focus:ring-pine/25"
                />
                <p id="suggestion-hint" className="mt-1 text-[12.5px] leading-snug text-ink-soft">
                  Posting saves it here for voting and opens your email app with it addressed to
                  the GreenList team.
                </p>
              </div>

              <div>
                <p
                  id="suggestion-identity-label"
                  className="font-heading text-[12.5px] font-bold text-ink"
                >
                  Post as
                </p>
                <div
                  role="group"
                  aria-labelledby="suggestion-identity-label"
                  className="mt-1.5 flex flex-wrap gap-1.5"
                >
                  <button
                    type="button"
                    aria-pressed={!anonymous}
                    onClick={() => setAnonymous(false)}
                    className={`${IDENTITY_BUTTON} ${
                      anonymous
                        ? "border-line-strong bg-white text-ink hover:border-pine hover:bg-pine-soft"
                        : "border-pine bg-pine text-white"
                    }`}
                  >
                    <UserRound className="size-4" strokeWidth={2.4} aria-hidden />
                    {currentUser.shortName}
                  </button>
                  <button
                    type="button"
                    aria-pressed={anonymous}
                    onClick={() => setAnonymous(true)}
                    className={`${IDENTITY_BUTTON} ${
                      anonymous
                        ? "border-pine bg-pine text-white"
                        : "border-line-strong bg-white text-ink hover:border-pine hover:bg-pine-soft"
                    }`}
                  >
                    <EyeOff className="size-4" strokeWidth={2.4} aria-hidden />
                    Anonymous
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[8px] bg-lime px-5 font-heading text-[14px] font-extrabold text-ink shadow-[inset_0_0_0_1px_rgba(14,75,54,0.22)] transition-colors hover:bg-lime-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                >
                  Post suggestion
                  <ArrowRight className="size-4" strokeWidth={2.4} aria-hidden />
                </button>
              </div>

              {notice ? (
                <p role="status" className="text-[12.5px] font-semibold leading-snug text-pine">
                  {notice}
                </p>
              ) : null}
              {error ? (
                <p id="suggestion-error" role="alert" className="text-[12.5px] font-semibold text-coral-ink">
                  {error}
                </p>
              ) : null}
            </form>

            <p className="mt-3 border-t border-line pt-3 text-[12.5px] leading-relaxed text-ink-soft">
              You&apos;re posting as{" "}
              <span className="font-semibold text-ink">
                {anonymous ? "Anonymous neighbor" : currentUser.shortName}
              </span>
              . You can change this before posting.
            </p>
          </>
        ) : (
          <div className="flex flex-col">
            <span className="inline-flex size-11 items-center justify-center rounded-full bg-pine-soft text-pine">
              <LogIn className="size-5" strokeWidth={2.2} aria-hidden />
            </span>
            <h4 className="mt-3 font-heading text-[1.15rem] font-extrabold tracking-[-0.015em] text-ink">
              Sign in to share an idea
            </h4>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-soft">
              Sign in to post a suggestion or upvote ideas you&apos;d like to see. You can post as
              yourself or anonymously.
            </p>
            <Link
              href={SIGN_IN_HREF}
              className="mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-[8px] bg-pine px-4 font-heading text-[14px] font-extrabold text-white transition-colors hover:bg-pine-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
            >
              Sign in to continue
              <ArrowRight className="size-4" strokeWidth={2.4} aria-hidden />
            </Link>
            <p className="mt-2 text-center text-[13px] text-ink-soft">
              New here?{" "}
              <Link
                href={SIGN_UP_HREF}
                className="inline-flex min-h-11 items-center rounded-md px-1 font-heading font-bold text-pine underline decoration-pine/35 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
              >
                Create an account
              </Link>
            </p>
          </div>
        )}
      </div>

      {/* Suggestions list */}
      <div className="flex min-w-0 flex-col">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h4 className="font-heading text-[1.1rem] font-extrabold tracking-[-0.015em] text-white">
              Suggestions
            </h4>
            <p className="mt-0.5 text-[13px] leading-snug text-white/70">
              Most upvoted first. One vote per person.
            </p>
          </div>
          {loaded && suggestions.length > 0 ? (
            <span className="rounded-full bg-white/10 px-2.5 py-1 font-heading text-[12px] font-bold leading-none text-white">
              {suggestions.length} {suggestions.length === 1 ? "idea" : "ideas"}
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
              <Lightbulb className="size-5" strokeWidth={2.2} aria-hidden />
            </span>
            <p className="mt-3 font-heading text-[14.5px] font-extrabold text-white">
              No suggestions yet
            </p>
            <p className="mt-1 max-w-xs text-[13px] leading-relaxed text-white/70">
              {signedIn
                ? "Be the first to share one. It only takes a line or two."
                : "Sign in to be the first to share one."}
            </p>
          </div>
        ) : (
          <ul className="mt-3 flex flex-col gap-2.5">
            {sorted.map((suggestion) => {
              const votes = suggestion.votedBy.length;
              const voted = signedIn && suggestion.votedBy.includes(currentUser.id);
              const isOwn = signedIn && suggestion.authorId === currentUser.id;
              const author = authorLabel(suggestion);
              return (
                <li
                  key={suggestion.id}
                  className="rounded-[12px] border border-line bg-white p-3.5 text-ink shadow-card"
                >
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => toggleVote(suggestion.id)}
                      aria-pressed={signedIn ? voted : undefined}
                      aria-label={
                        signedIn
                          ? `${voted ? "Remove your upvote" : "Upvote this suggestion"} by ${author}. ${votes} ${voteWord(votes)}.`
                          : `Sign in to upvote this suggestion by ${author}. ${votes} ${voteWord(votes)}.`
                      }
                      className={`inline-flex min-h-[52px] w-12 shrink-0 flex-col items-center justify-center gap-0.5 rounded-[10px] border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine ${
                        voted
                          ? "border-pine bg-pine text-white hover:bg-pine-deep"
                          : "border-line-strong bg-white text-ink hover:border-pine hover:bg-pine-soft"
                      }`}
                    >
                      <ChevronUp
                        className={`size-4 ${voted ? "text-lime" : "text-pine"}`}
                        strokeWidth={2.8}
                        aria-hidden
                      />
                      <span className="font-heading text-[13px] font-extrabold leading-none">
                        {votes}
                      </span>
                    </button>

                    <div className="min-w-0 flex-1">
                      <p className="text-[14px] leading-relaxed text-ink [overflow-wrap:anywhere]">
                        {suggestion.text}
                      </p>
                      <p className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[12px] leading-snug text-ink-soft">
                        <span className="font-heading font-bold text-pine">{author}</span>
                        {isOwn ? (
                          <span className="rounded-full bg-pine-soft px-2 py-0.5 font-heading text-[11px] font-bold leading-none text-pine">
                            You
                          </span>
                        ) : null}
                        <span>· {relativeTime(suggestion.createdAt, now)}</span>
                      </p>

                      {isOwn ? (
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-1">
                          <a
                            href={mailtoFor(suggestion)}
                            className="inline-flex min-h-11 items-center gap-1.5 rounded-[8px] px-2 font-heading text-[12.5px] font-bold text-pine underline decoration-pine/35 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                          >
                            <Mail className="size-4" strokeWidth={2.2} aria-hidden />
                            Send by email
                          </a>
                          <button
                            type="button"
                            onClick={() => removeSuggestion(suggestion.id)}
                            aria-label="Remove your suggestion"
                            title="Remove your suggestion"
                            className="inline-flex size-11 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-pine-soft hover:text-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                          >
                            <Trash2 className="size-4" aria-hidden />
                          </button>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        <p className="mt-3 text-[12.5px] leading-relaxed text-white/70">
          Suggestions and votes stay in this browser for now. They&apos;ll be shared with everyone
          once GreenList has a real backend.
        </p>
        <p className="mt-1 text-[12.5px] leading-relaxed text-white/70">
          Prefer email? Write to{" "}
          <a
            href={`mailto:${SUPPORT_CONFIG.suggestionsEmail}`}
            className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-lime decoration-2 underline-offset-4 transition-colors hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
          >
            {SUPPORT_CONFIG.suggestionsEmail}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
