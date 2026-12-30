import type { ReactNode } from "react";
import Image from "next/image";
import { Clock3, HeartHandshake, Tag } from "lucide-react";

const POINTS = [
  { Icon: Tag, text: "Free, For sale, or Swap on every listing" },
  { Icon: Clock3, text: "Add a deadline if you need it gone by Friday" },
  { Icon: HeartHandshake, text: "Agree on a pickup and hand it over in person" },
];

/** Split-screen frame for sign in and sign up: pine brand panel + form card. */
export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[calc(100dvh-57px)] bg-paper lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <aside className="relative hidden overflow-hidden bg-pine p-8 text-white lg:flex lg:flex-col lg:justify-between xl:p-12">
        <div className="relative">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[12.5px] font-semibold leading-none text-white">
            <span className="inline-block size-2 rounded-full bg-lime" aria-hidden />
            Baguio, Benguet · Neighborhood board
          </p>
          <h2 className="gl-display mt-6 max-w-[11ch] text-[2.7rem] text-white xl:text-[3.2rem]">
            Good stuff,
            <br />
            <span className="gl-mark">going spare.</span>
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/85">
            A local board for the things you&apos;re done with. Give them away, sell them cheap,
            or swap them with someone nearby.
          </p>
          <ul className="mt-7 flex flex-col gap-3">
            {POINTS.map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-[14.5px] leading-snug text-white/90">
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-lime">
                  <Icon className="size-4" strokeWidth={2.2} aria-hidden />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mt-8 flex items-center gap-3 rounded-[12px] bg-white/10 p-2.5 pr-4">
          <div className="relative size-[56px] shrink-0 overflow-hidden rounded-[8px]">
            <Image src="/photos/sofa.jpg" alt="" fill sizes="56px" className="object-cover" />
          </div>
          <div className="min-w-0">
            <p className="font-heading text-[13.5px] font-extrabold text-white">Emerald velvet sofa</p>
            <p className="mt-0.5 text-[12.5px] text-white/80">Mines View · Free to a good home</p>
          </div>
          <span className="ml-auto shrink-0 rounded-full bg-lime px-2.5 py-1 font-heading text-[12px] font-extrabold text-ink">
            Free
          </span>
        </div>
      </aside>

      <section className="flex items-center justify-center px-4 py-6 sm:px-8 lg:py-8">
        {children}
      </section>
    </div>
  );
}

export function AuthFormSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading form"
      className="gl-panel w-full max-w-[440px] p-5 sm:p-6"
    >
      <div className="h-8 w-48 gl-skeleton rounded-lg bg-line motion-reduce:animate-none" />
      <div className="mt-2.5 h-4 w-full gl-skeleton rounded bg-line motion-reduce:animate-none" />
      <div className="mt-5 flex flex-col gap-3">
        <div className="h-12 gl-skeleton rounded-[8px] bg-line motion-reduce:animate-none" />
        <div className="h-12 gl-skeleton rounded-[8px] bg-line motion-reduce:animate-none" />
        <div className="h-[60px] gl-skeleton rounded-[8px] bg-line motion-reduce:animate-none" />
        <div className="h-12 gl-skeleton rounded-[8px] bg-line motion-reduce:animate-none" />
      </div>
    </div>
  );
}

export const DEMO_HINTS: Record<string, string> = {
  maya: "Default account",
  jonah: "Asking about your stool",
  priya: "Replied about the plates",
};
