import type { Metadata } from "next";
import Link from "next/link";
import { Poster } from "@/components/comic";
import { REPO_URL } from "@/data/site";
import { formatDate, vf } from "@/data/voidforge";
import { inline } from "@/lib/inline";

export const metadata: Metadata = {
  title: "Changelog",
  description: `What changed in VoidForge ${vf.version}, and every earlier release.`,
  alternates: { canonical: "/changelog" },
};

type Item = { text: string; children: string[] };

/** A release entry uses paragraphs and bullets nested one level. Anything else fails the build. */
function parseEntry(body: string) {
  const paragraphs: string[] = [];
  const items: Item[] = [];
  let after = "";
  for (const line of body.split("\n")) {
    if (!line.trim()) continue;
    if (line.startsWith("- ")) items.push({ text: line.slice(2), children: [] });
    else if (line.startsWith("  - ") && items.length) items[items.length - 1].children.push(line.slice(4));
    else if (line.startsWith("  ") && items.length) after = line.trim();
    else if (/^[A-Za-z`*]/.test(line)) paragraphs.push(line);
    else throw new Error(`Changelog line not understood: ${line}`);
  }
  return { paragraphs, items, after };
}

const byMajor = new Map<string, typeof vf.earlier>();
for (const release of vf.earlier) {
  const major = release.version.split(".")[0];
  byMajor.set(major, [...(byMajor.get(major) ?? []), release]);
}

function ReleaseNotes({ release }: { release: (typeof vf.releases)[number] }) {
  const { paragraphs, items, after } = parseEntry(release.body);
  return (
    <section className="page stack">
      <h2>Version {release.version}</h2>
      <p className="dateline"><time dateTime={release.date}>{formatDate(release.date)}</time></p>
      {paragraphs.map((p) => <p key={p}>{inline(p)}</p>)}
      <ul className="bullets">
        {items.map((item) => (
          <li key={item.text}>
            {inline(item.text)}
            {item.children.length > 0 && <ul>{item.children.map((c) => <li key={c}>{inline(c)}</li>)}</ul>}
          </li>
        ))}
      </ul>
      {after && <p>{inline(after)}</p>}
    </section>
  );
}

export default function ChangelogPage() {
  return (
    <>
      <Poster title="title-changelog" alt="Changelog" ink="green" art="council" artAlt="A planning table: a man in a suit, a scarred old soldier and a young officer over a map, with a winged creature behind them">
        <p>What changed in version {vf.version.split(".")[0]}, and every release before it.</p>
        <p>Using version 23? <Link href="/upgrade">Start with the upgrade steps</Link>.</p>
      </Poster>

      {vf.releases.map((r) => <ReleaseNotes key={r.version} release={r} />)}

      <section className="page stack">
        <h2>Earlier releases</h2>
        <p>
          These describe software that version 24 replaced. The full notes are in{" "}
          <a href={`${REPO_URL}/blob/main/CHANGELOG.md`}>the repo&rsquo;s changelog</a>.
        </p>
        <div>
          {[...byMajor].map(([major, releases]) => (
            <details key={major}>
              <summary>Version {major}, {releases.length} {releases.length === 1 ? "release" : "releases"}</summary>
              <ul className="releases">
                {releases.map((r) => (
                  <li key={r.version}>
                    <strong>{r.version}</strong>
                    <time dateTime={r.date}>{formatDate(r.date)}</time>
                    <span>{inline(r.title)}</span>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
