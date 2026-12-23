import { Fragment, type ReactNode } from "react";

/** Command text that wraps between words only. Browsers otherwise break after a hyphen and split flags in two. */
export function shell(text: string): ReactNode {
  return text.split(/(\s+)/).map((word, i) => (word.includes("-") ? <span className="word" key={i}>{word}</span> : word));
}

/** Renders the inline markdown the lessons use: `code`, **bold** and *emphasis*. */
export function inline(text: string): ReactNode {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g).map((part, i) => {
    if (part.startsWith("`") && part.length > 2) return <code key={i}>{shell(part.slice(1, -1))}</code>;
    if (part.startsWith("**") && part.length > 4) return <strong key={i}>{inline(part.slice(2, -2))}</strong>;
    if (part.startsWith("*") && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

/** Lesson fields start in lower case because they follow a label in the source. Identifiers keep their case. */
export const sentence = (text: string) => text.replace(/^[a-z][a-z'’,-]*(?=\s)/, (w) => w[0].toUpperCase() + w.slice(1));

/** The first whole sentences of a text, up to about 240 characters, for lists. */
export function opening(text: string): string {
  const [first, ...rest] = text.split(/(?<=[.!?])\s+(?=[A-Z`])/);
  let out = first;
  for (const next of rest) {
    if (out.length + next.length > 240) break;
    out += ` ${next}`;
  }
  return out;
}

/** The same text with its markdown marks removed, for titles, metadata and search. */
export const plain = (text: string) => text.replace(/`([^`]+)`/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\*([^*\s][^*]*)\*/g, "$1");
