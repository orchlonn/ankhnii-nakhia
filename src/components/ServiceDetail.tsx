import type { ReactNode } from "react";
import PageBanner from "./PageBanner";
import PageMain from "./PageMain";
import PhotoStrip from "./PhotoStrip";
import Reveal from "./Reveal";

/** Shared layout of the service pages: banner, text, then a strip of photos. */
export default function ServiceDetail({
  title,
  heading,
  banner,
  images,
  children,
}: {
  title: string;
  heading: string;
  banner?: string;
  images: string[];
  children: ReactNode;
}) {
  // The pharmacy heading only repeats the banner title.
  const showHeading = heading !== title;

  return (
    <PageMain>
      <PageBanner title={title} image={banner} />
      <section className="bg-white py-16 sm:py-24">
        <Reveal
          className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
            showHeading
              ? "grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16"
              : ""
          }`}
        >
          {showHeading && (
            <h2 className="font-serif text-3xl font-bold leading-snug text-ink sm:text-4xl">
              {heading}
            </h2>
          )}
          <div className="max-w-prose space-y-5 text-lg leading-[1.8]">{children}</div>
        </Reveal>
        <div className="mt-14 sm:mt-20">
          <PhotoStrip images={images} alt={title} />
        </div>
      </section>
    </PageMain>
  );
}
