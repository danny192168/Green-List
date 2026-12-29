'use client';

import Link from 'next/link';
import { Button } from '@astryxdesign/core/Button';
import { Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-[1360px] flex-col items-center px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="gl-sheet flex max-w-lg flex-col items-center gap-4 px-6 py-10 text-center sm:px-10 sm:py-12">
        <span className="inline-flex size-14 items-center justify-center rounded-full border-[1.5px] border-ink bg-marker text-ink">
          <Compass className="size-6" aria-hidden />
        </span>
        <h1 className="font-heading text-[2rem] font-black leading-[1.05] tracking-[-0.035em] text-ink">
          That page isn&apos;t on the <span className="gl-marker">board</span>
        </h1>
        <p className="max-w-sm text-[15px] leading-relaxed text-ink-soft">
          The link may be old, or the page may have moved. Everything that&apos;s up right now is
          a short walk back.
        </p>
        <Button
          label="Back to the board"
          variant="primary"
          href="/"
          as={Link}
          icon={<Compass className="size-4" aria-hidden />}
        />
      </div>
    </main>
  );
}
