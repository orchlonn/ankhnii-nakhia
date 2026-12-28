/// <reference types="react/canary" />
import { ViewTransition } from "react";
import Image, { type StaticImageData } from "next/image";

/** The top of every inner page: its title on sky, a photo in from the edge. */
export default function PageBanner({
  title,
  subtitle,
  photo,
  photoAlt = "",
  focus = "50% 50%",
  tall = false,
  morph,
}: {
  title: string;
  subtitle?: string;
  photo?: StaticImageData;
  photoAlt?: string;
  /** Which part of the photo to keep in view, as an object-position. */
  focus?: string;
  tall?: boolean;
  /** Name shared with the same photo on another page, which then travels here. */
  morph?: string;
}) {
  const picture = photo && (
    <div className="absolute inset-0 overflow-hidden rounded-s-full">
      <Image
        src={photo}
        alt={photoAlt}
        fill
        loading="eager"
        fetchPriority="high"
        placeholder={photo.blurDataURL ? "blur" : "empty"}
        sizes="(min-width: 64rem) 50vw, 90vw"
        className="settle object-cover"
        style={{ objectPosition: focus }}
      />
    </div>
  );

  return (
    <section className="relative bg-sky pt-20 lg:pt-28">
      <div
        className={`shell flex flex-col justify-center py-10 lg:py-12 ${
          !photo ? "lg:min-h-80" : tall ? "lg:min-h-[34rem]" : "lg:min-h-[25rem]"
        }`}
      >
        <div className={photo ? "lg:w-1/2 lg:pr-8" : "max-w-4xl"}>
          <h1 className="text-banner text-ink wrap-break-word">
            <span className="line-mask block">
              <span className="block">{title}</span>
            </span>
          </h1>
          {subtitle && (
            <p className="arrive mt-5 max-w-xl text-lg leading-relaxed [--delay:150ms] sm:text-xl">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {picture && (
        <div
          className={`relative ml-[12%] lg:absolute lg:bottom-10 lg:left-[54%] lg:right-0 lg:top-28 lg:ml-0 lg:h-auto ${
            tall ? "h-80" : "h-56 sm:h-72"
          }`}
        >
          {morph ? (
            <ViewTransition name={morph} share="photo" default="none">
              {picture}
            </ViewTransition>
          ) : (
            <div className="slide-home absolute inset-0">{picture}</div>
          )}
        </div>
      )}
      {picture && <div className="h-10 lg:hidden" />}
    </section>
  );
}
