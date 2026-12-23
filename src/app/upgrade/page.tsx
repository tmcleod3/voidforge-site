import type { Metadata } from "next";
import Link from "next/link";
import { Poster } from "@/components/comic";
import { Commands } from "@/components/terminal";
import { REPO_URL } from "@/data/site";
import { oldCommands } from "@/data/upgrade";
import { inline, shell } from "@/lib/inline";

export const metadata: Metadata = {
  title: "Upgrade from version 23",
  description: "Remove the VoidForge v23 hooks from your projects, and find what replaced each command, agent and tool.",
  alternates: { canonical: "/upgrade" },
};

export default function UpgradePage() {
  return (
    <>
      <Poster title="title-upgrade" alt="Upgrade" after="from version 23" ink="blue" art="officer" artAlt="A naval officer in a blue uniform, bent over a chart with a pencil, under a huge moon">
        <p>
          Version 24 is a rebuild, not an update. Claude Code now does most of what version 23 built by hand, so what
          is left is the part it lacks: the lessons, the checks and the review.
        </p>
        <nav aria-label="On this page">
          <ul className="contents">
            <li><a href="#steps">Steps</a></li>
            <li><a href="#commands">Old commands</a></li>
            <li><a href="#removed">What was removed</a></li>
            <li><a href="#patterns">Code patterns</a></li>
          </ul>
        </nav>
      </Poster>

      <ol className="page steps" id="steps">
        <li><div className="stack">
          <h2>Get the upgrade script</h2>
          <p>It compares your files with the old version, so it needs the repo:</p>
          <Commands lines={[`git clone ${REPO_URL}.git`, "cd voidforge"]} label="the clone commands" />
        </div></li>
        <li><div className="stack">
          <h2>See what it would change</h2>
          <p>
            Version 23 put hooks into your projects, and they keep running until you take them out. This looks for them
            in the git repos under <code>~/Projects</code> and in your own Claude Code settings. It changes nothing:
          </p>
          <Commands lines={["tools/unhook-v23.sh"]} label="the dry-run command" />
          <p>If your projects are somewhere else, name the folders: <code>{shell("tools/unhook-v23.sh ~/code/shop")}</code>. Add <code>--user</code> to include your own settings.</p>
        </div></li>
        <li><div className="stack">
          <h2>Remove the hooks</h2>
          <Commands lines={["tools/unhook-v23.sh --apply"]} label="the command that removes the hooks" />
          <p>If you named folders in step 2, name them here too: <code>{shell("tools/unhook-v23.sh --apply ~/code/shop")}</code>.</p>
          <p>Each settings file it changes is first copied to a file ending in <code>.v23.bak</code>.</p>
        </div></li>
        <li><div className="stack">
          <h2>Remove the old files, if you like</h2>
          <p>
            For one project, this counts the version 23 files that you never edited, and lists the ones you did. Add{" "}
            <code>--apply</code> to delete the unedited files. The ones you changed are kept.
          </p>
          <Commands lines={["tools/unhook-v23.sh --remove-files path/to/project"]} label="the command that counts old files" />
          <p>
            Your <code>CLAUDE.md</code> is never touched. Version 23 wrote a long one, and Claude reads all of it in
            every session, so cut the VoidForge parts out by hand.
          </p>
        </div></li>
        <li><div className="stack">
          <h2>Install version 24</h2>
          <p><Link href="/install">Follow the install steps</Link>. The old npm packages are no longer the way in.</p>
        </div></li>
      </ol>

      <section className="page stack" id="commands">
        <h2>What replaced each command</h2>
        <div className="table-scroll">
          <table className="stacked">
            <thead><tr><th scope="col">Version 23</th><th scope="col">Now</th></tr></thead>
            <tbody>
              {oldCommands.flatMap(({ names, now }) => names.map((name) => (
                <tr key={name} id={`cmd-${name}`}>
                  <th scope="row"><code>/{name}</code></th>
                  <td>{inline(now)}</td>
                </tr>
              )))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="page duo">
      <section className="stack" id="removed">
        <h2>What was removed</h2>
        <ul className="bullets">
          <li>The agent definitions. Claude Code starts its own sub-agents now. The <Link href="/how-it-works#cast">character names</Link> are still there.</li>
          <li>The gate that had to pick a team before any other agent could start.</li>
          <li>The browser wizard, and the tools that came with it for growth, ads, budgets, dashboards and deployment.</li>
          <li>The Telegram bridge and the context meter.</li>
          <li>The build phases and method documents.</li>
        </ul>
        <p>
          Nothing is lost. All of it is in <a href={`${REPO_URL}/tree/main/archive/v23`}>the archive folder</a> and at the{" "}
          <a href={`${REPO_URL}/tree/v23-final`}><code>v23-final</code> tag</a>, but it is no longer maintained.
        </p>
      </section>

      <section className="stack" id="patterns">
        <h2>Code patterns</h2>
        <p>
          The pattern pages are gone from this site. The files are unchanged in{" "}
          <a href={`${REPO_URL}/tree/main/archive/v23/docs/patterns`}>the archive</a>. The production traps some of them
          guarded against are now <Link href="/lessons">lessons</Link>.
        </p>
      </section>
      </div>
    </>
  );
}
