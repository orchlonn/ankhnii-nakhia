"use client";

import { useEffect, useRef, type ReactNode } from "react";

// One observer for every reveal on the page.
let observer: IntersectionObserver | null = null;

function getObserver() {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        // Anything already scrolled past counts as seen.
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
        entry.target.setAttribute("data-in", "");
        observer?.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px" }
  );
  return observer;
}

/**
 * Shows its content the first time it scrolls into view. The motion lives in
 * globals.css; this only sets `data-in`, so nothing re-renders.
 *
 * - `rise`: the block fades up
 * - `group`: each direct child fades up in turn
 * - `leaf`: the child, a `.leaf` photo, opens from a closed leaf
 */
export default function Reveal({
  children,
  variant = "rise",
  className,
}: {
  children: ReactNode;
  variant?: "rise" | "group" | "leaf";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = getObserver();
    io.observe(el);
    return () => io.unobserve(el);
  }, []);

  return (
    <div ref={ref} data-reveal={variant} className={className}>
      {children}
    </div>
  );
}
