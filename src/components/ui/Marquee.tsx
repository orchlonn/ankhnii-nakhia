"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import Awake from "./Awake";

/** A row that slides by without end. Hovering holds it, the button stops it. */
export default function Marquee({
  children,
  seconds = 60,
  pauseLabel,
  playLabel,
}: {
  children: ReactNode;
  seconds?: number;
  pauseLabel: string;
  playLabel: string;
}) {
  const [paused, setPaused] = useState(false);
  const Icon = paused ? Play : Pause;

  return (
    <Awake>
      <div
        data-paused={paused}
        className="marquee relative overflow-hidden"
        style={{ "--duration": `${seconds}s` } as CSSProperties}
      >
        <div className="marquee-track">
          <div className="flex shrink-0 justify-around">{children}</div>
          <div aria-hidden className="marquee-copy flex shrink-0 justify-around">
            {children}
          </div>
        </div>
        {/* The row fades out towards the edges of the screen. */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[9vw] bg-linear-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[9vw] bg-linear-to-l from-white to-transparent" />
      </div>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? playLabel : pauseLabel}
        className="mx-auto mt-5 grid size-12 cursor-pointer place-items-center rounded-full text-deep ring-[1.5px] ring-line transition-colors duration-200 ring-inset hover:bg-mist motion-reduce:hidden"
      >
        <Icon aria-hidden className="size-4.5" />
      </button>
    </Awake>
  );
}
