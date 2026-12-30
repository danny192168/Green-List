'use client';

import { useState, type FormEvent } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { Dialog, DialogHeader } from '@astryxdesign/core/Dialog';
import { TextArea } from '@astryxdesign/core/TextArea';
import { TextInput } from '@astryxdesign/core/TextInput';
import { BadgeDollarSign, HandHeart, Info, Send } from 'lucide-react';
import { formatPeso } from '@/lib/display';
import { useGreenList } from '@/lib/store';
import { getTiming, relativeEndPhrase } from '@/lib/time';
import type { ClaimKind, Listing, MockUser } from '@/lib/types';

interface ClaimDialogProps {
  listing: Listing;
  giver: MockUser;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

function kindFor(listing: Listing): ClaimKind {
  if (listing.dealType === 'sale') return 'offer';
  if (listing.dealType === 'swap') return 'swap';
  return 'claim';
}

const COPY: Record<
  ClaimKind,
  { title: string; submit: string; noteLabel: string; notePlaceholder: string; noteHelp: string }
> = {
  claim: {
    title: 'Ask for this',
    submit: 'Send request',
    noteLabel: 'Your note',
    notePlaceholder: 'Hi! I could pick this up tomorrow afternoon — would that work?',
    noteHelp: 'A line about when you could collect it helps them say yes.',
  },
  offer: {
    title: 'Make an offer',
    submit: 'Send offer',
    noteLabel: 'Add a note',
    notePlaceholder: "Hi! I'm free most evenings this week…",
    noteHelp: 'Optional — a quick hello goes a long way.',
  },
  swap: {
    title: 'Offer a swap',
    submit: 'Send swap idea',
    noteLabel: 'Add a note',
    notePlaceholder: "Hi! I have a monstera that's outgrown its pot…",
    noteHelp: 'Optional — say a little about the swap or when you could meet.',
  },
};

export function ClaimDialog({ listing, giver, isOpen, onOpenChange }: ClaimDialogProps) {
  const { now, sendClaim } = useGreenList();
  const kind = kindFor(listing);
  const copy = COPY[kind];
  const timing = getTiming(listing, now);
  const [amount, setAmount] = useState('');
  const [swapOffer, setSwapOffer] = useState('');
  const [message, setMessage] = useState('');
  const [attempted, setAttempted] = useState(false);
  const [openFor, setOpenFor] = useState<string | null>(null);

  // Reset the form when the dialog opens for a listing. Adjusting state during
  // render (rather than in an effect) avoids a flash of the previous entry.
  const activeFor = isOpen ? listing.id : null;
  if (activeFor !== openFor) {
    setOpenFor(activeFor);
    if (activeFor !== null) {
      setAmount(listing.price != null ? String(listing.price) : '');
      setSwapOffer('');
      setMessage('');
      setAttempted(false);
    }
  }

  const amountNumber = Number(amount);
  const amountValid = amount.trim() !== '' && Number.isFinite(amountNumber) && amountNumber > 0;
  const swapValid = swapOffer.trim().length >= 2;
  const messageValid = kind !== 'claim' || message.trim().length >= 2;

  const amountError = attempted && !amountValid ? 'Enter an amount above ₱0.' : null;
  const swapError = attempted && !swapValid ? 'Tell them what you would swap.' : null;
  const messageError =
    attempted && !messageValid ? 'Add a short note so they know who is asking.' : null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);
    if (!amountValid && kind === 'offer') return;
    if (!swapValid && kind === 'swap') return;
    if (!messageValid) return;

