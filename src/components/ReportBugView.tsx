import Link from "next/link";
import { ArrowLeft, Bug } from "lucide-react";
import { BackdropShapes } from "@/components/BackdropShapes";
import { FeedbackBoard } from "@/components/FeedbackBoard";

export function ReportBugView() {
  return (
    <main>
      <section className="relative overflow-hidden bg-pine-deep text-white">
        <BackdropShapes variant="contribute" />
        <div className="relative mx-auto max-w-[1100px] px-4 pb-10 pt-6 sm:px-6 lg:px-8 lg:pb-14 lg:pt-7">
          <Link
            href="/#contribute"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-1 font-heading text-[13px] font-bold text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
          >
            <ArrowLeft className="size-4" strokeWidth={2.4} aria-hidden />
            Back to GreenList
          </Link>
          <div className="mt-3 flex items-start gap-3">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
              <Bug className="size-5" strokeWidth={2.3} aria-hidden />
            </span>
            <div>
              <h1 className="gl-display text-[2.1rem] leading-[1.03] text-white sm:text-[2.6rem]">
                Report a <span className="gl-mark">bug</span>
              </h1>
              <p className="mt-2.5 max-w-[62ch] text-[15px] leading-relaxed text-white/85">
                Something broken, confusing, or not working the way it should? Describe what
                happened and what you were trying to do. Sign in to post, and you can post
                anonymously.
              </p>
            </div>
          </div>

          <h2 className="sr-only">Bug reports</h2>
          <FeedbackBoard kind="bug" returnTo="/report-bug" headingLevel={3} />

          <p className="mt-5 text-[12.5px] leading-relaxed text-white/65">
            Found a security problem? Please don&apos;t post the details here. Read the{" "}
            <Link
              href="/security"
              className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-lime decoration-2 underline-offset-4 transition-colors hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            >
              responsible disclosure
            </Link>{" "}
            page instead.
          </p>
        </div>
      </section>
    </main>
  );
}
