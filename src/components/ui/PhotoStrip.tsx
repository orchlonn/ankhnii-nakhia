"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { StaticImageData } from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Photo from "./Photo";

/**
 * Photos side by side, as tall as each other. It is an ordinary scroll area, so
 * swiping, trackpads and arrow keys all work.
 */
export default function PhotoStrip({
  photos,
  label,
  previousLabel,
  nextLabel,
  height = "clamp(15rem, 32vw, 28rem)",
}: {
  photos: StaticImageData[];
  label: string;
  previousLabel: string;
  nextLabel: string;
  height?: string;
}) {
  const strip = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = strip.current;
    const first = el?.firstElementChild;
    const last = el?.lastElementChild;
    if (!first || !last) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const { target, intersectionRatio } of entries) {
          const shown = intersectionRatio > 0.9;
          if (target === first) setAtStart(shown);
          if (target === last) setAtEnd(shown);
        }
      },
      { root: el, threshold: [0, 0.9] }
    );
    io.observe(first);
    io.observe(last);
    return () => io.disconnect();
  }, []);

  const step = (direction: 1 | -1) => {
    const el = strip.current;
    el?.scrollBy({ left: direction * el.clientWidth * 0.7, behavior: "smooth" });
  };

  return (
    <div>
      <div
        ref={strip}
        role="group"
        aria-label={label}
        tabIndex={0}
        className="strip flex snap-x snap-proximity scroll-px-(--edge) gap-3 overflow-x-auto overscroll-x-contain px-(--edge) py-1 lg:gap-4"
        style={{ "--strip-height": height } as CSSProperties}
      >
        {photos.map((photo, i) => (
          <Photo
            key={photo.src}
            src={photo}
            alt={`${label} ${i + 1}`}
            sizes="(min-width: 64rem) 44vw, 90vw"
            className="h-(--strip-height) w-auto max-w-[84vw] shrink-0 snap-start rounded-card object-cover"
          />
        ))}
      </div>
      <div className={`shell mt-5 flex gap-2 ${atStart && atEnd ? "invisible" : ""}`}>
        {(
          [
            [-1, previousLabel, atStart, ArrowLeft],
            [1, nextLabel, atEnd, ArrowRight],
          ] as const
        ).map(([direction, name, spent, Icon]) => (
          <button
            key={direction}
            type="button"
            aria-label={name}
            aria-disabled={spent}
            onClick={() => step(direction)}
            className="btn btn-deep size-13 min-h-0 p-0 aria-disabled:cursor-default aria-disabled:opacity-35"
          >
            <Icon aria-hidden className="size-5" strokeWidth={2.25} />
          </button>
        ))}
      </div>
    </div>
  );
}
