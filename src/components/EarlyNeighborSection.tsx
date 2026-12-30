"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Gift,
  HeartHandshake,
  LayoutGrid,
  Lightbulb,
  MapPin,
  Plus,
  Share2,
  Trash2,
  type LucideIcon,
} from "lucide-react";
import { copyText } from "@/lib/clipboard";

type NoteKind = "pass-on" | "idea" | "shelf-spot";

interface LocalNote {
  id: string;
  kind: NoteKind;
  text: string;
  name: string;
  place: string;
  createdAt: number;
}

const STORAGE_KEY = "greenlist:early-notes:v1";
const MAX_NOTES = 30;

const NOTE_KINDS: {
  id: NoteKind;
  label: string;
  hint: string;
  placeholder: string;
  Icon: LucideIcon;
}[] = [
  {
    id: "pass-on",
    label: "Something I'd pass on",
    hint: "What's taking up space that still has life in it?",
    placeholder: "e.g. A set of plates we never use, still in good shape.",
    Icon: Gift,
  },
  {
    id: "idea",
    label: "An idea for GreenList",
    hint: "What would make this useful in your day-to-day?",
    placeholder: "e.g. A way to see only listings in my barangay.",
    Icon: Lightbulb,
  },
  {
    id: "shelf-spot",
    label: "A spot for a shelf",
    hint: "Where could a physical drop-off shelf fit?",
    placeholder: "e.g. A corner of a sari-sari store or the barangay hall.",
    Icon: MapPin,
  },
];

function readNotes(): LocalNote[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is LocalNote =>
          typeof item === "object" &&
          item !== null &&
          typeof (item as LocalNote).id === "string" &&
          typeof (item as LocalNote).text === "string" &&
          typeof (item as LocalNote).createdAt === "number" &&
          NOTE_KINDS.some((kind) => kind.id === (item as LocalNote).kind),
      )
      .slice(0, MAX_NOTES);
  } catch {
    return [];
  }
}

function noteDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString("en-PH", {
    month: "short",
    day: "numeric",
  });
}

const TILE_CLASS =
  "group flex h-full flex-col rounded-[12px] border border-line bg-white p-4 text-left shadow-card transition-[transform,box-shadow,border-color] hover:-translate-y-0.5 hover:border-line-strong hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine motion-reduce:transition-none motion-reduce:hover:translate-y-0";

const FIELD_CLASS =
  "min-h-11 w-full rounded-[8px] border border-line-strong bg-white px-3 text-[14px] text-ink placeholder:text-ink-soft/80 focus:border-pine focus:outline-none focus:ring-2 focus:ring-pine/25";

