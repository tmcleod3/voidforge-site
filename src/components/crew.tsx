import Link from "next/link";
import { Portrait } from "@/components/portrait";
import { Commands } from "@/components/terminal";
import { reviewers, voices } from "@/data/crew";
import { getLesson, lessonPath, vf } from "@/data/voidforge";

/** Batman has no skill of his own: his job is the fix in this lesson. */
const PLANTED = getLesson("VF-38");
const PLANTED_LINE = PLANTED.fix.split(". ").at(-1);

/** Home: faces, names and jobs. */
export function CrewShort() {
  return (
    <ul className="crew-short">
      {voices.map((v) => (
        <li key={v.name}>
          <Portrait name={v.name} sizes="(min-width: 60rem) 11rem, 6rem" />
          <div><h3>{v.name}</h3><p>{v.does}</p></div>
        </li>
      ))}
    </ul>
  );
}

/** How it works: the whole crew. */
export function Crew() {
  const { refuters, universes, example } = vf.crew;
  return (
    <section className="section" id="cast">
      <div className="stack">
        <h2>The crew</h2>
        <p>
          VoidForge&rsquo;s skills are run by a crew drawn from nine universes. When six reviewers are at work at once, a name
          tells you who is talking. The crew names the work and never changes the findings.
        </p>
      </div>

      <ul className="crew">
        {voices.map((v) => (
          <li key={v.name}>
            <Portrait name={v.name} sizes="(min-width: 48rem) 12rem, 7rem" />
            <div className="crew-name">
              <h3>{v.name}</h3>
              <p className="soft">{v.universe}</p>
            </div>
            <div className="crew-job">
              <p className="crew-line">{v.line ?? PLANTED_LINE}</p>
              <p>
                {v.does}{" "}
                {v.command ? <code>{v.command}</code> : <Link href={lessonPath(PLANTED.id)}>Lesson {PLANTED.id}</Link>}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <div className="split crew-teams">
        <div className="stack">
          <h3>Thanos brings reviewers</h3>
          <p>Each one looks at the change for one thing only.</p>
          <ul className="crew-list">
            {reviewers.map((r) => <li key={r.lens}><Portrait name={r.name} /><p><strong>{r.name}</strong><span>{r.does}</span></p></li>)}
          </ul>
        </div>
        <div className="stack">
          <h3>Then the villains arrive</h3>
          <p>Every serious finding goes to an adversary who tries to prove it wrong. They are called in this order.</p>
          <ol className="crew-list">
            {refuters.map((r) => <li key={r.name}><Portrait name={r.name} /><p><strong>{r.name}</strong><span>{r.universe}</span></p></li>)}
          </ol>
        </div>
      </div>

      <div className="split crew-teams">
        <div className="stack">
          <h3>Everyone else gets a name too</h3>
          <p>
            Any other agent Claude starts is named from the universe that does its kind of work. The name comes first,
            as in &ldquo;{example.label}&rdquo;. A report may open with one line in character, and no more:
          </p>
          <p className="crew-line">&ldquo;{example.report}&rdquo;</p>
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
        <table className="stacked">
          <thead><tr><th scope="col">Universe</th><th scope="col">Work</th><th scope="col">Lead</th></tr></thead>
          <tbody>
            {universes.map((u) => <tr key={u.name}><th scope="row">{u.name}</th><td>{u.work[0].toUpperCase() + u.work.slice(1)}</td><td><span className="crew-lead"><Portrait name={u.lead} />{u.lead}</span></td></tr>)}
          </tbody>
        </table>
      </div>
    </section>
  );
}
