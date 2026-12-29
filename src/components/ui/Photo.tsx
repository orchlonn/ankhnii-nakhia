import Image, { type ImageProps, type StaticImageData } from "next/image";

const isDataUrl = (url?: string): url is `data:image/${string}` =>
  url !== undefined && url.startsWith("data:image/");

/**
 * An imported photo. While it loads, its tiny preview is stretched over the
 * space. next/image's own "blur" does the same through an SVG filter, which is
 * so slow to draw that it froze page changes for half a second.
 */
export default function Photo({
  src,
  alt,
  ...props
}: Omit<ImageProps, "src" | "placeholder" | "blurDataURL"> & { src: StaticImageData }) {
  const preview = src.blurDataURL;
  return (
    <Image src={src} alt={alt} placeholder={isDataUrl(preview) ? preview : "empty"} {...props} />
  );
}