export function EarlyNeighborSection() {
  const [notes, setNotes] = useState<LocalNote[]>([]);
  const [kind, setKind] = useState<NoteKind>("pass-on");
  const [name, setName] = useState("");
  const [place, setPlace] = useState("");
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [shared, setShared] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    // Notes live in localStorage, which is only available after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNotes(readNotes());
  }, []);

  const persist = (next: LocalNote[]) => {
    setNotes(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage is full or blocked; notes still show for this visit.
    }
  };

  const activeKind = NOTE_KINDS.find((item) => item.id === kind) ?? NOTE_KINDS[0];

  const promptNote = (nextKind: NoteKind) => {
    setKind(nextKind);
    setError(null);
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    formRef.current?.scrollIntoView({
      behavior: smooth ? "smooth" : "auto",
      block: "center",
    });
    window.setTimeout(
      () => textRef.current?.focus({ preventScroll: true }),
      smooth ? 350 : 60,
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = text.trim();
    if (trimmed.length < 4) {
      setError("Write a few words first.");
      textRef.current?.focus();
      return;
    }
    const note: LocalNote = {
      id: `note-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
      kind,
      text: trimmed.slice(0, 240),
      name: name.trim().slice(0, 40) || "Neighbor",
      place: place.trim().slice(0, 60),
      createdAt: Date.now(),
    };
    persist([note, ...notes].slice(0, MAX_NOTES));
    setText("");
    setError(null);
    setNotice("Added to the shelf notes on this device.");
    window.setTimeout(() => setNotice(null), 2600);
  };

  const shareLink = async () => {
    const ok = await copyText(`${window.location.origin}/`);
    if (!ok) return;
    setShared(true);
    window.setTimeout(() => setShared(false), 2200);
  };

  return (
    <section
      id="participate"
      aria-labelledby="participate-heading"
      className="mx-auto max-w-[1360px] scroll-mt-20 px-4 py-10 sm:px-6 lg:px-8 lg:py-14"
    >
      <div className="max-w-2xl">
        <h2
          id="participate-heading"
          className="gl-display text-[2rem] leading-[1.03] text-ink sm:text-[2.45rem]"
        >
          Be an <span className="gl-mark">early neighbor</span>
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
          GreenList is new. The board gets better when people try it, poke holes in it, and add
          their own ideas. Pick whatever fits, or leave a note on the shelf below.
        </p>
      </div>

      <div className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        <Link href="/browse" className={TILE_CLASS}>
          <span className="inline-flex size-10 items-center justify-center rounded-full bg-pine-soft text-pine transition-colors group-hover:bg-lime group-hover:text-ink">
            <LayoutGrid className="size-[18px]" strokeWidth={2.2} aria-hidden />
          </span>
          <h3 className="mt-3 font-heading text-[1.02rem] font-extrabold leading-snug tracking-[-0.015em] text-ink">
            Try the board
          </h3>
          <p className="mt-1 flex-1 text-[13.5px] leading-relaxed text-ink-soft">
            Browse what neighbors have up right now and see how the shelf feels.
          </p>
          <span className="mt-3 inline-flex items-center gap-1.5 font-heading text-[13px] font-extrabold text-pine">
            Open the board
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" strokeWidth={2.4} aria-hidden />
          </span>
        </Link>

        <Link href="/post" className={TILE_CLASS}>
          <span className="inline-flex size-10 items-center justify-center rounded-full bg-pine-soft text-pine transition-colors group-hover:bg-lime group-hover:text-ink">
            <Plus className="size-[18px]" strokeWidth={2.4} aria-hidden />
          </span>
          <h3 className="mt-3 font-heading text-[1.02rem] font-extrabold leading-snug tracking-[-0.015em] text-ink">
            Post your first thing
          </h3>
          <p className="mt-1 flex-1 text-[13.5px] leading-relaxed text-ink-soft">
            Clear one small thing and walk through the posting flow. You can reset the demo
            anytime.
          </p>
          <span className="mt-3 inline-flex items-center gap-1.5 font-heading text-[13px] font-extrabold text-pine">
            Start a listing
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" strokeWidth={2.4} aria-hidden />
          </span>
        </Link>

        <button type="button" onClick={() => promptNote("shelf-spot")} className={TILE_CLASS}>
          <span className="inline-flex size-10 items-center justify-center rounded-full bg-pine-soft text-pine transition-colors group-hover:bg-lime group-hover:text-ink">
            <MapPin className="size-[18px]" strokeWidth={2.2} aria-hidden />
          </span>
          <h3 className="mt-3 font-heading text-[1.02rem] font-extrabold leading-snug tracking-[-0.015em] text-ink">
            Suggest a shelf spot
          </h3>
          <p className="mt-1 flex-1 text-[13.5px] leading-relaxed text-ink-soft">
            Have a corner in mind for a physical shelf? Add it to the notes below.
          </p>
          <span className="mt-3 inline-flex items-center gap-1.5 font-heading text-[13px] font-extrabold text-pine">
            Write a shelf note
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" strokeWidth={2.4} aria-hidden />
          </span>
        </button>

        <button type="button" onClick={shareLink} className={TILE_CLASS}>
          <span className="inline-flex size-10 items-center justify-center rounded-full bg-pine-soft text-pine transition-colors group-hover:bg-lime group-hover:text-ink">
            {shared ? (
              <Check className="size-[18px]" strokeWidth={2.8} aria-hidden />
            ) : (
              <Share2 className="size-[18px]" strokeWidth={2.2} aria-hidden />
            )}
          </span>
          <h3 className="mt-3 font-heading text-[1.02rem] font-extrabold leading-snug tracking-[-0.015em] text-ink">
            Share the idea
          </h3>
          <p className="mt-1 flex-1 text-[13.5px] leading-relaxed text-ink-soft">
            Send GreenList to a neighbor with a shelf-sized pile waiting at home.
          </p>
          <span className="mt-3 inline-flex items-center gap-1.5 font-heading text-[13px] font-extrabold text-pine">
            {shared ? "Link copied" : "Copy the link"}
            {shared ? (
              <Check className="size-4" strokeWidth={2.8} aria-hidden />
            ) : (
              <Share2 className="size-4" strokeWidth={2.4} aria-hidden />
            )}
          </span>
        </button>

        <Link href="#fund" className={TILE_CLASS}>
          <span className="inline-flex size-10 items-center justify-center rounded-full bg-pine-soft text-pine transition-colors group-hover:bg-lime group-hover:text-ink">
            <HeartHandshake className="size-[18px]" strokeWidth={2.2} aria-hidden />
          </span>
          <h3 className="mt-3 font-heading text-[1.02rem] font-extrabold leading-snug tracking-[-0.015em] text-ink">
            Support the project
          </h3>
          <p className="mt-1 flex-1 text-[13.5px] leading-relaxed text-ink-soft">
            Help cover hosting and small printed signs for future shelf spots, if you&apos;d like.
          </p>
          <span className="mt-3 inline-flex items-center gap-1.5 font-heading text-[13px] font-extrabold text-pine">
            See ways to give
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" strokeWidth={2.4} aria-hidden />
          </span>
        </Link>

        <button type="button" onClick={() => promptNote("idea")} className={TILE_CLASS}>
          <span className="inline-flex size-10 items-center justify-center rounded-full bg-pine-soft text-pine transition-colors group-hover:bg-lime group-hover:text-ink">
            <Lightbulb className="size-[18px]" strokeWidth={2.2} aria-hidden />
          </span>
          <h3 className="mt-3 font-heading text-[1.02rem] font-extrabold leading-snug tracking-[-0.015em] text-ink">
            Say what&apos;s confusing
          </h3>
          <p className="mt-1 flex-1 text-[13.5px] leading-relaxed text-ink-soft">
            Early feedback is welcome. Tell us what doesn&apos;t make sense yet or what&apos;s
            missing.
          </p>
          <span className="mt-3 inline-flex items-center gap-1.5 font-heading text-[13px] font-extrabold text-pine">
            Share a note
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" strokeWidth={2.4} aria-hidden />
          </span>
        </button>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-8">
        {/* Local note form */}
        <div ref={formRef} className="gl-panel h-fit scroll-mt-24 p-4 sm:p-5">
          <h3 className="font-heading text-[1.2rem] font-extrabold tracking-[-0.02em] text-ink">
            Leave a note on the shelf
          </h3>
          <p className="mt-1 text-[13.5px] leading-relaxed text-ink-soft">
            What would you pass on, what would you want to find, or where could a physical shelf
            go?
          </p>

          <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3.5" noValidate>
            <div role="group" aria-labelledby="note-kind-label">
              <p id="note-kind-label" className="font-heading text-[12.5px] font-bold text-ink">
                This note is about
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {NOTE_KINDS.map(({ id, label, Icon }) => {
                  const selected = kind === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setKind(id);
                        setError(null);
                      }}
                      className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3 font-heading text-[12.5px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine ${
                        selected
                          ? "border-pine bg-pine text-white"
                          : "border-line-strong bg-white text-ink hover:border-pine hover:bg-pine-soft"
                      }`}
                    >
                      <Icon className="size-3.5" strokeWidth={2.4} aria-hidden />
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="note-name"
                  className="font-heading text-[12.5px] font-bold text-ink"
                >
                  Name <span className="font-sans font-normal text-ink-soft">(optional)</span>
                </label>
                <input
                  id="note-name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  maxLength={40}
                  placeholder="Neighbor"
                  autoComplete="name"
                  className={`mt-1.5 ${FIELD_CLASS}`}
                />
              </div>
              <div>
                <label
                  htmlFor="note-place"
                  className="font-heading text-[12.5px] font-bold text-ink"
                >
                  {kind === "shelf-spot" ? "Where would it go?" : "Your area"}{" "}
                  <span className="font-sans font-normal text-ink-soft">(optional)</span>
                </label>
                <input
                  id="note-place"
                  type="text"
                  value={place}
                  onChange={(event) => setPlace(event.target.value)}
                  maxLength={60}
                  placeholder={
                    kind === "shelf-spot" ? "e.g. near Burnham Park" : "e.g. Trancoville"
                  }
                  className={`mt-1.5 ${FIELD_CLASS}`}
                />
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="note-text"
                  className="font-heading text-[12.5px] font-bold text-ink"
                >
                  Your note
                </label>
                <span className="text-[12px] text-ink-soft">{text.length}/240</span>
              </div>
              <textarea
                ref={textRef}
                id="note-text"
                value={text}
                onChange={(event) => {
                  setText(event.target.value.slice(0, 240));
                  if (error) setError(null);
                }}
                rows={3}
                maxLength={240}
                placeholder={activeKind.placeholder}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? "note-text-hint note-error" : "note-text-hint"}
                className="mt-1.5 min-h-[104px] w-full resize-y rounded-[8px] border border-line-strong bg-white px-3 py-2.5 text-[14px] leading-relaxed text-ink placeholder:text-ink-soft/80 focus:border-pine focus:outline-none focus:ring-2 focus:ring-pine/25"
              />
              <p id="note-text-hint" className="mt-1 text-[12.5px] leading-snug text-ink-soft">
                {activeKind.hint}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[8px] bg-lime px-5 font-heading text-[14px] font-extrabold text-ink shadow-[inset_0_0_0_1px_rgba(14,75,54,0.22)] transition-colors hover:bg-lime-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
              >
                Add to the shelf notes
                <ArrowRight className="size-4" strokeWidth={2.4} aria-hidden />
              </button>
              <p role="status" className="text-[12.5px] font-semibold text-pine">
                {notice}
              </p>
            </div>
            {error ? (
              <p id="note-error" role="alert" className="text-[12.5px] font-semibold text-coral-ink">
                {error}
              </p>
            ) : null}
          </form>

          <p className="mt-3 border-t border-line pt-3 text-[12.5px] leading-relaxed text-ink-soft">
            Notes stay in this browser for now. They aren&apos;t public yet; shared notes can come
            once GreenList has a real backend.
          </p>
        </div>

        {/* Notes wall */}
        <div className="flex flex-col">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h3 className="font-heading text-[1.2rem] font-extrabold tracking-[-0.02em] text-ink">
                Shelf notes
              </h3>
              <p className="mt-0.5 text-[13px] leading-snug text-ink-soft">
                A local wall for ideas, shelf spots, and things worth passing on.
              </p>
            </div>
            {notes.length > 0 ? (
              <span className="rounded-full bg-pine-soft px-2.5 py-1 font-heading text-[12px] font-bold leading-none text-pine">
                {notes.length} saved here
              </span>
            ) : null}
          </div>

          {notes.length === 0 ? (
            <div className="mt-3 flex flex-1 flex-col items-center justify-center rounded-[12px] border border-dashed border-line-strong bg-white/70 px-5 py-9 text-center">
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-pine-soft text-pine">
                <Gift className="size-5" strokeWidth={2.2} aria-hidden />
              </span>
              <p className="mt-3 font-heading text-[14.5px] font-extrabold text-ink">
                The notes shelf is empty
              </p>
              <p className="mt-1 max-w-xs text-[13px] leading-relaxed text-ink-soft">
                Add the first one: a thing you&apos;d pass on, an idea for the board, or a spot for
                a real shelf.
              </p>
            </div>
          ) : (
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {notes.map((note) => {
                const meta = NOTE_KINDS.find((item) => item.id === note.kind) ?? NOTE_KINDS[0];
                const Icon = meta.Icon;
                return (
                  <li
                    key={note.id}
                    className="relative flex flex-col rounded-[10px] border border-line bg-white p-3.5 pr-10 shadow-card"
                  >
                    <div className="flex items-center gap-2">
                      <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-pine-soft text-pine">
                        <Icon className="size-3.5" strokeWidth={2.4} aria-hidden />
                      </span>
                      <span className="font-heading text-[12px] font-bold leading-tight text-pine">
                        {meta.label}
                      </span>
                    </div>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-ink [overflow-wrap:anywhere]">
                      {note.text}
                    </p>
                    <p className="mt-2.5 flex flex-wrap items-center gap-x-1 text-[12px] leading-snug text-ink-soft">
                      <span className="font-semibold text-ink">{note.name}</span>
                      {note.place ? <span>· {note.place}</span> : null}
                      <span>· {noteDate(note.createdAt)}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => persist(notes.filter((item) => item.id !== note.id))}
                      aria-label={`Remove note by ${note.name}`}
                      title="Remove note"
                      className="absolute right-1 top-1 inline-flex size-11 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-pine-soft hover:text-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                    >
                      <Trash2 className="size-4" aria-hidden />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
