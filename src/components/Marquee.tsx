"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";

/** An endless strip that can be paused. Items need their own trailing space. */
export default function Marquee({
  children,
  seconds = 60,
}: {
  children: ReactNode;
  seconds?: number;
}) {
  const [paused, setPaused] = useState(false);
  const t = useTranslations("controls");

  return (
    <div>
      <div
        className="marquee overflow-hidden"
        data-paused={paused}
        style={{ "--marquee-duration": `${seconds}s` } as CSSProperties}
      >
        <div className="marquee-track">
          <div className="flex shrink-0">{children}</div>
          <div className="marquee-copy flex shrink-0" aria-hidden>
            {children}
          </div>
        </div>
      </div>
      <div className="marquee-toggle mt-4 flex justify-center">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? t("play") : t("pause")}
          className="grid size-11 cursor-pointer place-items-center rounded-full text-pine transition-colors duration-150 hover:bg-mist"
        >
          {paused ? <Play className="size-5" /> : <Pause className="size-5" />}
        </button>
      </div>
    </div>
  );
}
