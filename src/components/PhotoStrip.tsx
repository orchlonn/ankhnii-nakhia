import Image from "next/image";
import Marquee from "./Marquee";
import Reveal from "./Reveal";

export default function PhotoStrip({ images, alt }: { images: string[]; alt: string }) {
  return (
    <Reveal>
      <Marquee seconds={images.length * 9}>
        {/* Short sets repeat so one copy is always wider than the screen. */}
        {Array.from({ length: Math.ceil(9 / images.length) }, () => images)
          .flat()
          .map((src, i) => (
            <div key={i} className="shrink-0 pr-5">
              <div className="leaf-sm relative h-48 w-72 overflow-hidden bg-mist sm:h-56 sm:w-84">
                <Image
                  src={src}
                  alt={i < images.length ? `${alt} ${i + 1}` : ""}
                  fill
                  sizes="336px"
                  className="object-cover"
                />
              </div>
            </div>
          ))}
      </Marquee>
    </Reveal>
  );
}