    sendClaim({
      listingId: listing.id,
      kind,
      amount: kind === 'offer' ? Math.round(amountNumber) : undefined,
      swapOffer: kind === 'swap' ? swapOffer.trim() : undefined,
      message: message.trim(),
    });
    onOpenChange(false);
  };

  let nextStep: string;
  if (kind === 'offer') {
    nextStep = `Offers are just messages until ${giver.shortName} accepts. You'll pay in person when you pick it up — GreenList doesn't handle payments.`;
  } else if (kind === 'swap') {
    nextStep = `Nothing's settled until ${giver.shortName} says yes to the swap. If you agree, you arrange the handoff between yourselves.`;
  } else {
    nextStep = `Asking doesn't lock it in. ${giver.shortName} has to accept first — then it's reserved for you and the clock stops.`;
  }

  let timingNote: string | null = null;
  if (timing.kind === 'endingSoon' || timing.kind === 'grace' || timing.kind === 'graceLastCall') {
    timingNote = `This one's ending soon. Sending this doesn't stop the clock — if ${giver.shortName} hasn't replied by the deadline, it gets one extra day, and after that it comes off the board.`;
  } else if (timing.kind === 'lastCall') {
    timingNote = `This one's in its last hour. Sending this doesn't stop the clock — if ${giver.shortName} hasn't replied by the deadline, your request gets them one extra day.`;
  } else if (timing.kind === 'scheduled' && timing.effectiveEndsAt != null) {
    timingNote = `If ${giver.shortName} hasn't accepted by ${relativeEndPhrase(
      timing.effectiveEndsAt,
      now,
    )}, your request earns them one extra day to reply.`;
  }

  const PrimaryIcon =
    kind === 'offer' ? BadgeDollarSign : kind === 'swap' ? HandHeart : Send;

  return (
    <Dialog
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      purpose="form"
      width={540}
      maxHeight="88dvh"
      padding={6}
    >
      <DialogHeader title={copy.title} subtitle={listing.title} onOpenChange={onOpenChange} />
      <form onSubmit={handleSubmit} noValidate className="mt-5 flex flex-col gap-4">
        {kind === 'offer' ? (
          <TextInput
            label="Your offer"
            value={amount}
            onChange={setAmount}
            isRequired
            size="lg"
            startIcon="₱"
            inputMode="decimal"
            autoComplete="off"
            description={
              listing.price != null
                ? `${giver.shortName} is asking ${formatPeso(listing.price ?? 0)}.`
                : undefined
            }
            status={amountError ? { type: 'error', message: amountError } : undefined}
          />
        ) : null}

        {kind === 'swap' ? (
          <TextArea
            label="What you would swap"
            value={swapOffer}
            onChange={setSwapOffer}
            isRequired
            size="lg"
            rows={2}
            maxLength={140}
            placeholder="A healthy monstera in a ceramic pot…"
            description={
              listing.swapFor
                ? `${giver.shortName} is hoping for ${listing.swapFor}.`
                : undefined
            }
            status={swapError ? { type: 'error', message: swapError } : undefined}
          />
        ) : null}

        <TextArea
          label={copy.noteLabel}
          value={message}
          onChange={setMessage}
          isRequired={kind === 'claim'}
          isOptional={kind !== 'claim'}
          size="lg"
          rows={3}
          maxLength={400}
          placeholder={copy.notePlaceholder}
          description={copy.noteHelp}
          status={messageError ? { type: 'error', message: messageError } : undefined}
        />

        <div className="flex flex-col gap-2.5 rounded-[10px] bg-pine-soft px-3.5 py-3 text-[13px] leading-relaxed text-ink">
          <p className="flex gap-2.5">
            <Info className="mt-0.5 size-4 shrink-0 text-pine" aria-hidden />
            <span>{nextStep}</span>
          </p>
          {timingNote ? (
            <p className="flex gap-2.5">
              <Info className="mt-0.5 size-4 shrink-0 text-pine" aria-hidden />
              <span>{timingNote}</span>
            </p>
          ) : null}
        </div>

        <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
          <Button label="Cancel" variant="ghost" onClick={() => onOpenChange(false)} />
          <Button
            type="submit"
            label={copy.submit}
            variant="primary"
            icon={<PrimaryIcon className="size-4" aria-hidden />}
          />
        </div>
      </form>
    </Dialog>
  );
}
