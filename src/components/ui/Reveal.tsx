"use client";

import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { isRestoring } from "./restoring";

const WAIT_MS = 500;

/** Resolves once the pictures inside can be drawn at once, or when the wait is over. */
function picturesReady(el: HTMLElement) {
  const pictures = [...el.querySelectorAll("img")].filter((img) => !img.closest(".strip"));
  return Promise.race([
    Promise.allSettled(pictures.map((img) => img.decode())),
    new Promise((resolve) => setTimeout(resolve, Number(el.dataset.reveal) || WAIT_MS)),
  ]);
}

// One observer serves every reveal on the page.
let observer: IntersectionObserver | null = null;

function getObserver() {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        // Anything already scrolled past counts as seen.
        if (!isIntersecting && boundingClientRect.top > 0) continue;
        observer?.unobserve(target);
        picturesReady(target as HTMLElement).then(() => target.setAttribute("data-in", ""));
      }
    },
    { rootMargin: "0px 0px -12% 0px" }
  );
  return observer;
}

/**
 * Plays the entrance of everything inside it the first time it scrolls into
 * view: `.enter`, `.pop`, and the objects of a first screen. The movement lives
 * in globals.css; this only sets `data-in`, so nothing re-renders.
 */
export default function Reveal({
  children,
  className,
  style,
  wait = WAIT_MS,
  first = false,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** The longest to hold back for pictures that are still loading, in milliseconds. */
  wait?: number;
  /** For words on the first screen: they arrive with the page, before any script has loaded. */
  first?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  // Before paint, so a restored page never shows its hidden state.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || first) return;
    if (isRestoring()) {
      el.setAttribute("data-in", "");
      return;
    }
    const io = getObserver();
    io.observe(el);
    return () => io.unobserve(el);
  }, [first]);

  return (
    <div
      ref={ref}
      data-reveal={first ? "first" : wait}
      data-in={first ? "" : undefined}
      className={className}
      style={style}
    >
      {children}
    </div>
  );
}
