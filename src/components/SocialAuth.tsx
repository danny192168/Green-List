"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Avatar } from "@astryxdesign/core/Avatar";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { ArrowRight } from "lucide-react";
import { DEMO_HINTS } from "@/components/AuthShell";
import { useGreenList } from "@/lib/store";

type Provider = "Google" | "Facebook";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px] shrink-0" aria-hidden focusable="false">
      <path
        fill="#4285F4"
        d="M21.6 12.23c0-.71-.06-1.4-.18-2.05H12v3.88h5.38a4.6 4.6 0 0 1-2 3.02v2.5h3.24c1.9-1.74 2.98-4.3 2.98-7.35Z"
      />
      <path
        fill="#34A853"
        d="M12 22c2.7 0 4.97-.9 6.62-2.42l-3.24-2.5c-.9.6-2.05.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H3.06v2.58A10 10 0 0 0 12 22Z"
      />
      <path
        fill="#FBBC05"
        d="M6.41 13.92a6 6 0 0 1 0-3.83V7.5H3.06a10 10 0 0 0 0 8.99l3.35-2.58Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.95c1.47 0 2.79.5 3.83 1.5l2.87-2.87A9.6 9.6 0 0 0 12 2a10 10 0 0 0-8.94 5.5l3.35 2.59C7.2 7.72 9.4 5.95 12 5.95Z"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px] shrink-0" aria-hidden focusable="false">
      <circle cx="12" cy="12" r="10" fill="#1877F2" />
      <path
        fill="#FFFFFF"
        d="M15.3 12.6h-2.3v6.9h-2.9v-6.9H8.6v-2.5h1.5V8.6c0-1.9 1.1-3 3-3h2.1v2.5h-1.4c-.6 0-.8.3-.8.9v1.1h2.2l-.3 2.5Z"
      />
    </svg>
  );
}

const PROVIDER_ICON: Record<Provider, () => ReactNode> = {
  Google: GoogleIcon,
  Facebook: FacebookIcon,
};

/** Social sign-in buttons plus the honest demo-account picker they open. */
export function SocialAuth({ next }: { next: string }) {
  const router = useRouter();
  const { users, signIn } = useGreenList();
  const [provider, setProvider] = useState<Provider | null>(null);

  const choose = (userId: string) => {
    signIn(userId);
    setProvider(null);
    router.push(next);
  };

  const buttonClass =
    "inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-[8px] border border-line-strong bg-white px-4 font-heading text-[14px] font-bold text-ink transition-colors hover:border-pine hover:bg-pine-soft/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine";

  return (
    <>
      <div className="flex flex-col gap-2">
        <button type="button" onClick={() => setProvider("Google")} className={buttonClass}>
          <GoogleIcon />
          Continue with Google
        </button>
        <button type="button" onClick={() => setProvider("Facebook")} className={buttonClass}>
          <FacebookIcon />
          Continue with Facebook
        </button>
      </div>

      <Dialog
        isOpen={provider !== null}
        onOpenChange={(open) => {
          if (!open) setProvider(null);
        }}
        purpose="info"
        width={440}
        maxHeight="88dvh"
        padding={6}
      >
        <DialogHeader
          title={provider ? `Continue with ${provider}` : "Continue"}
          subtitle="Mocked for this prototype"
          onOpenChange={(open) => {
            if (!open) setProvider(null);
          }}
        />
        <div className="mt-4 flex flex-col gap-3">
          <p className="text-[14px] leading-relaxed text-ink-soft">
            Social sign-in isn&apos;t connected yet. Pick a demo account to continue as — nothing
            leaves this browser.
          </p>
          <div className="flex flex-col gap-2">
            {users.map((user) => {
              const Icon = provider ? PROVIDER_ICON[provider] : null;
              return (
                <button
                  key={user.id}
                  type="button"
                  onClick={() => choose(user.id)}
                  className="flex min-h-[58px] w-full items-center gap-3 rounded-[10px] border border-line bg-white px-3 py-2 text-left transition-colors hover:border-pine hover:bg-pine-soft/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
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
                  {Icon ? <Icon /> : <ArrowRight className="size-4 text-pine" aria-hidden />}
                </button>
              );
            })}
          </div>
        </div>
      </Dialog>
    </>
  );
}
