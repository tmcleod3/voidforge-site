/** Escapes <, > and & so that a value can never close the script tag. */
const safe = (value: unknown) =>
  JSON.stringify(value).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safe({ "@context": "https://schema.org", ...data }) }} />;
}
