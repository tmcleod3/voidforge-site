import Link from "next/link";
import { Art, type ArtName, Balloon, Burst } from "@/components/comic";
import { Commands } from "@/components/terminal";
import { portrait, reviewers, voices } from "@/data/crew";
import { getLesson, lessonPath, vf } from "@/data/voidforge";

/** Batman has no skill of his own: his job is the fix in this lesson. */
const PLANTED = getLesson("VF-38");

function Face({ name, at }: { name: string; at?: string }) {
  const { art, alt } = portrait(name);
  return <Art name={art as ArtName} alt={alt} at={at} />;
}

const Job = ({ v }: { v: (typeof voices)[number] }) => (
  <p>{v.does} {v.command ? <code>{v.command}</code> : <Link href={lessonPath(PLANTED.id)}>Lesson {PLANTED.id}</Link>}</p>
);

/** Home: each skill as an issue with its own cover. */
export function CrewCovers() {
  return (
    <ul className="grid covers">
      {voices.map((v) => (
        <li key={v.name} className="issue" data-universe={v.universe}>
          <h3>{v.name}</h3>
          <div className="issue-art">
            <Face name={v.name} at="(min-width: 60rem) 24rem, (min-width: 40rem) 45vw, 90vw" />
            <Balloon>{v.says}</Balloon>
            <Burst className="issue-bang">{v.bang}</Burst>
          </div>
          <Job v={v} />
        </li>
      ))}
    </ul>
  );
}

/** How it works: the whole crew, as the picture they star in. */
export function Crew() {
  const { refuters, universes, example } = vf.crew;
  return (
    <section className="comic void film" id="cast" aria-labelledby="cast-title">
      <div className="film-card">
        <Art name="crowd" at="100vw" alt="Dozens of heroes in silhouette leaping from the light above a great anvil, while a crowd looks on" />
        <h2 id="cast-title">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/comic/the-crew.svg" alt="The crew" width={1018} height={392} loading="lazy" />
        </h2>
        <p className="film-tag">Nine universes! One forge!</p>
      </div>
      <p className="film-intro">
        VoidForge&rsquo;s skills are run by a crew drawn from nine universes. When six reviewers are at work at once, a
        name tells you who is talking. The crew names the work and never changes the findings.
      </p>

      <ul className="lobby">
        {voices.map((v) => (
          <li key={v.name} className="lobby-card" data-universe={v.universe}>
            <Face name={v.name} at="(min-width: 60rem) 20rem, 90vw" />
            <div>
              <h3>{v.name}</h3>
              <p className="lobby-from">{v.universe}</p>
              <Balloon tail="none">{v.says}</Balloon>
              <Job v={v} />
            </div>
          </li>
        ))}
      </ul>

      <div className="reel-head">
        <h3 className="title">Thanos brings reviewers!</h3>
        <p>Each one looks at the change for one thing only.</p>
      </div>
      <ul className="reel">
        {reviewers.map((r) => (
          <li key={r.lens}><Face name={r.name} at="(min-width: 60rem) 13rem, 60vw" /><strong>{r.name}</strong><span>{r.does}</span></li>
        ))}
      </ul>

      <div className="reel-head">
        <h3 className="title">Then the villains arrive!</h3>
        <p>Every serious finding goes to an adversary who tries to prove it wrong. They are called in this order.</p>
      </div>
      <ol className="reel reel-villains">
        {refuters.map((r) => (
          <li key={r.name}><Face name={r.name} at="(min-width: 60rem) 15rem, 60vw" /><strong>{r.name}</strong><span>{r.universe}</span></li>
        ))}
      </ol>

      <div className="page film-page">
        <div className="film-off">
          <h3 className="title">Everyone else gets a name too</h3>
          <p>
            Any other agent Claude starts is named from the universe that does its kind of work. The name comes first, as
            in &ldquo;{example.label}&rdquo;. A report may open with one line in character, and no more:
          </p>
          <Balloon tail="none">{example.report}</Balloon>
          <p>
            This costs about 120 tokens a session. To stop it from the next session on, run this in Claude Code. Reviews
            keep their own names.
          </p>
          <Commands lines={["/voidforge:cast off"]} label="the command that turns the crew off" />
          <p>
            <code>/voidforge:cast on</code> brings them back. The characters belong to their creators and owners, who
            have no part in VoidForge.
          </p>
        </div>
        <ul className="universes">
          {universes.map((u) => (
            <li key={u.name} data-universe={u.name}>
              <Face name={u.lead} at="8rem" />
              <div><strong>{u.name}</strong><span>{u.work[0].toUpperCase() + u.work.slice(1)}</span><span>Lead: {u.lead}</span></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
