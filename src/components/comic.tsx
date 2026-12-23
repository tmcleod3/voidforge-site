import type { ReactNode } from "react";
import sizes from "@/data/art.json";

export type ArtName = keyof typeof sizes;

/** A picture cut by scripts/make-art.mjs. `at` is the CSS width it is shown at, for choosing a file. */
export function Art({ name, alt, at, eager, className }: { name: string; alt: string; at?: string; eager?: boolean; className?: string }) {
  const files = (sizes as Record<string, number[][]>)[name];
  if (!files) throw new Error(`No art called "${name}". See scripts/make-art.mjs`);
  const url = (width: number) => `/images/comic/${name}-${width}.avif`;
  const [width, height] = files[files.length - 1];
  return (
    // The site is a static export, so next/image has nothing to resize with.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={url(files[0][0])}
      srcSet={files.length > 1 ? files.map(([w]) => `${url(w)} ${w}w`).join(", ") : undefined}
      sizes={files.length > 1 ? at : undefined}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

/** A sheet of newsprint lying in the void. */
export function Page({ folio, id, label, children }: { folio: number; id?: string; label: string; children: ReactNode }) {
  return (
    <section className="page" id={id} aria-labelledby={label}>
      {children}
      <p className="folio" aria-hidden="true">{folio}</p>
    </section>
  );
}

export function Balloon({ children, tail = "left" }: { children: ReactNode; tail?: "left" | "right" | "none" }) {
  return <blockquote className="balloon" data-tail={tail}><p>{children}</p></blockquote>;
}

/** Decoration only: anything it says must also be said in the text. */
export function Burst({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`burst ${className}`} aria-hidden="true"><span>{children}</span></span>;
}
