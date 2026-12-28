"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image, { type StaticImageData } from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

/**
 * Photos side by side in one long capsule: only its two ends are round. It is
 * an ordinary scroll area, so swiping, trackpads and arrow keys all work.
 */
export default function PhotoStrip({
  photos,
  label,
  previousLabel,
  nextLabel,
  height = "clamp(15rem, 32vw, 27.5rem)",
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
        className="strip flex snap-x snap-proximity scroll-px-(--strip-inset) gap-2 overflow-x-auto overscroll-x-contain px-(--strip-inset) py-1 [--strip-inset:max(var(--gutter),calc(50vw-45rem+var(--gutter)))]"
        style={{ "--strip-height": height } as CSSProperties}
      >
        {photos.map((photo, i) => (
          <Image
            key={photo.src}
            src={photo}
            alt={`${label} ${i + 1}`}
            placeholder={photo.blurDataURL ? "blur" : "empty"}
            sizes="(min-width: 64rem) 44vw, 90vw"
            className="h-(--strip-height) w-auto max-w-[86vw] shrink-0 snap-start object-cover first:rounded-s-full last:rounded-e-full"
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
            className="btn btn-sky size-14 p-0 aria-disabled:cursor-default aria-disabled:opacity-40"
          >
            <Icon aria-hidden className="size-5" />
          </button>
        ))}
      </div>
    </div>
  );
}
