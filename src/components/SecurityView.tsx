import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  FileText,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { BackdropShapes } from "@/components/BackdropShapes";
import { SUPPORT_CONFIG } from "@/lib/support";

const CARD =
  "flex flex-col rounded-[12px] border border-line bg-white p-4 text-ink shadow-card sm:p-5";

const LINK_BUTTON =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-[8px] px-4 font-heading text-[13.5px] font-extrabold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine";

const QUIET_LINK =
  "inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line-strong bg-white px-3.5 font-heading text-[13px] font-bold text-pine transition-colors hover:border-pine hover:bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine";

const LIST_ITEM =
  "flex items-start gap-2.5 text-[14px] leading-relaxed text-ink-soft";

function CheckMark() {
  return (
    <span
      aria-hidden
      className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-pine-soft text-pine"
    >
      <svg viewBox="0 0 20 20" className="size-3" fill="none">
        <path
          d="M4.5 10.5l3.5 3.5 7.5-8"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function SecurityView() {
  const { securityEmail, securityAdvisoryUrl, githubUrl } = SUPPORT_CONFIG;

  return (
    <main>
      <section className="relative overflow-hidden bg-pine-deep text-white">
        <BackdropShapes variant="contribute" />
        <div className="relative mx-auto max-w-[1360px] px-4 pb-9 pt-6 sm:px-6 lg:px-8 lg:pb-11 lg:pt-7">
          <Link
            href="/#contribute"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-1 font-heading text-[13px] font-bold text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
          >
            <ArrowLeft className="size-4" strokeWidth={2.4} aria-hidden />
            Back to GreenList
          </Link>
          <div className="mt-3 flex items-start gap-3">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
              <ShieldCheck className="size-5" strokeWidth={2.3} aria-hidden />
            </span>
            <div>
              <h1 className="gl-display text-[2.1rem] leading-[1.03] text-white sm:text-[2.6rem]">
                Responsible <span className="gl-mark">disclosure</span>
              </h1>
              <p className="mt-2.5 max-w-[64ch] text-[15px] leading-relaxed text-white/85">
                GreenList is still an early mockup that runs in the browser. There are no real
                accounts, payments, or server-side user data yet. Even so, if you find a security
                problem in the site or its code, I&apos;d like to hear about it privately so it
                can be fixed before it&apos;s shared.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="report-heading"
        className="mx-auto max-w-[1100px] px-4 py-7 sm:px-6 lg:px-8 lg:py-9"
      >
        <h2
          id="report-heading"
          className="font-heading text-[1.35rem] font-black tracking-[-0.025em] text-ink"
        >
          How to report
        </h2>
        <p className="mt-1 max-w-[68ch] text-[14px] leading-relaxed text-ink-soft">
          Send the details privately using either option. Please don&apos;t open a public GitHub
          issue or post security details on the bug board.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-3.5">
          <article className={CARD}>
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-pine-soft text-pine">
              <Mail className="size-5" strokeWidth={2.2} aria-hidden />
            </span>
            <h3 className="mt-3 font-heading text-[1.05rem] font-extrabold tracking-[-0.01em] text-ink">
              Email
            </h3>
            <p className="mt-1 flex-1 text-[13px] leading-relaxed text-ink-soft">
              Send a message with the details and I&apos;ll reply as soon as I can.
            </p>
            <a
              href={`mailto:${securityEmail}`}
              className={`${LINK_BUTTON} mt-4 bg-lime text-ink hover:bg-lime-bright`}
            >
              <Mail className="size-4" aria-hidden />
              {securityEmail}
            </a>
          </article>

          <article className={CARD}>
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-pine-soft text-pine">
              <ShieldCheck className="size-5" strokeWidth={2.2} aria-hidden />
            </span>
            <h3 className="mt-3 font-heading text-[1.05rem] font-extrabold tracking-[-0.01em] text-ink">
              GitHub private report
            </h3>
            <p className="mt-1 flex-1 text-[13px] leading-relaxed text-ink-soft">
              Open a private vulnerability report on the public repository. Only you and the repo
              owner can see it.
            </p>
            <a
              href={securityAdvisoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${LINK_BUTTON} mt-4 border border-line-strong bg-white text-pine hover:border-pine hover:bg-pine-soft`}
            >
              Report privately on GitHub
              <ExternalLink className="size-4" aria-hidden />
            </a>
          </article>
        </div>

        <div className="mt-7 grid gap-3.5 lg:grid-cols-2">
          <article className={`${CARD} shadow-none`}>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                <FileText className="size-4.5" strokeWidth={2.3} aria-hidden />
              </span>
              <h2 className="font-heading text-[1.15rem] font-extrabold tracking-[-0.015em] text-ink">
                What to include
              </h2>
            </div>
            <ul className="mt-3 flex flex-col gap-2.5">
              <li className={LIST_ITEM}>
                <CheckMark />
                <span>
                  What you found and where, such as a page URL or a file in the repo.
                </span>
              </li>
              <li className={LIST_ITEM}>
                <CheckMark />
                <span>The steps you took to reproduce it, in order.</span>
              </li>
              <li className={LIST_ITEM}>
                <CheckMark />
                <span>What someone could do with it, and how it might affect people.</span>
              </li>
              <li className={LIST_ITEM}>
                <CheckMark />
                <span>
                  Screenshots or a short proof if you have one, plus the browser you used.
                </span>
              </li>
              <li className={LIST_ITEM}>
                <CheckMark />
                <span>
                  The name or handle you&apos;d like to be credited with, or tell me if you&apos;d
                  rather stay anonymous.
                </span>
              </li>
            </ul>
          </article>

          <article className={`${CARD} shadow-none`}>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                <ShieldCheck className="size-4.5" strokeWidth={2.3} aria-hidden />
              </span>
              <h2 className="font-heading text-[1.15rem] font-extrabold tracking-[-0.015em] text-ink">
                Scope and ground rules
              </h2>
            </div>
            <ul className="mt-3 flex flex-col gap-2.5">
              <li className={LIST_ITEM}>
                <CheckMark />
                <span>
                  In scope: the GreenList site and the code in this public repository, including
                  the browser demo and how it handles local data.
                </span>
              </li>
              <li className={LIST_ITEM}>
                <CheckMark />
                <span>
                  Out of scope: third-party services such as GitHub, Buy Me a Coffee, GCash, and
                  GoTyme, plus spam, phishing, social engineering, physical attacks, and anything
                  that disrupts the site or other people.
                </span>
              </li>
              <li className={LIST_ITEM}>
                <CheckMark />
                <span>
                  Test only with your own demo data or a local copy. Don&apos;t access, change, or
                  delete other people&apos;s data or accounts.
                </span>
              </li>
              <li className={LIST_ITEM}>
                <CheckMark />
                <span>
                  If you come across what looks like real user data, stop and report it right
                  away instead of looking further.
                </span>
              </li>
              <li className={LIST_ITEM}>
                <CheckMark />
                <span>
                  Please give me a reasonable chance to fix the issue before sharing it publicly.
                  If you haven&apos;t heard back after a while, send a follow-up.
                </span>
              </li>
            </ul>
          </article>
        </div>

        <article className={`${CARD} mt-3.5 shadow-none`}>
          <h2 className="font-heading text-[1.15rem] font-extrabold tracking-[-0.015em] text-ink">
            What happens next
          </h2>
          <p className="mt-1.5 max-w-[60ch] text-[14px] leading-relaxed text-ink-soft">
            I&apos;ll read your report, reply as soon as I can, and work with you on a fix. I&apos;ll
            ask before sharing any of your details. There is no paid bounty program right now, and
            I won&apos;t pretend otherwise. Good-faith research that follows these rules is always
            welcome, and if you&apos;d like credit, tell me the name or handle to use.
          </p>
        </article>

        <div className="mt-7 flex flex-col gap-3 rounded-[14px] border border-line bg-paper p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13.5px] leading-relaxed text-ink-soft">
            Not a security issue? You can still help a lot.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href="/report-bug" className={QUIET_LINK}>
              Report a bug
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
            <Link href="/#share-an-idea" className={QUIET_LINK}>
              Share an idea
            </Link>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={QUIET_LINK}
            >
              GitHub
              <ExternalLink className="size-3.5" aria-hidden />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
