import type { Metadata } from "next";
import Link from "next/link";
import { Host, Poster } from "@/components/comic";
import { Commands } from "@/components/terminal";
import { portrait } from "@/data/crew";
import { REPO_URL } from "@/data/site";
import { lessons, vf } from "@/data/voidforge";

export const metadata: Metadata = {
  title: "Install",
  description: "Install VoidForge in Claude Code, check that it works, add the checks to a deploy script, and remove it again.",
  alternates: { canonical: "/install" },
};

const [addMarketplace, installPlugin, installCampaign] = vf.install;
// README, "Wire the checks into each deploy script"
const BEFORE = ['VF="$HOME/.voidforge/bin/vf-check"', 'if [ -x "$VF" ]; then "$VF" static . || exit 1; fi'];
const AFTER = [`if [ -x "$VF" ]; then "$VF" spa-probe "$URL" /api/health '"ok":true' || exit 1; fi`];

export default function InstallPage() {
  return (
    <>
      <Poster title="title-install" alt="Install" ink="orange" art="toolbox" artAlt="An open toolbox with a glowing screen in the lid, light and spanners bursting out">
        <p>Two steps, and a third to check that it worked. Coming from version 23? <Link href="/upgrade">Remove the old hooks first</Link>.</p>
        <h2 id="need">What you need</h2>
        <ul className="bullets">
          <li><a href="https://code.claude.com/docs/en/overview">Claude Code</a>, on macOS or Linux.</li>
          <li><code>jq</code>. The hooks do nothing without it. Install it with <code>brew install jq</code> or <code>apt install jq</code>.</li>
        </ul>
      </Poster>

      <ol className="page steps steps-wide">
        <li><div className="stack">
          <h2>Install the plugin</h2>
          <p>In a terminal, outside Claude Code:</p>
          <Commands lines={[addMarketplace, installPlugin]} label="the install commands" />
          <p>
            The first command copies the VoidForge repo from GitHub. If you have no SSH key there, you will see
            &ldquo;SSH clone failed, retrying with HTTPS&rdquo;. That is fine.
          </p>
        </div></li>
        <li><div className="stack">
          <h2>Run setup once</h2>
          <p>Start a new Claude Code session in any project, and type:</p>
          <Commands lines={["/voidforge:setup"]} label="the setup command" />
          <p>
            This links the {lessons.length} lessons into <code>~/.claude/rules/</code> and puts <code>vf-check</code> in{" "}
            <code>~/.voidforge/bin/</code>. It writes nothing into your projects.
          </p>
        </div></li>
        <li id="verify"><div className="stack">
          <h2>Check that it worked</h2>
          <p>In a terminal, list the checks:</p>
          <Commands lines={["~/.voidforge/bin/vf-check list"]} label="the command that lists the checks" />
          <p>
            You should see {vf.checks.length} lines, from <code>{vf.checks[0].name}</code> to{" "}
            <code>{vf.checks[vf.checks.length - 1].name}</code>.
          </p>
          <p>
            Then test the guard. Ask Claude to run <code>pkill -f no-such-process</code>. Claude Code should stop and
            show a message that starts with &ldquo;VoidForge VF-22&rdquo;. Choose no. If it runs without asking, check
            that <code>jq</code> is installed and start a new session.
          </p>
        </div></li>
      </ol>

      <section className="page hosted" id="wire">
        <Host art="kusanagi" alt={portrait("Kusanagi").alt} says="Target acquired. Deploying." />
        <div className="stack">
        <h2>Add the checks to your deploy script</h2>
        <p>
          This is the step that pays off most, because it works with no model involved. The first check reads the files in
          the current folder, so run it from the root of your project. Put it near the top of the script, before
          anything is copied or restarted:
        </p>
        <Commands lines={BEFORE} label="the check to run before a deploy" />
        <p>
          The rsync check is content when one common folder, such as <code>uploads</code>, is protected. To make it ask
          for every folder that matters to you, name them on the line after <code>VF=</code>:
        </p>
        <Commands lines={['export VF_RSYNC_REQUIRE="public/uploads data"']} label="the setting for required excludes" />
        <p>
          Put this at the end, with your own address, health path and the text a healthy reply contains. It tries once,
          so wait until the app has started:
        </p>
        <Commands lines={AFTER} label="the check to run after a deploy" />
        <p>
          On a machine without VoidForge the lines do nothing, so the script still works there. For CI, clone the
          VoidForge repo at a fixed commit and call <code>plugins/voidforge/bin/vf-check</code> from it. Or run{" "}
          <code>/voidforge:preflight</code> and let Claude propose the change for you.
        </p>
        </div>
      </section>

      <div className="page duo">
      <section className="stack" id="next">
        <h2>What you can run</h2>
        <ul className="bullets">
          <li><code>/voidforge:preflight</code> before a deploy.</li>
          <li><code>/voidforge:review</code> on a change to auth, payments, data or infrastructure.</li>
          <li><code>/voidforge:ux</code> with a local address, to review pages from screenshots.</li>
          <li><code>/voidforge:debrief</code> when something went wrong and you want it remembered.</li>
        </ul>
        <p>
          Claude will also name its agents after <Link href="/how-it-works#cast">the crew</Link>. If you don&rsquo;t
          want that, run <code>/voidforge:cast off</code>.
        </p>
      </section>
      <section className="stack" id="campaign">
        <h2>Optional: campaigns</h2>
        <p>
          For longer builds that must prove each step, there is a second plugin.{" "}
          <Link href="/how-it-works#campaign">Read how campaigns work</Link> before you add it.
        </p>
        <Commands lines={[installCampaign]} label="the campaign install command" />
      </section>
      </div>

      <div className="page duo">
      <section className="stack" id="remove">
        <h2>Remove it</h2>
        <p>
          While the plugin is still installed, take the lesson links out. In Claude Code, type:
        </p>
        <Commands lines={["/voidforge:setup --uninstall"]} label="the setup uninstall command" />
        <p>Then, in a terminal:</p>
        <Commands lines={["claude plugin uninstall voidforge@voidforge", "claude plugin marketplace remove voidforge"]} label="the uninstall commands" />
        <p>
          If you installed version 24.0.0, run <code>claude plugin update voidforge@voidforge</code> and start a new
          session before you do this. In that version, the next session put the links back.
        </p>
        <p>
          To check, look in <code>~/.claude/rules/</code>. The only VoidForge files left there should be
          the ones that start with <code>voidforge-personal-</code>. Those are lessons you wrote yourself. They stay
          until you delete them, and so does the log in <code>~/.voidforge/</code>.
        </p>
      </section>

      <section className="stack" id="tested">
        <h2>What was tested</h2>
        <p>
          On 23 December 2026 the install and uninstall commands on this page were run with VoidForge 24.0.1 in an empty
          home folder, on macOS with Claude Code 2.1.357, with and without a GitHub SSH key. Setup and its uninstall were run as the script behind{" "}
          <code>/voidforge:setup</code>, and the guard was called directly, not from inside a live session. The
          repo&rsquo;s own tests run on macOS and Ubuntu. If a step fails for you, please{" "}
          <a href={`${REPO_URL}/issues`}>open an issue</a>.
        </p>
      </section>
      </div>
    </>
  );
}
