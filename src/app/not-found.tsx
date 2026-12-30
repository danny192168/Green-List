'use client';

import Link from 'next/link';
import { Button } from '@astryxdesign/core/Button';
import { Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-[1360px] flex-col items-center px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="gl-panel flex max-w-lg flex-col items-center gap-3.5 px-6 py-8 text-center sm:px-10 sm:py-9">
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-pine-soft text-pine">
          <Compass className="size-5" aria-hidden />
        </span>
        <h1 className="font-heading text-[1.65rem] font-black leading-[1.05] tracking-[-0.035em] text-ink sm:text-[1.9rem]">
          That page isn&apos;t on the <span className="gl-mark">board</span>
        </h1>
        <p className="max-w-sm text-[14px] leading-relaxed text-ink-soft">
          The link may be old, or the page may have moved. Everything that&apos;s up right now is
          a short walk back.
        </p>
        <Button
          label="Back to the board"
          variant="primary"
          href="/browse"
          as={Link}
          icon={<Compass className="size-4" aria-hidden />}
        />
      </div>
    </main>
  );
}
