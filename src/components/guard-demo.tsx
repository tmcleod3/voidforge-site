import Link from "next/link";
import { Art, Burst } from "@/components/comic";
import { getLesson, lessonPath, lessons, splitReason, vf } from "@/data/voidforge";
import { shell } from "@/lib/inline";

const SHOWN = [
  "rsync -az --delete ./dist/ prod:/srv/app/",
  "rm -rf /srv/app/uploads",
  'psql "$DATABASE_URL" -c "DELETE FROM sessions;"',
  "docker compose down -v",
  "git push --force origin main",
  "rsync -az --delete --exclude uploads --exclude .env ./dist/ prod:/srv/app/",
];

/** A page of story: choose what the agent runs, see the guard hook's recorded answer. Radio buttons and CSS, no JavaScript. */
export function GuardDemo() {
  const answers = SHOWN.map((command) => {
    const found = vf.guard.find((g) => g.command === command);
    if (!found) throw new Error(`No recorded guard answer for: ${command}`);
    return found;
  });
  const asks = answers.flatMap((a, i) => (a.reason ? [i] : [])).join(" ");
  const silent = answers.flatMap((a, i) => (a.reason ? [] : [i])).join(" ");
  return (
    <div className="guard">
      <div className="panel guard-robot">
        <Art name="robot" alt="A blue android officer in armour, holding up a glowing orb, with fighters overhead" />
        <div className="zap stackcell" aria-hidden="true">
          {answers.map((a, i) => <code key={a.command} data-when={i}>{shell(a.command)}</code>)}
        </div>
      </div>

      <fieldset className="panel guard-pick">
        <legend>Your agent wants to run&hellip;</legend>
        {answers.map((a, i) => (
          <label key={a.command}>
            <input type="radio" name="guard" value={i} defaultChecked={i === 0} />
            <code>{shell(a.command)}</code>
          </label>
        ))}
      </fieldset>

      <div className="panel guard-dev">
        <Art name="developer" alt="A developer in glasses, pointing at a wall-sized screen" />
        <div className="balloon stackcell" data-tail="left" aria-hidden="true">
          <p data-when={asks}>Not so fast, robot.</p>
          <p data-when={silent}>Go ahead.</p>
        </div>
      </div>

      <div className="panel guard-answer">
        <div className="stackcell" aria-live="polite">
          {answers.map((a, i) => {
            if (!a.reason) {
              return (
                <div data-when={i} key={a.command}>
                  <p className="guard-verdict">The guard says nothing</p>
                  <p>This one protects uploads and .env, so it runs. The guard looks for one folder of that kind. It can&rsquo;t tell whether you have covered them all.</p>
                </div>
              );
            }
            const { id, text } = splitReason(a.reason);
            const lesson = lessons.some((l) => l.id === id) ? getLesson(id) : null;
            return (
              <div data-when={i} key={a.command}>
                <p className="guard-verdict">Claude Code stops and asks you first</p>
                <p>{shell(text)}</p>
                {lesson && <p><Link href={lessonPath(id)}>Read lesson {id}</Link></p>}
              </div>
            );
          })}
        </div>
      </div>
      <span className="guard-bang" data-when={asks}><Burst>Halt!</Burst></span>
    </div>
  );
}
