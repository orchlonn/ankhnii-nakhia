import type { CSSProperties } from "react";
import Image, { type StaticImageData } from "next/image";

/**
 * A 3D object, drawn beforehand with its light and shadow, so the browser only
 * has to move a picture. Always decoration: the text beside it says it all.
 */
export default function Object3d({
  src,
  sizes,
  className = "",
  style,
  eager = false,
  first = false,
}: {
  src: StaticImageData;
  sizes: string;
  className?: string;
  style?: CSSProperties;
  /** Load it with the page, for the first screen. */
  eager?: boolean;
  /** Load it ahead of everything else, for the one the page opens with. */
  first?: boolean;
}) {
  return (
    <Image
      src={src}
      alt=""
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={first ? "high" : undefined}
      draggable={false}
      className={`pointer-events-none select-none ${className}`}
      style={style}
    />
  );
}
