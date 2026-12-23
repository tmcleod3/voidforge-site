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

const LETTERING = {
  "title-lessons": [1773, 366], "title-how": [2099, 365], "title-install": [1059, 367],
  "title-upgrade": [1246, 367], "title-changelog": [1594, 354], "title-lost": [2061, 372],
} as const;

/** The film poster that opens every page but home: a sunburst, the title from scripts/make-lettering.py, and a picture. */
export function Poster({ title, alt, after, ink, art, artAlt, says, children }: {
  title: keyof typeof LETTERING; alt: string; after?: string; ink: string; art: ArtName; artAlt: string; says?: string; children: ReactNode;
}) {
  const [width, height] = LETTERING[title];
  return (
    <header className="poster" data-ray={ink}>
      <div className="poster-main">
        <h1>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/images/comic/${title}.svg`} alt={alt} width={width} height={height}
            style={{ width: `min(100%, ${(8.5 * width / height).toFixed(1)}rem)` }} />
          {after && <span>{after}</span>}
        </h1>
        <div className="poster-text">{children}</div>
      </div>
      <div className="poster-art panel">
        <Art name={art} alt={artAlt} at="(min-width: 60rem) 24rem, 100vw" eager />
        {says && <Balloon>{says}</Balloon>}
      </div>
    </header>
  );
}

/** A crew member presenting the part of the site their skill does. The line is one of Tom's. */
export function Host({ art, alt, says }: { art: ArtName; alt: string; says: string }) {
  return (
    <div className="host panel">
      <Art name={art} alt={alt} at="(min-width: 60rem) 18rem, 90vw" />
      <Balloon>{says}</Balloon>
    </div>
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
