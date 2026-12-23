import Link from "next/link";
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

/** Choose a command, see the guard hook's recorded answer. Radio buttons and CSS: works without JavaScript. */
export function GuardDemo() {
  const answers = SHOWN.map((command) => {
    const found = vf.guard.find((g) => g.command === command);
    if (!found) throw new Error(`No recorded guard answer for: ${command}`);
    return found;
  });
  return (
    <div className="demo">
      <fieldset>
        <legend>Your agent wants to run</legend>
        {answers.map((a, i) => (
          <label key={a.command}>
            <input type="radio" name="guard" value={i} defaultChecked={i === 0} />
            <code>{shell(a.command)}</code>
          </label>
        ))}
      </fieldset>
      <div className="demo-answers" aria-live="polite">
        {answers.map((a) => {
          if (!a.reason) {
            return (
              <div className="demo-answer" key={a.command}>
                <p className="demo-verdict">The guard says nothing</p>
                <p>This one has excludes, so it runs. The guard can&rsquo;t tell whether they are the right ones for your server.</p>
              </div>
            );
          }
          const { id, text } = splitReason(a.reason);
          const lesson = lessons.some((l) => l.id === id) ? getLesson(id) : null;
          return (
            <div className="demo-answer" key={a.command}>
              <p className="demo-verdict">Claude Code stops and asks you first</p>
              <p>{text}</p>
              {lesson && <p><Link href={lessonPath(id)}>Read lesson {id}</Link></p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
