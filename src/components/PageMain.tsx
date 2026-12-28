"use client";

/// <reference types="react/canary" />
import { useLayoutEffect, useRef, ViewTransition, type ReactNode } from "react";
import { isRestoring } from "./ui/restoring";

/** The page itself. Moving to another page fades this one into the next. */
export default function PageMain({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  // A page that is gone back to is shown finished, without its entrance.
  useLayoutEffect(() => {
    if (!isRestoring()) return;
    for (const animation of document.getAnimations()) {
      const target = (animation.effect as KeyframeEffect | null)?.target;
      const endless = animation.effect?.getComputedTiming().iterations === Infinity;
      const onScroll = animation.timeline !== document.timeline;
      if (!endless && !onScroll && target && ref.current?.contains(target)) animation.finish();
    }
  }, []);

  return (
    <ViewTransition enter="page" exit="page" default="none">
      <main ref={ref} id="main" tabIndex={-1} className="overflow-x-clip bg-white outline-none">
        {children}
      </main>
    </ViewTransition>
  );
}
