"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import Awake from "./Awake";
import PauseButton from "./PauseButton";
import { startAgain } from "./startAgain";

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

  return (
    <Awake>
      <div
        data-paused={paused}
        className="marquee relative overflow-hidden"
        style={{ "--duration": `${seconds}s` } as CSSProperties}
      >
        <div className="marquee-track" onAnimationEnd={startAgain}>
          <div className="flex shrink-0 justify-around">{children}</div>
          <div aria-hidden className="marquee-copy flex shrink-0 justify-around">
            {children}
          </div>
        </div>
        {/* The row fades out towards the edges of the screen. */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[9vw] bg-linear-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[9vw] bg-linear-to-l from-white to-transparent" />
      </div>
      <PauseButton
        paused={paused}
        onToggle={() => setPaused(!paused)}
        pauseLabel={pauseLabel}
        playLabel={playLabel}
        className="mx-auto mt-5 size-12"
      />
    </Awake>
  );
}
