"use client";

import { useSyncExternalStore } from "react";

/** Remembers the last board URL (search, filters, sort) so listings can lead back to it. */
const KEY = "greenlist:last-browse";
const EVENT = "greenlist:browse-history";
let memory = "/browse";

export function rememberBrowseHref(href: string) {
  if (!href.startsWith("/browse")) return;
  if (href === memory) return;
  memory = href;
  try {
    window.sessionStorage.setItem(KEY, href);
  } catch {
    // Private mode or a full quota: the in-memory value is enough.
  }
  window.dispatchEvent(new Event(EVENT));
}

export function getLastBrowseHref(): string {
  try {
    const saved = window.sessionStorage.getItem(KEY);
    if (saved && saved.startsWith("/browse")) return saved;
  } catch {
    // Fall through to the in-memory value.
  }
  return memory;
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Draft-safe hook: renders /browse on the server, then the remembered board URL. */
export function useLastBrowseHref(): string {
  return useSyncExternalStore(subscribe, getLastBrowseHref, () => "/browse");
}
