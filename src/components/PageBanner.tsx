import Image from "next/image";

export default function PageBanner({
  title,
  subtitle,
  image = "/Starting photo except home .jpg",
}: {
  title: string;
  subtitle?: string;
  image?: string;
}) {
  return (
    <section className="overflow-hidden bg-mist">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-12 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:gap-12 lg:px-8">
        <div className="enter-rise">
          <h1 className="hyphens-auto text-balance break-words font-serif text-4xl font-bold leading-[1.15] text-ink sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-lg text-lg leading-relaxed">{subtitle}</p>
          )}
        </div>
        <div className="leaf enter-unfurl relative aspect-[16/9] overflow-hidden">
          <Image
            src={image}
            alt=""
            fill
            preload
            sizes="(min-width: 1280px) 540px, (min-width: 768px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
