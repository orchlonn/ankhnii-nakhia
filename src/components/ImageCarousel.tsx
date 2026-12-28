"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";

const INTERVAL_MS = 5000;
const SWIPE_PX = 40;

export default function ImageCarousel({ images, alt }: { images: string[]; alt: string }) {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const touchStart = useRef<number | null>(null);
  const t = useTranslations("controls");

  const count = images.length;
  const step = (by: number) => setCurrent((c) => (c + by + count) % count);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // `current` is a dependency so that every slide gets its full time.
  useEffect(() => {
    if (!playing || held || !onScreen) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setCurrent((c) => (c + 1) % count), INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [playing, held, onScreen, current, count]);

  const button =
    "grid size-11 cursor-pointer place-items-center rounded-full text-pine transition-colors duration-150 hover:bg-mist";

  return (
    <div
      ref={root}
      role="group"
      aria-label={alt}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div
        className="leaf relative aspect-[4/3] touch-pan-y overflow-hidden bg-mist"
        onTouchStart={(e) => {
          touchStart.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStart.current === null) return;
          const moved = e.changedTouches[0].clientX - touchStart.current;
          touchStart.current = null;
          if (Math.abs(moved) > SWIPE_PX) step(moved < 0 ? 1 : -1);
        }}
      >
        {images.map((src, i) => {
          const shown = i === current;
          return (
            <Image
              key={src}
              src={src}
              alt={`${alt} ${i + 1}`}
              aria-hidden={!shown}
              fill
              sizes="(min-width: 1280px) 584px, (min-width: 1024px) 48vw, 100vw"
              className={`object-cover transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
                shown ? "opacity-100" : "scale-105 opacity-0"
              }`}
            />
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-center gap-1">
        <button type="button" onClick={() => step(-1)} aria-label={t("previous")} className={button}>
          <ChevronLeft className="size-5" />
        </button>
        <span className="min-w-14 text-center tabular-nums text-ink">
          {current + 1} / {count}
        </span>
        <button type="button" onClick={() => step(1)} aria-label={t("next")} className={button}>
          <ChevronRight className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? t("pause") : t("play")}
          className={`${button} motion-reduce:hidden`}
        >
          {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
        </button>
      </div>
    </div>
  );
}
