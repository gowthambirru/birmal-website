import Image, { type ImageProps } from "next/image";

// Match the two desktop cards at 1x and 2x, plus high-density and tablet sizes.
const widths = [387, 477, 774, 954, 1161, 1448];
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function CardPhoto({ src, alt, sizes, ...props }: ImageProps) {
  // Only this directory has pre-sized files in the static export.
  if (typeof src !== "string" || !src.startsWith("/images/lifestyle/birmal/")) {
    return <Image {...props} src={src} alt={alt} sizes={sizes} />;
  }

  const stem = basePath + src.replace(/\.webp$/, "");
  const srcSet = widths.map((width) => `${stem}-${width}.avif ${width}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet} sizes={sizes} />
      <Image {...props} src={src} alt={alt} unoptimized width={1448} height={1086} />
    </picture>
  );
}
