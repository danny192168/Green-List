'use client';

/* eslint-disable @next/next/no-img-element */
import { useRef, useState, type DragEvent, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@astryxdesign/core/Button';
import { TextArea } from '@astryxdesign/core/TextArea';
import { TextInput } from '@astryxdesign/core/TextInput';
import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  Check,
  ChevronDown,
  ImagePlus,
  LoaderCircle,
  Sparkles,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import { DealTag } from '@/components/DealTag';
import {
  AREAS_BY_CITY,
  CATEGORIES,
  CITIES,
  MAX_TAG_LENGTH,
  MAX_TAGS,
  POST_CONDITIONS,
  TAG_SUGGESTIONS,
  type City,
} from '@/lib/mock-data';
import { useGreenList } from '@/lib/store';
import { exactEnd } from '@/lib/time';
import type { CategoryId, DealType, Photo } from '@/lib/types';

const MAX_PHOTOS = 7;
const STEPS = ['Photos', 'Details', 'Pickup', 'Review'] as const;

type DeadlineChoice = 'none' | '1d' | '3d' | '7d' | 'custom';

const SAMPLE_PHOTOS: Photo[] = [
  { src: '/photos/sofa-2.jpg', alt: 'Sample sofa photo' },
  { src: '/photos/polaroid-2.jpg', alt: 'Sample camera photo' },
  { src: '/photos/canisters-2.jpg', alt: 'Sample canister photo' },
];

function compressImage(file: File): Promise<Photo> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('read'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('image'));
      img.onload = () => {
        const maxEdge = 1050;
        const scale = Math.min(1, maxEdge / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('canvas'));
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve({
          src: canvas.toDataURL('image/jpeg', 0.76),
          alt: file.name.replace(/\.[a-z0-9]+$/i, '').replace(/[-_]+/g, ' ') || 'Uploaded item photo',
        });
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function FieldLabel({ htmlFor, children }: { htmlFor: string; children: string }) {
  return (
    <label htmlFor={htmlFor} className="text-[13px] font-semibold leading-snug text-ink">
      {children}
    </label>
  );
}

function inputClass(hasError = false) {
  return `h-12 w-full rounded-[8px] border bg-white px-3.5 text-[15px] text-ink transition-colors placeholder:text-ink-soft focus:border-pine focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-pine ${
    hasError ? 'border-red-700' : 'border-line-strong hover:border-pine'
  }`;
}

export function PostView() {
  const router = useRouter();
  const { ready, now, signedIn, currentUser, addListing } = useGreenList();

  const [step, setStep] = useState(0);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [photoBusy, setPhotoBusy] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<CategoryId>('furniture');
  const [condition, setCondition] = useState<string>('Good');
  const [dealType, setDealType] = useState<DealType>('free');
  const [price, setPrice] = useState('');
  const [swapFor, setSwapFor] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagDraft, setTagDraft] = useState('');
  const [tagNote, setTagNote] = useState<string | null>(null);

  const [city, setCity] = useState<City>('Baguio');
  const [area, setArea] = useState('');
  const [pickupNote, setPickupNote] = useState('');
  const [deadlineChoice, setDeadlineChoice] = useState<DeadlineChoice>('none');
  const [customDeadline, setCustomDeadline] = useState('');

  const [attempted, setAttempted] = useState(false);
  const titleValue = title.slice(0, 80);
  const [publishing, setPublishing] = useState(false);
  const [publishError, setPublishError] = useState<string | null>(null);

  const areaChoices = AREAS_BY_CITY[city];
  const priceNumber = Number(price.replace(/[^0-9.]/g, ''));
  const DAY_MS = 24 * 60 * 60 * 1000;
  const deadlineAt = (base: number) =>
    deadlineChoice === 'none'
      ? null
      : deadlineChoice === '1d'
        ? base + DAY_MS
        : deadlineChoice === '3d'
          ? base + 3 * DAY_MS
          : deadlineChoice === '7d'
            ? base + 7 * DAY_MS
            : customDeadline
              ? new Date(customDeadline).getTime()
              : null;
  const deadlineTs = deadlineAt(now);

  const errors = {
    photos: photos.length === 0 ? 'Add at least one photo. The first one is the thumbnail.' : null,
    title: title.trim().length < 3 ? 'Add a short title (at least 3 characters).' : null,
    description:
      description.trim().length < 10
        ? 'Add a few lines about the item and its condition.'
        : null,
    price: dealType === 'sale' && !(priceNumber > 0) ? 'Enter a price above ₱0.' : null,
    swapFor: dealType === 'swap' && swapFor.trim().length < 2 ? 'Say what you would swap for.' : null,
    area: area.trim().length < 2 ? 'Add the area or barangay.' : null,
    pickupNote:
      pickupNote.trim().length < 5
        ? 'Add a pickup note so people know where and when.'
        : null,
    deadline:
      deadlineChoice === 'custom' && !(deadlineTs && deadlineTs > now)
        ? 'Choose a time in the future.'
        : null,
  };

  const stepValid =
    step === 0
      ? !errors.photos
      : step === 1
        ? !errors.title && !errors.description && !errors.price && !errors.swapFor
        : step === 2
          ? !errors.area && !errors.pickupNote && !errors.deadline
          : true;

  const addFiles = async (files: FileList | File[]) => {
    const list = Array.from(files).filter((file) => file.type.startsWith('image/'));
    if (!list.length) {
      setPhotoError('Those files were not images. Try a JPG or PNG.');
      return;
    }
    setPhotoError(null);
    setPhotoBusy(true);
    try {
      const room = MAX_PHOTOS - photos.length;
      const sliced = list.slice(0, room);
      if (list.length > room) {
        setPhotoError(`You can add up to ${MAX_PHOTOS} photos. Kept the first ${room}.`);
      }
      const next = await Promise.all(sliced.map(compressImage));
      setPhotos((prev) => [...prev, ...next].slice(0, MAX_PHOTOS));
    } catch {
      setPhotoError("One of those couldn't be read. Try a different photo.");
    } finally {
      setPhotoBusy(false);
    }
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragOver(false);
    if (event.dataTransfer.files.length) void addFiles(event.dataTransfer.files);
  };

  const makeCover = (index: number) => {
    if (index <= 0) return;
    setPhotos((prev) => {
      const next = [...prev];
      const [picked] = next.splice(index, 1);
      return [picked, ...next];
    });
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const toggleTag = (tag: string) => {
    const existing = tags.find((item) => item.toLowerCase() === tag.toLowerCase());
    if (existing) {
      setTagNote(null);
      setTags((prev) => prev.filter((item) => item.toLowerCase() !== tag.toLowerCase()));
      return;
    }
    if (tags.length >= MAX_TAGS) {
      setTagNote(`You can add up to ${MAX_TAGS} tags.`);
      return;
    }
    setTagNote(null);
    setTags((prev) => [...prev, tag]);
  };

  const addTypedTag = () => {
    const cleaned = tagDraft.trim().replace(/\s+/g, ' ').slice(0, MAX_TAG_LENGTH);
    if (!cleaned) {
      setTagNote('Type a tag first.');
      return;
    }
    const match = tags.find((item) => item.toLowerCase() === cleaned.toLowerCase());
    if (match) {
      setTagNote('That tag is already on this listing.');
      return;
    }
    if (tags.length >= MAX_TAGS) {
      setTagNote(`You can add up to ${MAX_TAGS} tags.`);
      return;
    }
    const suggestion = TAG_SUGGESTIONS.find(
      (item) => item.toLowerCase() === cleaned.toLowerCase(),
    );
    setTags((prev) => [...prev, suggestion ?? cleaned]);
    setTagDraft('');
    setTagNote(null);
  };

  const tagChoices = [
    ...TAG_SUGGESTIONS,
    ...tags.filter(
      (tag) => !TAG_SUGGESTIONS.some((item) => item.toLowerCase() === tag.toLowerCase()),
    ),
  ];

  const next = () => {
    setAttempted(true);
    if (!stepValid) return;
    setAttempted(false);
    setStep((value) => Math.min(STEPS.length - 1, value + 1));
  };

  const back = () => {
    setAttempted(false);
    setStep((value) => Math.max(0, value - 1));
  };

  const publish = (event: FormEvent) => {
    event.preventDefault();
    if (!stepValid) return;
    setPublishing(true);
    setPublishError(null);
    const id = addListing({
      title,
      description,
      category,
      condition,
      tags,
      dealType,
      price: dealType === 'sale' ? priceNumber : undefined,
      swapFor: dealType === 'swap' ? swapFor : undefined,
      city,
      area,
      pickupNote,
      photos,
      endsAt: deadlineAt(Date.now()),
    });
    if (!id) {
      setPublishing(false);
      setPublishError('Could not save the listing. Reset the demo and try again.');
      return;
    }
    router.push(`/listing/${id}`);
  };

  if (!ready) {
    return (
      <main className="mx-auto max-w-[820px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="gl-panel p-5 sm:p-7">
          <div className="gl-skeleton h-8 w-48 rounded-lg" />
          <div className="mt-4 gl-skeleton h-4 w-72 max-w-full rounded" />
          <div className="mt-6 grid grid-cols-3 gap-2.5">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="gl-skeleton aspect-[4/3] rounded-[10px]" />
            ))}
          </div>
        </div>
      </main>
    );
  }

  if (!signedIn) {
    return (
      <main className="mx-auto flex max-w-[1360px] flex-col items-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="gl-panel flex max-w-md flex-col items-center gap-3.5 px-6 py-9 text-center">
          <span className="inline-flex size-12 items-center justify-center rounded-full bg-pine-soft text-pine">
            <ImagePlus className="size-5" aria-hidden />
          </span>
          <h1 className="font-heading text-[1.6rem] font-black leading-[1.05] tracking-[-0.035em] text-ink">
            Sign in to post something
          </h1>
          <p className="text-[14px] leading-relaxed text-ink-soft">
            Posting is free. Pick a demo account to try the whole flow.
          </p>
          <Button
            label="Sign in to post"
            variant="primary"
            href="/sign-in?next=%2Fpost"
            as={Link}
            icon={<ArrowRight className="size-4" aria-hidden />}
          />
        </div>
      </main>
    );
  }

  const previewDeadline =
    deadlineTs && deadlineTs > now
      ? exactEnd(deadlineTs)
      : 'Stays up until it’s gone';

  return (
    <main className="mx-auto max-w-[860px] px-4 pb-28 pt-5 sm:px-6 lg:px-8 lg:pb-14 lg:pt-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/my-listings"
          className="inline-flex min-h-11 items-center gap-1.5 rounded-[8px] px-2 font-heading text-[13.5px] font-bold text-ink transition-colors hover:text-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine lg:min-h-9"
        >
          <ArrowLeft className="size-4" aria-hidden />
          My listings
        </Link>
        <p className="text-[12.5px] text-ink-soft">Posting as {currentUser.name}</p>
      </div>

      <h1 className="gl-display mt-2 text-[1.9rem] text-ink sm:text-[2.2rem]">
        Post an <span className="gl-mark">item</span>
      </h1>

      {/* Step tabs */}
      <ol className="mt-4 grid grid-cols-4 gap-1.5" aria-label="Posting steps">
        {STEPS.map((label, index) => {
          const active = index === step;
          const done = index < step;
          return (
            <li key={label}>
              <button
                type="button"
                onClick={() => {
                  if (index < step) {
                    setStep(index);
                    setAttempted(false);
                  }
                }}
                aria-current={active ? 'step' : undefined}
                disabled={index > step}
                className={`flex min-h-11 w-full items-center justify-center gap-1.5 rounded-[8px] border px-1.5 font-heading text-[12px] font-bold transition-colors sm:text-[13px] ${
                  active
                    ? 'border-pine bg-pine text-white'
                    : done
                      ? 'border-pine-soft bg-pine-soft text-pine hover:border-pine'
                      : 'border-line bg-white text-ink-soft'
                } ${index > step ? 'opacity-60' : ''}`}
              >
                {done ? (
                  <Check className="size-3.5 shrink-0" strokeWidth={3} aria-hidden />
                ) : (
                  <span className="text-[11px]">{index + 1}</span>
                )}
                <span className="truncate">{label}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <form onSubmit={publish} className="gl-panel mt-4 p-4 sm:p-6">
        {/* Step 1: Photos */}
        {step === 0 ? (
          <div>
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="font-heading text-[1.15rem] font-black tracking-[-0.02em] text-ink">
                Add photos
              </h2>
              <span className="text-[12.5px] font-semibold text-ink-soft">
                {photos.length} of {MAX_PHOTOS}
              </span>
            </div>
            <p className="mt-1 max-w-xl text-[13.5px] leading-relaxed text-ink-soft">
              Up to {MAX_PHOTOS} photos. The first photo is the thumbnail. Use “Make cover” to
              pick a different one. Drag photos here or choose from your device.
            </p>

            <div
              onDragOver={(event) => {
                event.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={onDrop}
              className={`mt-4 flex flex-col items-center justify-center gap-2 px-4 py-6 text-center transition-colors ${
                dragOver ? 'bg-pine-soft' : 'bg-paper'
              }`}
            >
              <span className="inline-flex size-12 items-center justify-center rounded-full bg-pine-soft text-pine">
                {photoBusy ? (
                  <LoaderCircle className="size-5 animate-spin motion-reduce:animate-none" aria-hidden />
                ) : (
                  <Upload className="size-5" strokeWidth={2.3} aria-hidden />
                )}
              </span>
              <p className="font-heading text-[14px] font-extrabold text-ink">
                {photoBusy ? 'Preparing photos…' : 'Drop photos here'}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  disabled={photoBusy || photos.length >= MAX_PHOTOS}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-[8px] bg-pine px-3.5 font-heading text-[13px] font-bold text-white transition-colors hover:bg-pine-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine disabled:opacity-50"
                >
                  <ImagePlus className="size-4" aria-hidden />
                  Choose photos
                </button>
                {photos.length === 0 ? (
                  <button
                    type="button"
                    onClick={() => setPhotos(SAMPLE_PHOTOS.slice())}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-[8px] border border-line-strong bg-white px-3.5 font-heading text-[13px] font-bold text-pine transition-colors hover:border-pine hover:bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                  >
                    <Sparkles className="size-4" aria-hidden />
                    Use sample photos
                  </button>
                ) : null}
              </div>
              <p className="text-[12px] text-ink-soft">JPG, PNG, or WebP</p>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                multiple
                className="sr-only"
                onChange={(event) => {
                  if (event.target.files?.length) void addFiles(event.target.files);
                  event.target.value = '';
                }}
              />
            </div>

            {photoError ? (
              <p role="alert" className="mt-2 text-[12.5px] font-semibold text-red-700">
                {photoError}
              </p>
            ) : attempted && errors.photos ? (
              <p role="alert" className="mt-2 text-[12.5px] font-semibold text-red-700">
                {errors.photos}
              </p>
            ) : null}

            {photos.length > 0 ? (
              <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {photos.map((photo, index) => (
                  <li
                    key={`${photo.src.slice(-24)}-${index}`}
                    className="group relative overflow-hidden rounded-[10px] border border-line bg-paper"
                  >
                    <div className="relative aspect-[4/3]">
                      <img src={photo.src} alt={photo.alt} className="size-full object-cover" />
                      {index === 0 ? (
                        <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-lime px-2 py-1 font-heading text-[11px] font-extrabold leading-none text-ink shadow-card">
                          <Star className="size-3" fill="currentColor" aria-hidden />
                          Thumbnail
                        </span>
                      ) : null}
                      <button
                        type="button"
                        aria-label={`Remove photo ${index + 1}`}
                        onClick={() => removePhoto(index)}
                        className="absolute right-2 top-2 inline-flex size-9 items-center justify-center rounded-full bg-white/95 text-ink shadow-card transition-colors hover:bg-coral focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                      >
                        <Trash2 className="size-4" aria-hidden />
                      </button>
                    </div>
                    {index > 0 ? (
                      <button
                        type="button"
                        onClick={() => makeCover(index)}
                        className="flex min-h-10 w-full items-center justify-center gap-1.5 border-t border-line bg-white px-2 font-heading text-[12px] font-bold text-pine transition-colors hover:bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-pine"
                      >
                        <Star className="size-3.5" aria-hidden />
                        Make cover
                      </button>
                    ) : (
                      <p className="flex min-h-10 items-center justify-center border-t border-line bg-white text-[12px] font-semibold text-ink-soft">
                        Shows on the board
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : null}

        {/* Step 2: Details */}
        {step === 1 ? (
          <div className="flex flex-col gap-3.5">
            <h2 className="font-heading text-[1.15rem] font-black tracking-[-0.02em] text-ink">
              Tell neighbors what it is
            </h2>
            <TextInput
              label="Title"
              value={titleValue}
              onChange={(nextTitle) => setTitle(nextTitle.slice(0, 80))}
              isRequired
              size="lg"
              placeholder="e.g. Wooden bookshelf, two shelves"
              description={`${title.length}/80`}
              status={attempted && errors.title ? { type: 'error', message: errors.title } : undefined}
            />
            <TextArea
              label="Description"
              value={description}
              onChange={setDescription}
              isRequired
              size="lg"
              rows={4}
              maxLength={600}
              placeholder="What it is, how it's held up, and why it's time to pass it on."
              description={`${description.length}/600`}
              status={
                attempted && errors.description
                  ? { type: 'error', message: errors.description }
                  : undefined
              }
            />

            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <FieldLabel htmlFor="post-category">Category</FieldLabel>
                <div className="relative">
                  <select
                    id="post-category"
                    value={category}
                    onChange={(event) => setCategory(event.target.value as CategoryId)}
                    className={`${inputClass()} appearance-none pr-9`}
                  >
                    {CATEGORIES.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-soft"
                    aria-hidden
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <FieldLabel htmlFor="post-condition">Condition</FieldLabel>
                <div className="relative">
                  <select
                    id="post-condition"
                    value={condition}
                    onChange={(event) => setCondition(event.target.value)}
                    className={`${inputClass()} appearance-none pr-9`}
                  >
                    {POST_CONDITIONS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-soft"
                    aria-hidden
                  />
                </div>
              </div>
            </div>

            <fieldset>
              <legend className="text-[13px] font-semibold leading-snug text-ink">
                How are you passing it on?
              </legend>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'free', label: 'Free' },
                    { id: 'sale', label: 'For sale' },
                    { id: 'swap', label: 'Swap' },
                  ] as const
                ).map((option) => {
                  const active = dealType === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setDealType(option.id)}
                      className={`min-h-11 rounded-[8px] border px-3 font-heading text-[13.5px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine ${
                        active
                          ? 'border-pine bg-pine-soft text-pine'
                          : 'border-line-strong bg-white text-ink hover:border-pine'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {dealType === 'sale' ? (
              <TextInput
                label="Price"
                value={price}
                onChange={setPrice}
                isRequired
                size="lg"
                startIcon="₱"
                inputMode="decimal"
                autoComplete="off"
                placeholder="0"
                description="Neighbors pay in person or by GCash when they pick it up."
                status={attempted && errors.price ? { type: 'error', message: errors.price } : undefined}
              />
            ) : null}

            {dealType === 'swap' ? (
              <TextInput
                label="Hoping to swap for"
                value={swapFor}
                onChange={setSwapFor}
                isRequired
                size="lg"
                placeholder="e.g. A small bookshelf or plant pots"
                status={
                  attempted && errors.swapFor ? { type: 'error', message: errors.swapFor } : undefined
                }
              />
            ) : null}

            <fieldset>
              <legend className="text-[13px] font-semibold leading-snug text-ink">
                Tags{' '}
                <span className="font-normal text-ink-soft">
                  · optional, up to {MAX_TAGS}
                </span>
              </legend>
              <p className="mt-1 text-[12.5px] leading-snug text-ink-soft">
                Tags help neighbors find things later. Pick a few, or type your own.
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {tagChoices.map((tag) => {
                  const active = tags.some(
                    (item) => item.toLowerCase() === tag.toLowerCase(),
                  );
                  const full = !active && tags.length >= MAX_TAGS;
                  return (
                    <button
                      key={tag}
                      type="button"
                      aria-pressed={active}
                      disabled={full}
                      onClick={() => toggleTag(tag)}
                      className={`inline-flex min-h-11 items-center rounded-full border px-3 font-heading text-[12.5px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine lg:min-h-9 ${
                        active
                          ? 'border-pine bg-pine text-white'
                          : 'border-line-strong bg-white text-ink hover:border-pine hover:bg-pine-soft'
                      } ${full ? 'opacity-45' : ''}`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
              <div className="mt-2.5 flex flex-col gap-1.5 sm:flex-row">
                <label htmlFor="post-custom-tag" className="sr-only">
                  Add your own tag
                </label>
                <input
                  id="post-custom-tag"
                  type="text"
                  value={tagDraft}
                  maxLength={MAX_TAG_LENGTH}
                  onChange={(event) => {
                    setTagDraft(event.target.value);
                    if (tagNote) setTagNote(null);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                      event.preventDefault();
                      addTypedTag();
                    }
                  }}
                  placeholder="Add your own tag"
                  autoComplete="off"
                  aria-describedby="post-custom-tag-help"
                  className={`${inputClass()} sm:flex-1`}
                />
                <button
                  type="button"
                  onClick={addTypedTag}
                  disabled={tags.length >= MAX_TAGS}
                  className="inline-flex min-h-12 shrink-0 items-center justify-center gap-1.5 rounded-[8px] border border-pine bg-white px-4 font-heading text-[13px] font-bold text-pine transition-colors hover:bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Add tag
                </button>
              </div>
              <p
                id="post-custom-tag-help"
                className={`mt-1 text-[12px] leading-snug ${
                  tagNote ? 'text-red-700' : 'text-ink-soft'
                }`}
                role={tagNote ? 'status' : undefined}
              >
                {tagNote ??
                  `Up to ${MAX_TAGS} tags, ${MAX_TAG_LENGTH} characters each. Tap a selected tag to remove it.`}
              </p>
            </fieldset>
          </div>
        ) : null}

        {/* Step 3: Pickup & deadline */}
        {step === 2 ? (
          <div className="flex flex-col gap-3.5">
            <h2 className="font-heading text-[1.15rem] font-black tracking-[-0.02em] text-ink">
              Pickup and timing
            </h2>
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <FieldLabel htmlFor="post-city">City or place</FieldLabel>
                <div className="relative">
                  <select
                    id="post-city"
                    value={city}
                    onChange={(event) => {
                      const nextCity = event.target.value as City;
                      setCity(nextCity);
                      if (!AREAS_BY_CITY[nextCity].includes(area)) setArea('');
                    }}
                    className={`${inputClass()} appearance-none pr-9`}
                  >
                    {CITIES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-soft"
                    aria-hidden
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <FieldLabel htmlFor="post-area">Area or barangay</FieldLabel>
                <input
                  id="post-area"
                  value={area}
                  onChange={(event) => setArea(event.target.value)}
                  list="post-area-options"
                  autoComplete="off"
                  placeholder="e.g. Trancoville"
                  aria-invalid={attempted && errors.area ? true : undefined}
                  className={inputClass(Boolean(attempted && errors.area))}
                />
                <datalist id="post-area-options">
                  {areaChoices.map((item) => (
                    <option key={item} value={item} />
                  ))}
                </datalist>
                <p className="text-[12.5px] leading-snug text-ink-soft">
                  Pick a suggestion in {city} or type your own place.
                </p>
              </div>
            </div>
            {attempted && errors.area ? (
              <p role="alert" className="-mt-2 text-[12.5px] font-semibold text-red-700">
                {errors.area}
              </p>
            ) : null}

            <TextArea
              label="Pickup note"
              value={pickupNote}
              onChange={setPickupNote}
              isRequired
              size="lg"
              rows={2}
              maxLength={200}
              placeholder="e.g. Porch pickup in Trancoville any afternoon this week."
              description="Shown to neighbors on the listing. Never use an exact address."
              status={
                attempted && errors.pickupNote
                  ? { type: 'error', message: errors.pickupNote }
                  : undefined
              }
            />

            <fieldset>
              <legend className="text-[13px] font-semibold leading-snug text-ink">
                Deadline <span className="font-normal text-ink-soft">· optional</span>
              </legend>
              <p className="mt-1 text-[12.5px] leading-snug text-ink-soft">
                No deadline means it stays up until it&apos;s gone. With one, you get an extra day
                if someone is still waiting on your reply when time runs out.
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'none', label: 'No deadline' },
                    { id: '1d', label: '1 day' },
                    { id: '3d', label: '3 days' },
                    { id: '7d', label: '1 week' },
                    { id: 'custom', label: 'Pick a time' },
                  ] as const
                ).map((option) => {
                  const active = deadlineChoice === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setDeadlineChoice(option.id)}
                      className={`inline-flex min-h-11 items-center rounded-full border px-3 font-heading text-[12.5px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine lg:min-h-9 ${
                        active
                          ? 'border-pine bg-pine-soft text-pine'
                          : 'border-line-strong bg-white text-ink hover:border-pine'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
              {deadlineChoice === 'custom' ? (
                <div className="mt-2.5 flex flex-col gap-1.5">
                  <FieldLabel htmlFor="post-deadline">Ends at</FieldLabel>
                  <input
                    id="post-deadline"
                    type="datetime-local"
                    value={customDeadline}
                    onChange={(event) => setCustomDeadline(event.target.value)}
                    className={inputClass(Boolean(attempted && errors.deadline))}
                  />
                  {attempted && errors.deadline ? (
                    <p role="alert" className="text-[12.5px] font-semibold text-red-700">
                      {errors.deadline}
                    </p>
                  ) : null}
                </div>
              ) : null}
              <p className="mt-2 flex items-center gap-1.5 text-[12.5px] text-ink-soft">
                <CalendarClock className="size-3.5 shrink-0 text-pine" aria-hidden />
                {previewDeadline}
              </p>
            </fieldset>
          </div>
        ) : null}

        {/* Step 4: Review */}
        {step === 3 ? (
          <div>
            <h2 className="font-heading text-[1.15rem] font-black tracking-[-0.02em] text-ink">
              Review before posting
            </h2>
            <p className="mt-1 text-[13.5px] leading-relaxed text-ink-soft">
              This is how neighbors will see it on the board.
            </p>

            <article className="mt-4 overflow-hidden rounded-[10px] border border-line bg-white">
              <div className="grid sm:grid-cols-[200px_minmax(0,1fr)]">
                <div className="relative aspect-[4/3] bg-pine-soft sm:aspect-auto sm:min-h-[168px]">
                  {photos[0] ? (
                    <img src={photos[0].src} alt={photos[0].alt} className="size-full object-cover" />
                  ) : null}
                  {photos.length > 1 ? (
                    <span className="absolute bottom-2 right-2 rounded-full bg-white/95 px-2 py-1 font-heading text-[11px] font-bold text-ink shadow-card">
                      {photos.length} photos
                    </span>
                  ) : null}
                </div>
                <div className="flex flex-col gap-1.5 p-3.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <DealTag
                      dealType={dealType}
                      price={dealType === 'sale' ? priceNumber : undefined}
                      size="md"
                    />
                    <span className="inline-flex items-center rounded-full bg-pine-soft px-2.5 py-1 text-[12px] font-semibold leading-none text-pine">
                      {condition}
                    </span>
                  </div>
                  <p className="font-heading text-[15.5px] font-extrabold leading-snug text-ink">
                    {title || 'Your title'}
                  </p>
                  <p className="text-[12.5px] text-ink-soft">
                    {area || 'Area'}, {city} · {CATEGORIES.find((c) => c.id === category)?.label}
                  </p>
                  {tags.length ? (
                    <div className="mt-0.5 flex flex-wrap gap-1.5">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line bg-paper px-2 py-0.5 text-[11.5px] font-semibold text-ink-soft"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : null}
                  <p className="mt-1 line-clamp-3 whitespace-pre-line text-[13px] leading-relaxed text-ink-soft">
                    {description || 'Your description'}
                  </p>
                </div>
              </div>
              <dl className="grid gap-px border-t border-line bg-line sm:grid-cols-2">
                <div className="bg-white px-3.5 py-2.5">
                  <dt className="font-heading text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink-soft">
                    Pickup
                  </dt>
                  <dd className="mt-0.5 text-[13px] leading-relaxed text-ink">
                    {pickupNote || 'Pickup note'}
                  </dd>
                </div>
                <div className="bg-white px-3.5 py-2.5">
                  <dt className="font-heading text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink-soft">
                    Deadline
                  </dt>
                  <dd className="mt-0.5 text-[13px] leading-relaxed text-ink">{previewDeadline}</dd>
                </div>
              </dl>
            </article>

            {publishError ? (
              <p role="alert" className="mt-3 text-[13px] font-semibold text-red-700">
                {publishError}
              </p>
            ) : null}
          </div>
        ) : null}

        {/* Wizard footer */}
        <div className="mt-5 flex items-center justify-between gap-2.5 border-t border-line pt-4">
          {step > 0 ? (
            <Button
              label="Back"
              variant="secondary"
              icon={<ArrowLeft className="size-4" aria-hidden />}
              onClick={back}
              className="bg-white"
            />
          ) : (
            <span className="text-[12.5px] text-ink-soft">Saved in this browser for the demo.</span>
          )}

          {step < STEPS.length - 1 ? (
            <Button
              label="Next"
              variant="primary"
              icon={<ArrowRight className="size-4" aria-hidden />}
              onClick={next}
            />
          ) : (
            <Button
              type="submit"
              label={publishing ? 'Posting…' : 'Post listing'}
              variant="primary"
              size="lg"
              icon={
                publishing ? (
                  <LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" aria-hidden />
                ) : (
                  <Check className="size-4" strokeWidth={2.8} aria-hidden />
                )
              }
              isDisabled={publishing}
            />
          )}
        </div>
      </form>
    </main>
  );
}
