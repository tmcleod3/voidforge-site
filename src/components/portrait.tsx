import { portrait } from "@/data/crew";

/** A crew portrait, printed in the cover's two inks. Pass `sizes` for the six that also come at 400 pixels. */
export function Portrait({ name, sizes }: { name: string; sizes?: string }) {
  const { file, alt } = portrait(name);
  const src = `/images/crew/${file}-192.webp`;
  return (
    // The site is a static export, so next/image has nothing to resize with.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="portrait"
      src={src}
      srcSet={sizes && `${src} 192w, /images/crew/${file}-400.webp 400w`}
      sizes={sizes}
      alt={alt}
      width={192}
      height={192}
      loading="lazy"
      decoding="async"
    />
  );
}
