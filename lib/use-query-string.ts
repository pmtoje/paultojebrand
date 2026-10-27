"use client";

import { useSyncExternalStore } from "react";

const EVENT = "querychange";

function subscribe(cb: () => void) {
  window.addEventListener("popstate", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("popstate", cb);
    window.removeEventListener(EVENT, cb);
  };
}

/** The current query string; empty during server render so static HTML stays deterministic. */
export function useQueryString(): string {
  return useSyncExternalStore(subscribe, () => window.location.search, () => "");
}

export function replaceQuery(params: URLSearchParams) {
  const qs = params.toString();
  window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  window.dispatchEvent(new Event(EVENT));
}
