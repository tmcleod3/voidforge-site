import { shell } from "@/lib/inline";
import { CopyButton } from "./copy-button";

const STATUS = /^(PASS|FAIL|note)\b|^(M\d+ )(PASS|FAIL)\b/;

/** Output recorded by scripts/sync-voidforge.mjs. PASS and FAIL are words, so colour is never the only signal. */
export function Terminal({ command, output, caption }: { command?: string; output: string; caption?: string }) {
  return (
    <figure className="term">
      <pre>
        {command && <><span className="term-cmd">$ {shell(command)}</span>{"\n"}</>}
        {output.split("\n").map((line, i) => {
          const status = line.match(STATUS);
          const word = status?.[1] ?? status?.[3];
          const lead = status?.[2] ?? "";
          return (
            <span key={i}>
              {word ? <>{lead}<b data-status={word}>{word}</b>{line.slice(lead.length + word.length)}</> : line}
              {"\n"}
            </span>
          );
        })}
      </pre>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** Commands the reader is meant to run. */
export function Commands({ lines, label }: { lines: string[]; label: string }) {
  const text = lines.join("\n");
  return (
    <div className="cmds">
      <pre><code>{shell(text)}</code></pre>
      <CopyButton text={text} label={label} />
    </div>
  );
}
