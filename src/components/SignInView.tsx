"use client";

import { Suspense, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Avatar } from "@astryxdesign/core/Avatar";
import { Button } from "@astryxdesign/core/Button";
import { TextInput } from "@astryxdesign/core/TextInput";
import { ArrowRight, Info } from "lucide-react";
import { AuthFormSkeleton, AuthShell, DEMO_HINTS } from "@/components/AuthShell";
import { SocialAuth } from "@/components/SocialAuth";
import { useGreenList } from "@/lib/store";

function safeNext(value: string | null): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return "/";
  return value;
}

function SignInForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { users, signIn } = useGreenList();
  const next = safeNext(searchParams.get("next"));

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [attempted, setAttempted] = useState(false);
  const [mockNote, setMockNote] = useState(false);

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const passwordValid = password.length >= 6;
  const emailError =
    attempted && !emailValid
      ? email.trim()
        ? "That email doesn't look quite right."
        : "Enter your email."
      : null;
  const passwordError =
    attempted && !passwordValid
      ? password
        ? "Passwords are at least 6 characters."
        : "Enter your password."
      : null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);
    if (!emailValid || !passwordValid) return;
    // No auth backend yet, so say so plainly instead of pretending.
    setMockNote(true);
  };

  const continueAs = (userId: string) => {
    signIn(userId);
    router.push(next);
  };

  const isContributeNext = ["#contribute", "#share-an-idea", "#report-a-bug", "#make-a-donation"].some(
    (hash) => next.includes(hash),
  );
  const nextNote = next.startsWith("/saved")
    ? "Sign in to see what you've saved."
    : next.startsWith("/report-bug")
      ? "Sign in to report a bug or like reports from other people."
      : isContributeNext
        ? "Sign in to share an idea or like ideas you'd like to see."
        : next.startsWith("/listing/")
        ? "Sign in to ask for it, save it, or come back to it later."
        : next.startsWith("/inbox") || next.startsWith("/my-listings")
          ? "Sign in to see your inbox and the things you've posted."
          : "Sign in to save things, ask for them, and keep track of what you've posted.";

  const signUpHref = next === "/" ? "/sign-up" : `/sign-up?next=${encodeURIComponent(next)}`;

  return (
    <div className="w-full max-w-[430px]">
      <div className="gl-panel p-5 sm:p-6">
        <h1 className="font-heading text-[1.7rem] font-black leading-[1.05] tracking-[-0.035em] text-ink sm:text-[1.9rem]">
          Welcome back
        </h1>
        <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">{nextNote}</p>

        <div className="mt-5">
          <SocialAuth next={next} />
        </div>

        <div className="mt-4 flex items-center gap-3 text-[12.5px] text-ink-soft">
          <span className="h-px flex-1 bg-line" aria-hidden />
          or continue with email
          <span className="h-px flex-1 bg-line" aria-hidden />
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-4 flex flex-col gap-3.5">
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
          <TextInput
            label="Password"
            type="password"
            value={password}
            onChange={setPassword}
            isRequired
            size="lg"
            autoComplete="current-password"
            placeholder="At least 6 characters"
            status={passwordError ? { type: "error", message: passwordError } : undefined}
          />

          {mockNote ? (
            <div
              role="status"
              className="flex items-start gap-2.5 rounded-[8px] bg-pine-soft px-3.5 py-2.5 text-[13px] leading-relaxed text-ink"
            >
              <Info className="mt-0.5 size-4 shrink-0 text-pine" aria-hidden />
              <span>
                <strong className="font-heading font-extrabold">Email sign-in isn&apos;t connected yet.</strong>{" "}
                This is a front-end mockup, so typed details aren&apos;t checked. Pick a demo
                account below to look around.
              </span>
            </div>
          ) : null}

          <Button type="submit" label="Sign in with email" variant="primary" size="lg" className="mt-1 w-full" />
        </form>

        <div className="mt-5 flex items-center gap-3 text-[12.5px] text-ink-soft">
          <span className="h-px flex-1 bg-line" aria-hidden />
          or use a demo account
          <span className="h-px flex-1 bg-line" aria-hidden />
        </div>

        <div className="mt-3 flex flex-col gap-1.5">
          {users.map((user) => (
            <button
              key={user.id}
              type="button"
              onClick={() => continueAs(user.id)}
              className="flex min-h-[52px] w-full items-center gap-3 rounded-[10px] border border-line bg-white px-3 py-2 text-left transition-colors hover:border-pine hover:bg-pine-soft/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
            >
              <Avatar name={user.name} size="sm" />
              <span className="min-w-0 flex-1">
                <span className="block font-heading text-[14px] font-extrabold leading-tight text-ink">
                  Continue as {user.shortName}
                </span>
                <span className="mt-0.5 block truncate text-[12.5px] leading-snug text-ink-soft">
                  {user.area}, {user.city} · {DEMO_HINTS[user.id] ?? "Demo account"}
                </span>
              </span>
              <ArrowRight className="size-4 shrink-0 text-pine" aria-hidden />
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-center text-[14px] text-ink-soft">
        New to GreenList?{" "}
        <Link
          href={signUpHref}
          className="inline-flex min-h-11 items-center rounded-md font-heading font-bold text-pine underline decoration-pine/35 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}

export function SignInView() {
  return (
    <AuthShell>
      <Suspense fallback={<AuthFormSkeleton />}>
        <SignInForm />
      </Suspense>
    </AuthShell>
  );
}
