"use client";

import { useEffect, useRef, useState } from "react";

const FILLER = new Set(["a", "after", "an", "and", "at", "but", "for", "in", "is", "my", "of", "on", "the", "to", "when", "with"]);
const EXAMPLES = ["redirect loop", "crash", "webhook", "rsync", "mock"];

/**
 * Filters the lesson list that the server already rendered, by hiding rows. The list is complete
 * without this component, and React never re-renders those rows, so changing `hidden` is safe.
 */
export function LessonSearch({ total }: { total: number }) {
  const [query, setQuery] = useState("");
  const [checksOnly, setChecksOnly] = useState(false);
  const [shown, setShown] = useState(total);
  const ready = useRef(false);

  useEffect(() => {
    if (!ready.current) {
      ready.current = true;
      const fromUrl = new URLSearchParams(window.location.search).get("q");
      if (fromUrl) {
        setQuery(fromUrl);
        return;
      }
    }
    const terms = query.toLowerCase().split(/\s+/).filter((t) => t && !FILLER.has(t));
    let count = 0;
    document.querySelectorAll<HTMLElement>("[data-lesson-area]").forEach((section) => {
      let inArea = 0;
      section.querySelectorAll<HTMLElement>("[data-search]").forEach((row) => {
        const text = row.dataset.search ?? "";
        const match = terms.every((t) => text.includes(t)) && (!checksOnly || row.dataset.check === "true");
        row.hidden = !match;
        if (match) inArea++;
      });
      section.hidden = inArea === 0;
      count += inArea;
    });
    setShown(count);
    const url = new URL(window.location.href);
    if (query) url.searchParams.set("q", query);
    else url.searchParams.delete("q");
    if (url.href !== window.location.href) window.history.replaceState(null, "", url);
  }, [query, checksOnly]);

  return (
    <div className="search needs-js" role="search">
      <label htmlFor="q">Describe the symptom</label>
      <input id="q" type="search" value={query} autoComplete="off" spellCheck={false}
        onChange={(e) => setQuery(e.target.value)} />
      <div className="search-row">
        <label className="search-check">
          <input type="checkbox" checked={checksOnly} onChange={(e) => setChecksOnly(e.target.checked)} />
          Only lessons with a shell check
        </label>
        <p aria-live="polite">{shown === total ? `${total} lessons` : `${shown} of ${total} lessons`}</p>
      </div>
      {shown === 0 && (
        <div className="search-empty">
          <p>No lesson matches. Try fewer words, or one of these:</p>
          <ul>
            {EXAMPLES.map((e) => (
              <li key={e}>
                <button type="button" onClick={() => { setChecksOnly(false); setQuery(e); }}>{e}</button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
