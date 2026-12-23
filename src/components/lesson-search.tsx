"use client";

import { useEffect, useRef, useState } from "react";
import { queryGroups, score } from "@/lib/search";

const EXAMPLES = ["redirect loop", "crash", "webhook", "rsync", "mock"];

/**
 * Filters the lesson list that the server already rendered, by hiding rows. The list is complete
 * without this component, and React never re-renders those rows, so changing `hidden` is safe.
 */
export function LessonSearch({ total }: { total: number }) {
  const [query, setQuery] = useState("");
  const [checksOnly, setChecksOnly] = useState(false);
  const [shown, setShown] = useState(total);
  const [partial, setPartial] = useState(false);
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
    const groups = queryGroups(query);
    const rows = [...document.querySelectorAll<HTMLElement>("[data-search]")].filter((r) => !checksOnly || r.dataset.check === "true");
    const scores = new Map(rows.map((r) => [r, score(r.dataset.search ?? "", groups)]));
    // Rows with every word, or else the rows with the most words.
    const best = Math.max(0, ...scores.values());
    let count = 0;
    document.querySelectorAll<HTMLElement>("[data-lesson-area]").forEach((section) => {
      let inArea = 0;
      section.querySelectorAll<HTMLElement>("[data-search]").forEach((row) => {
        const match = scores.get(row) === best && (best > 0 || groups.length === 0);
        row.hidden = !match;
        if (match) inArea++;
      });
      section.hidden = inArea === 0;
      section.toggleAttribute("data-filtered", groups.length > 0 || checksOnly);
      const areaTotal = section.querySelector<HTMLElement>(".area-head p");
      if (areaTotal) areaTotal.hidden = groups.length > 0 || checksOnly;
      count += inArea;
    });
    setShown(count);
    setPartial(best > 0 && best < groups.length);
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
      {partial && <p >No lesson has all of those words. These come closest.</p>}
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
