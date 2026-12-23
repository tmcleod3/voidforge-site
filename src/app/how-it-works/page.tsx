import type { Metadata } from "next";
import Link from "next/link";
import { Host, Poster } from "@/components/comic";
import { Crew } from "@/components/crew";
import { LessonTab } from "@/components/tabs";
import { Terminal } from "@/components/terminal";
import { portrait } from "@/data/crew";
import { splitReason, vf } from "@/data/voidforge";
import { sentence, shell } from "@/lib/inline";

export const metadata: Metadata = {
  title: "How it works",
  description: "Which parts of VoidForge are plain shell, which parts depend on the model, and the limits of each.",
  alternates: { canonical: "/how-it-works" },
};

const CONTENTS = [
  ["checks", "Checks"], ["guard", "Guard"], ["rules", "Lessons by file"], ["search", "Search"],
  ["debrief", "Adding lessons"], ["review", "Review"], ["campaign", "Campaign"], ["limits", "Limits"], ["cast", "The crew"],
] as const;

const largest = vf.areas.reduce((a, b) => (b.bytes > a.bytes ? b : a));

export default function HowItWorksPage() {
  return (
    <>
      <Poster title="title-how" alt="How it works" ink="yellow" art="machine" artAlt="A vast printing machine of brass gears, pipes and rollers, firing beams of orange and green light">
        <p>
          VoidForge gets a lesson to your agent in four ways. They are listed here from the most dependable to the
          least. The first two are plain shell scripts, so they behave the same whatever the model does.
        </p>
        <nav aria-label="On this page">
          <ul className="contents">{CONTENTS.map(([id, name]) => <li key={id}><a href={`#${id}`}>{name}</a></li>)}</ul>
        </nav>
      </Poster>

      <section className="page" id="checks">
        <div className="split">
        <div className="stack">
          <h2>1. Checks in your deploy script</h2>
          <p>
            <code>vf-check</code> is a set of {vf.checks.length} shell checks for known traps. You call it from a deploy
            script or from CI. If it finds a trap, it exits with an error and the deploy stops.
          </p>
          <p>
            Four of them read your repository and run together as <code>vf-check static</code>. The others need
            something live to look at: a URL or a test database.
          </p>
          <p>
            Setup puts the script at <code>~/.voidforge/bin/vf-check</code>. The samples here leave out the folder.
          </p>
          <p><Link href="/install#wire">Add the checks to a deploy script</Link></p>
        </div>
        <div className="stack">
          <Terminal command="vf-check static ." output={vf.recordings.checkFail}
            caption="A sample project whose deploy script has two known traps." />
          <Terminal command="vf-check static ." output={vf.recordings.checkPass} caption="The same project, fixed." />
        </div>
        </div>
      <div className="table-scroll">
        <table className="stacked">
          <thead><tr><th scope="col">Check</th><th scope="col">What it checks</th><th scope="col">Lesson</th></tr></thead>
          <tbody>
            {vf.checks.map((c) => (
              <tr key={c.name}><th scope="row"><code>{c.name}</code></th><td>{sentence(c.about)}</td><td><LessonTab id={c.lesson} link /></td></tr>
            ))}
          </tbody>
        </table>
      </div>
      </section>

      <section className="page stack" id="guard">
        <h2>2. A guard on dangerous commands</h2>
        <p>
          A hook looks at each shell command before Claude Code runs it. If the command is on a short list of known
          ways to destroy data, Claude Code stops and asks you. The guard never refuses a command by itself, and if it
          hits an error it stays out of the way.
        </p>
        <div className="table-scroll">
          <table className="stacked">
            <thead><tr><th scope="col">Command</th><th scope="col">What the guard tells you</th></tr></thead>
            <tbody>
              {vf.guard.map((g) => (
                <tr key={g.command}>
                  <td><code>{shell(g.command)}</code></td>
                  <td>{g.reason ? splitReason(g.reason).text : "Nothing. It protects uploads and .env, so it runs. The guard looks for one folder of that kind. It can't tell whether you have covered them all."}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="page stack" id="rules">
        <h2>3. Lessons that load by file</h2>
        <p>
          Setup links the lessons into <code>~/.claude/rules/</code>, one file for each area. Claude Code loads an area
          only when it reads or edits a matching file, so a session that never touches a migration never pays for the
          database lessons. The largest area, {largest.name.toLowerCase()}, is about{" "}
          {(Math.round(largest.bytes / 4 / 100) * 100).toLocaleString("en")} tokens. Loading is certain. Following the
          advice is still up to the model.
        </p>
        <div className="table-scroll">
          <table className="stacked">
            <thead><tr><th scope="col">Area</th><th scope="col">Loads for files such as</th></tr></thead>
            <tbody>
              {vf.areas.map((a) => (
                <tr key={a.slug}>
                  <th scope="row"><Link href={`/lessons#${a.slug}`}>{a.name}</Link></th>
                  <td>{a.paths.slice(0, 5).map((p, i) => <span key={p}>{i > 0 && ", "}<code>{p}</code></span>)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="page stack" id="search">
        <h2>4. Search by symptom</h2>
        <p>
          The <code>lessons</code> skill lets Claude look up a symptom, such as &ldquo;crash loop after
          restart&rdquo;, across the shipped lessons, your own and the project&rsquo;s. Claude decides when to use it,
          which makes this the least certain of the four. You can also ask for it.
        </p>
      </section>

      <section className="page hosted" id="debrief">
        <Host art="bashir" alt={portrait("Bashir").alt} says="The diagnosis is in." />
        <div className="stack">
        <h2>Adding your own lessons</h2>
        <p>
          After a session that went wrong, run <code>/voidforge:debrief</code>. It finds the root cause, checks whether a
          lesson already covers it, and if not writes a new one to your own machine. Your lesson loads by file in later
          sessions, next to the shipped ones. It files no issues and posts nothing.
        </p>
        <p>
          The debrief also records each time a lesson really saved you. <code>/voidforge:setup stats</code> shows the
          count. The project&rsquo;s own bar is five saves in 30 days; if VoidForge doesn&rsquo;t reach that for you,
          uninstall it.
        </p>
        </div>
      </section>

      <section className="page hosted" id="review">
        <Host art="thanos" alt={portrait("Thanos").alt} says="I am inevitable." />
        <div className="stack">
        <h2>A review that asks for proof</h2>
        <p>
          <code>/voidforge:review</code> is for changes that a green test run can&rsquo;t vouch for: auth, payments,
          tenancy, migrations, infrastructure.
        </p>
        <ol className="ranked">
          <li><div><h3>Claude Code reviews first</h3><p>It runs the built-in <code>/code-review</code>, and <code>/security-review</code> on risky paths. If the change is small and low risk, it stops there.</p></div></li>
          <li><div><h3>Focused reviewers look for the rest</h3><p>Up to {vf.lenses.length} read-only reviewers, each with one subject and the matching lessons. The plan and the number of agents are printed before anything starts. The default limit is eight.</p></div></li>
          <li><div><h3>Every serious finding is challenged</h3><p>A separate agent gets the finding and its evidence, and tries to disprove it. Findings that don&rsquo;t survive are dropped and counted.</p></div></li>
          <li><div><h3>A fix needs evidence too</h3><p><code>/voidforge:review verify</code> closes a finding only when the failing case is shown to pass.</p></div></li>
        </ol>
        <p>
          For interfaces, <code>/voidforge:ux</code> takes screenshots at three widths, including with every API call
          forced to fail, and reads each one. It needs Playwright in your project, or a browser tool.
        </p>
        </div>
      </section>

      <section className="page split" id="campaign">
        <div className="stack">
          <h2>Campaigns: done means the script says so</h2>
          <p>
            <code>voidforge-campaign</code> is a second, optional plugin for longer builds. It turns a written plan into
            missions, and each mission lists the shell commands that must succeed before it counts as done.
          </p>
          <p>
            You approve that list in your own terminal. While a mission is open, Claude Code can&rsquo;t end the session until{" "}
            <code>vf-mission</code> prints PASS. After three tries with no new commit it gives up and tells you the
            mission is not done.
          </p>
          <p>
            <strong>Know the limit:</strong> if the agent tries to approve the list itself, a permission prompt stops
            it, not a signature. If you run Claude Code in bypass-permissions mode, that is only as strong as the
            agent&rsquo;s instructions.
          </p>
          <Host art="sisko" alt={portrait("Sisko").alt} says="One mission at a time." />
        </div>
        <div className="stack">
          <Terminal output={vf.recordings.missionPlan} caption="A sample mission, with two commands that must succeed." />
          <Terminal command="vf-mission run M1" output={vf.recordings.missionFail} />
          <Terminal command="vf-mission run M1" output={vf.recordings.missionPass} caption="The same mission before and after the work. The last part is the commit that was checked." />
        </div>
      </section>

      <section className="page stack" id="limits">
        <h2>Known limits</h2>
        <ul className="bullets">
          <li><strong>The hooks need <code>jq</code>.</strong> Without it the guard and the campaign hooks do nothing. Setup warns you if it is missing.</li>
          <li><strong>The guard knows a short list.</strong> It catches common forms of a few commands. An <code>rsync --delete</code> that protects one folder and forgets another gets past it. It is not a sandbox and doesn&rsquo;t replace backups.</li>
          <li><strong>The campaign approval is a prompt.</strong> It is not cryptographic, as described above.</li>
          <li><strong>The lessons come from one developer&rsquo;s stack:</strong> mostly a VPS, Cloudflare, systemd and Postgres. Nobody has shown yet that they suit other stacks as well.</li>
          <li><strong>The hooks and campaigns are for Claude Code only.</strong> The lessons and checks are markdown and shell, and the repo has an export script for Codex and similar tools.</li>
        </ul>
      </section>
      <Crew />
    </>
  );
}
