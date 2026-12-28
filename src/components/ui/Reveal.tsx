"use client";

import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { isRestoring } from "./restoring";

const PHOTO_WAIT_MS = 500;

/** Resolves once the photos inside can be drawn at once, or after a short wait. */
function photosReady(el: Element) {
  const photos = [...el.querySelectorAll("img")].filter((img) => !img.closest(".strip"));
  return Promise.race([
    Promise.allSettled(photos.map((img) => img.decode())),
    new Promise((resolve) => setTimeout(resolve, PHOTO_WAIT_MS)),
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
        photosReady(target).then(() => target.setAttribute("data-in", ""));
      }
    },
    { rootMargin: "0px 0px -12% 0px" }
  );
  return observer;
}

/**
 * Plays the entrance of every `.enter` inside it (or its own, if it has the
 * class) the first time it scrolls into view. The movement lives in
 * globals.css; this only sets `data-in`, so nothing re-renders.
 */
export default function Reveal({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);

  // Before paint, so a restored page never shows its hidden state.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (isRestoring()) {
      el.setAttribute("data-in", "");
      return;
    }
    const io = getObserver();
    io.observe(el);
    return () => io.unobserve(el);
  }, []);

  return (
    <div ref={ref} data-reveal="" className={className} style={style}>
      {children}
    </div>
  );
}
