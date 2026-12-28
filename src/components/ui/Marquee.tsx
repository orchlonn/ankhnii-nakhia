"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";

/** Endless rows that slide in opposite directions. Hovering holds them, the button stops them. */
export default function Marquee({
  rows,
  seconds = 70,
  pauseLabel,
  playLabel,
}: {
  rows: ReactNode[];
  seconds?: number;
  pauseLabel: string;
  playLabel: string;
}) {
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Icon = paused ? Play : Pause;

  return (
    <div ref={root}>
      <div className="grid gap-4">
        {rows.map((row, i) => (
          <div
            key={i}
            data-paused={paused || !onScreen}
            className={`marquee overflow-hidden ${i % 2 ? "marquee-reverse" : ""}`}
            style={{ "--duration": `${seconds}s` } as CSSProperties}
          >
            <div className="marquee-track">
              <div className="flex shrink-0 justify-around">{row}</div>
              <div aria-hidden className="marquee-copy flex shrink-0 justify-around">
                {row}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="shell mt-6 motion-reduce:hidden">
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? playLabel : pauseLabel}
          className="btn btn-white size-12 min-h-0 p-0"
        >
          <Icon aria-hidden className="size-5" />
        </button>
      </div>
    </div>
  );
}
