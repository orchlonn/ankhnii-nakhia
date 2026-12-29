"use client";

import { memo, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import type { StaticImageData } from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Awake from "./Awake";
import PauseButton from "./PauseButton";
import Photo from "./Photo";
import { startAgain } from "./startAgain";

/** The least there is to scroll beyond the screen, in pixels, so that a strong swipe has room. */
const SPARE = 1500;

/** The distance from the edge of the screen to where a photo lines up with the text. */
const edgeOf = (row: HTMLElement) => parseFloat(getComputedStyle(row).scrollPaddingLeft);

/** All the photos once. Without a label they are a repeat, which only fills the row. */
const PhotoSet = memo(function PhotoSet({
  photos,
  label,
  near,
  className = "",
}: {
  photos: StaticImageData[];
  label?: string;
  near: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden={!label || undefined}
      className={`flex shrink-0 gap-(--gap) pe-(--gap) ${className}`}
    >
      {photos.map((photo, i) => (
        <Photo
          key={photo.src}
          src={photo}
          alt={label ? `${label} ${i + 1}` : ""}
          sizes="(min-width: 64rem) 44vw, 90vw"
          loading={near ? "eager" : "lazy"}
          className="h-(--strip-height) w-auto max-w-[84vw] shrink-0 rounded-card object-cover"
        />
      ))}
    </div>
  );
});

/**
 * Photos side by side, as tall as each other, that drift by without end. The
 * drift is CSS on top of an ordinary scroll area, so swiping, trackpads and
 * arrow keys all work. Scrolling by a whole set of photos changes nothing you
 * can see, which is how the row never runs out in either direction.
 */
export default function PhotoStrip({
  photos,
  label,
  previousLabel,
  nextLabel,
  pauseLabel,
  playLabel,
  height = "clamp(15rem, 32vw, 28rem)",
}: {
  photos: StaticImageData[];
  label: string;
  previousLabel: string;
  nextLabel: string;
  pauseLabel: string;
  playLabel: string;
  height?: string;
}) {
  const row = useRef<HTMLDivElement>(null);
  /** The width of one set of photos. */
  const lap = useRef(0);
  const touching = useRef(false);
  /** The photo that a button is moving the row to. */
  const target = useRef<number>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  /** How many sets it takes to scroll through. Until the row is measured there is only one. */
  const [sets, setSets] = useState(0);
  const [near, setNear] = useState(false);
  const [paused, setPaused] = useState(false);
  const endless = sets > 0;

  useEffect(() => {
    const el = row.current;
    const set = el?.querySelector("img")?.parentElement;
    if (!el || !set) return;
    const ro = new ResizeObserver(() => {
      const { width } = set.getBoundingClientRect();
      if (!width) return;
      lap.current = width;
      setSets(Math.ceil((el.clientWidth + SPARE) / width) + 1);
    });
    ro.observe(el);
    ro.observe(set);
    // The browser cannot tell that the drift will bring in a photo, so all of them load early.
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), {
      rootMargin: "100% 0px",
    });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
      clearTimeout(timer.current);
    };
  }, []);

  /** Moves the row by whole sets to where there is about as much of it on either side. */
  const recentre = (el: HTMLElement, from = el.scrollLeft) => {
    const middle = (el.scrollWidth - el.clientWidth) / 2;
    const to = from - Math.round((from - middle) / lap.current) * lap.current;
    if (to !== el.scrollLeft) el.scrollLeft = to;
  };

  // When the row becomes endless, the photos stay where they were.
  useLayoutEffect(() => {
    const el = row.current;
    if (el && endless) recentre(el, el.scrollLeft - edgeOf(el));
  }, [endless]);

  /** Comes to rest after a swipe or a button. A moment later the drift goes on. */
  const settle = () => {
    clearTimeout(timer.current);
    if (touching.current) return;
    timer.current = setTimeout(() => {
      const el = row.current;
      if (!el) return;
      target.current = null;
      if (endless) recentre(el);
      timer.current = setTimeout(() => el.removeAttribute("data-held"), 2500);
    }, 150);
  };

  /** Lines up the next photo with the text, or the one before. */
  const step = (direction: 1 | -1) => {
    const el = row.current;
    if (!el) return;
    const edge = el.getBoundingClientRect().left + edgeOf(el);
    const ahead = [...el.querySelectorAll("img")].map(
      (photo) => photo.getBoundingClientRect().left - edge
    );
    const nearest = ahead.reduce(
      (best, x, i) => (Math.abs(x) < Math.abs(ahead[best]) ? i : best),
      0
    );
    const next = (target.current ?? nearest) + direction;

    // Where the row would run out on the way, it first moves by a set, one way or the other.
    const left = el.scrollLeft;
    const most = el.scrollWidth - el.clientWidth;
    const turn = [0, 1, -1].find((n) => {
      const from = left + n * lap.current;
      const to = left + ahead[next + n * photos.length];
      return Math.min(from, to) >= 0 && Math.max(from, to) <= most;
    });
    const photo = next + (turn ?? 0) * photos.length;
    if (!(photo in ahead)) return;
    if (turn) el.scrollLeft = left + turn * lap.current;
    target.current = photo;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: left + ahead[photo], behavior: calm ? "auto" : "smooth" });
    settle();
  };

  const touch = (down: boolean) => {
    touching.current = down;
    if (down) row.current?.setAttribute("data-held", "");
    settle();
  };

  return (
    <Awake>
      <div
        ref={row}
        role="group"
        aria-label={label}
        tabIndex={0}
        data-paused={paused}
        onScroll={settle}
        onTouchStart={() => touch(true)}
        onTouchEnd={() => touch(false)}
        onTouchCancel={() => touch(false)}
        className={`strip flex scroll-px-(--edge) overflow-x-auto overscroll-x-contain py-1 ${
          endless ? "" : "ps-(--edge) pe-[calc(var(--edge)-var(--gap))]"
        }`}
        style={
          {
            "--strip-height": height,
            "--sets": sets,
            "--ratio": photos.reduce((sum, { width, height }) => sum + width / height, 0),
          } as CSSProperties
        }
      >
        <div className={`strip-window shrink-0 ${endless ? "overflow-clip" : ""}`}>
          <div
            className={`flex w-max ${endless ? "strip-track relative" : ""}`}
            onAnimationEnd={startAgain}
          >
            {Array.from({ length: sets + 1 }, (_, i) => {
              const original = i === Math.floor(sets / 2);
              return (
                <PhotoSet
                  key={original ? "original" : i}
                  photos={photos}
                  label={original ? label : undefined}
                  near={near}
                  className={endless && i === sets ? "absolute inset-y-0 start-full" : ""}
                />
              );
            })}
          </div>
        </div>
      </div>
      <div className="shell mt-5 flex gap-2">
        <button
          type="button"
          aria-label={previousLabel}
          onClick={() => step(-1)}
          className="btn btn-deep size-13 min-h-0 p-0"
        >
          <ArrowLeft aria-hidden className="size-5" strokeWidth={2.25} />
        </button>
        <button
          type="button"
          aria-label={nextLabel}
          onClick={() => step(1)}
          className="btn btn-deep size-13 min-h-0 p-0"
        >
          <ArrowRight aria-hidden className="size-5" strokeWidth={2.25} />
        </button>
        <PauseButton
          paused={paused}
          onToggle={() => setPaused(!paused)}
          pauseLabel={pauseLabel}
          playLabel={playLabel}
          className="size-13"
        />
      </div>
    </Awake>
  );
}
