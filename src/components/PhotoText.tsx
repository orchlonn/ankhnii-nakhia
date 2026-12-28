import type { ReactNode } from "react";
import Image from "next/image";
import Reveal from "./Reveal";

/** Text beside a photo (or other media). `flip` puts the media first on wide screens. */
export default function PhotoText({
  children,
  image,
  alt = "",
  media,
  flip = false,
  tone = "white",
}: {
  children: ReactNode;
  image?: string;
  alt?: string;
  media?: ReactNode;
  flip?: boolean;
  tone?: "white" | "mist";
}) {
  return (
    <section className={`py-14 sm:py-20 ${tone === "mist" ? "bg-mist" : "bg-white"}`}>
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal>{children}</Reveal>
        <div className={flip ? "lg:-order-1" : undefined}>
          {media ? (
            <Reveal>{media}</Reveal>
          ) : (
            <Reveal variant="leaf">
              <div className="leaf relative aspect-[4/3] overflow-hidden">
                <Image
                  src={image!}
                  alt={alt}
                  fill
                  sizes="(min-width: 1280px) 584px, (min-width: 1024px) 48vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
