"use client";

import { Suspense, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@astryxdesign/core/Button";
import { TextInput } from "@astryxdesign/core/TextInput";
import { ChevronDown, Info } from "lucide-react";
import { AuthFormSkeleton, AuthShell } from "@/components/AuthShell";
import { SocialAuth } from "@/components/SocialAuth";
import { CITIES, type City } from "@/lib/mock-data";

function safeNext(value: string | null): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return "/";
  return value;
}

function SignUpForm() {
  const searchParams = useSearchParams();
  const next = safeNext(searchParams.get("next"));

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState<City>("Baguio");
  const [password, setPassword] = useState("");
  const [attempted, setAttempted] = useState(false);
  const [mockNote, setMockNote] = useState(false);

  const nameValid = name.trim().length >= 2;
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const passwordValid = password.length >= 8;

  const nameError =
    attempted && !nameValid
      ? name.trim()
        ? "That looks a little short. Use the name neighbors should see."
        : "Enter the name neighbors should see."
      : null;
  const emailError =
    attempted && !emailValid
      ? email.trim()
        ? "That email doesn't look quite right."
        : "Enter your email."
      : null;
  const passwordError =
    attempted && !passwordValid
      ? password
        ? "Use at least 8 characters."
        : "Choose a password."
      : null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);
    if (!nameValid || !emailValid || !passwordValid) return;
    // No auth backend yet, so say so plainly instead of pretending.
    setMockNote(true);
  };

  const signInHref = next === "/" ? "/sign-in" : `/sign-in?next=${encodeURIComponent(next)}`;

  return (
    <div className="w-full max-w-[430px]">
      <div className="gl-panel p-5 sm:p-6">
        <h1 className="font-heading text-[1.7rem] font-black leading-[1.05] tracking-[-0.035em] text-ink sm:text-[1.9rem]">
          Join GreenList
        </h1>
        <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">
          One account for the board. Post what you&apos;re done with, save things for later, and
          ask neighbors for what you need.
        </p>

        <div className="mt-4">
          <SocialAuth next={next} />
        </div>

        <div className="mt-3.5 flex items-center gap-3 text-[12.5px] text-ink-soft">
          <span className="h-px flex-1 bg-line" aria-hidden />
          or continue with email
          <span className="h-px flex-1 bg-line" aria-hidden />
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-3.5 flex flex-col gap-3">
          <TextInput
            label="Name"
            value={name}
            onChange={setName}
            isRequired
            size="lg"
            autoComplete="name"
            placeholder="How neighbors will see you"
            status={nameError ? { type: "error", message: nameError } : undefined}
          />
          <TextInput
            label="Email"
            type="email"
            value={email}
            onChange={setEmail}
            isRequired
            size="lg"
            autoComplete="email"
            placeholder="you@example.com"
            status={emailError ? { type: "error", message: emailError } : undefined}
          />

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="signup-city"
              className="text-[13px] font-semibold leading-snug text-ink"
            >
              Where are you based?
            </label>
            <div className="relative">
              <select
                id="signup-city"
                value={city}
                onChange={(event) => setCity(event.target.value as City)}
                className="h-12 w-full appearance-none rounded-[8px] border border-line-strong bg-white pl-3.5 pr-9 text-[15px] text-ink transition-colors hover:border-pine focus:border-pine focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-pine"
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
            <p className="text-[12.5px] leading-snug text-ink-soft">
              Just the town for now. You&apos;ll pick the barangay or area when you post
              something.
            </p>
          </div>

          <TextInput
            label="Password"
            type="password"
            value={password}
            onChange={setPassword}
            isRequired
            size="lg"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            status={passwordError ? { type: "error", message: passwordError } : undefined}
          />

          {mockNote ? (
            <div
              role="status"
              className="flex items-start gap-2.5 rounded-[10px] bg-pine-soft px-3.5 py-2.5 text-[13px] leading-relaxed text-ink"
            >
              <Info className="mt-0.5 size-4 shrink-0 text-pine" aria-hidden />
              <span>
                <strong className="font-heading font-extrabold">Accounts aren&apos;t connected yet.</strong>{" "}
                This is a front-end mockup, so nothing was created. You can{" "}
                <Link
                  href={signInHref}
                  className="font-heading font-bold text-pine underline decoration-pine/40 underline-offset-2"
                >
                  sign in with a demo account
                </Link>{" "}
                to look around.
              </span>
            </div>
          ) : null}

          <Button
            type="submit"
            label="Create account"
            variant="primary"
            size="lg"
            className="mt-0.5 w-full"
          />
        </form>

        <p className="mt-4 border-t border-line pt-3.5 text-center text-[13px] leading-snug text-ink-soft">
          Just a mockup, so{" "}
          <Link
            href={signInHref}
            className="inline-flex min-h-11 items-center font-heading font-bold text-pine underline decoration-pine/35 underline-offset-4 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
          >
            use a demo account instead
          </Link>
        </p>
      </div>

      <p className="mt-3 text-center text-[14px] text-ink-soft">
        Already have an account?{" "}
        <Link
          href={signInHref}
          className="inline-flex min-h-11 items-center rounded-md font-heading font-bold text-pine underline decoration-pine/35 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}

export function SignUpView() {
  return (
    <AuthShell>
      <Suspense fallback={<AuthFormSkeleton />}>
        <SignUpForm />
      </Suspense>
    </AuthShell>
  );
}
