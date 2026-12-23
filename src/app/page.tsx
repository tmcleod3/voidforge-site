import type { Metadata } from "next";
import Link from "next/link";
import { CrewShort } from "@/components/crew";
import { GuardDemo } from "@/components/guard-demo";
import { JsonLd } from "@/components/json-ld";
import { LessonRecord } from "@/components/lesson-record";
import { LessonTab } from "@/components/tabs";
import { Commands, Terminal } from "@/components/terminal";
import { DESCRIPTION, REPO_URL, SITE_URL, TAGLINE } from "@/data/site";
import { getLesson, lessonPath, lessons, vf } from "@/data/voidforge";
import { inline } from "@/lib/inline";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const EXAMPLE = getLesson("VF-02");

export default function HomePage() {
  return (
    <>
      <JsonLd data={{
        "@type": "SoftwareApplication", name: "VoidForge", description: DESCRIPTION, url: SITE_URL,
        applicationCategory: "DeveloperApplication", operatingSystem: "macOS, Linux", softwareVersion: vf.version,
        license: "https://opensource.org/licenses/MIT", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        author: { "@type": "Person", name: "Thomas McLeod", url: "https://www.linkedin.com/in/tmcleod3/" },
      }} />

      <section className="cover">
        <div className="wrap cover-grid">
          <div className="stack">
            <h1>{TAGLINE}</h1>
            <p className="lead">
              VoidForge is a free plugin for Claude Code. It warns your agent just before it repeats a known production
              failure.
            </p>
            {/* README: "under 1k tokens per session"; counts from the repo */}
            <p className="soft">
              {lessons.length} lessons, {vf.checks.length} shell checks and a guard on dangerous commands. It adds under
              1,000 tokens to a session until a lesson is needed.
            </p>
            <div className="actions">
              <Link className="button" href="/install">Install VoidForge</Link>
              <Link href="/lessons">Browse the lessons</Link>
            </div>
          </div>
          <GuardDemo />
        </div>
      </section>

      <div className="wrap">
        <section className="section split">
          <div className="stack">
            <h2>Each lesson is a real failure, written down</h2>
            <p>
              Agents write deploy scripts, migrations and auth code that look right and pass CI. Some of it then breaks
              in ways that only show up in production, and a new session makes the same mistake again.
            </p>
            <p>
              VoidForge collects those failures from about 400 field reports. Each one is a short record: what sets it
              off, what you see and what to do instead. Some also say how to prove the fix worked.
            </p>
            <p>
              This one has a shell check too. Here it is run against a server whose API is down and whose status code
              says everything is fine:
            </p>
            <Terminal command={`vf-check spa-probe https://shop.example /api/health '"ok":true'`} output={vf.recordings.probe} />
          </div>
          <div className="stack">
            <LessonTab id={EXAMPLE.id} link />
            <h3>{inline(EXAMPLE.title)}</h3>
            <LessonRecord lesson={EXAMPLE} />
          </div>
        </section>

        <section className="section">
          <h2>Find the page you need</h2>
          <ul className="edge">
            {vf.areas.map((area) => (
              <li key={area.slug}>
                <Link href={`/lessons#${area.slug}`} data-area={area.slug}>
                  <strong>{area.name}</strong>
                  <span>{inline(area.lessons[0].title)}, and {area.lessons.length - 1} more</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="section split">
          <div className="stack">
            <h2>It doesn&rsquo;t rely on the model remembering</h2>
            <p>
              A note in a prompt can be ignored. So VoidForge delivers each lesson in the most dependable way that fits
              it, and tells you which way that is.
            </p>
            <p><Link href="/how-it-works">See how each part works, and where it stops</Link></p>
          </div>
          <ol className="ranked">
            <li><div>
              <h3>Checks in your deploy script</h3>
              <p>Plain shell. A known trap fails the deploy, with no model involved.</p>
            </div></li>
            <li><div>
              <h3>A guard on dangerous commands</h3>
              <p>Claude Code asks you before a command that is known to destroy data.</p>
            </div></li>
            <li><div>
              <h3>Lessons that load by file</h3>
              <p>When Claude opens a migration, the database lessons load with it. The rest stay out of the way.</p>
            </div></li>
            <li><div>
              <h3>Search by symptom</h3>
              <p>Claude can look up &ldquo;crash loop after restart&rdquo; while debugging. Whether it does is its own choice.</p>
            </div></li>
          </ol>
        </section>

        <section className="section split">
          <div className="stack">
            <h2>A review that asks for proof</h2>
            <p>
              For auth, payments, tenancy and infrastructure changes, <code>/voidforge:review</code> runs Claude
              Code&rsquo;s own review, then looks for what it missed. A second agent tries to disprove every serious
              finding, and a fix counts only when the failing case is shown to pass.
            </p>
            <p>
              {/* review/SKILL.md, "Field basis" (#388): found by this method before v24 */}
              The method has caught an account takeover through Sign in with Apple while 429 tests were green. That is
              now <Link href={lessonPath("VF-30")}>lesson VF-30</Link>.
            </p>
          </div>
          <div className="stack">
            <h2>Is it for you?</h2>
            <p>
              <strong>Probably, if</strong> Claude Code writes code you deploy yourself: a server you manage, nginx or
              Cloudflare in front of it, systemd or Docker, Postgres.
            </p>
            <p>
              <strong>Probably not, if</strong> you want something to plan and build an app for you, or your host
              handles everything below the framework. You would still get the auth, testing and LLM lessons.
            </p>
            {/* README, "Is it working?": the honest caveat */}
            <p>
              <strong>What isn&rsquo;t proven:</strong> the lessons come from one developer&rsquo;s stack. Delivering
              them works. Whether they suit other people&rsquo;s stacks as well is still an open question.
            </p>
          </div>
        </section>

        <section className="section split">
          <div className="stack">
            <h2>Install it</h2>
            <p>
              You need Claude Code and <code>jq</code>. Run these in a terminal, then start Claude Code and run{" "}
              <code>/voidforge:setup</code> once.
            </p>
            <p><Link href="/install">Follow the full steps, including how to check that it worked</Link></p>
            <p>Already on version 23? <Link href="/upgrade">Upgrade first</Link>.</p>
          </div>
          <Commands lines={vf.install.slice(0, 2)} label="the install commands" />
        </section>

        <section className="section split">
          <div className="stack">
            <h2>Meet the crew</h2>
            <p>
              The skills are run by a crew drawn from nine universes, so you can see at a glance who is doing what. They
              name the work and never change the findings. If you would rather have it plain, one command stops Claude
              naming its agents.
            </p>
            <p><Link href="/how-it-works#cast">See the whole crew</Link></p>
          </div>
          <CrewShort />
        </section>

        <section className="section stack" id="author">
          <h2>Who makes it</h2>
          <p>
            VoidForge is written by <a href="https://www.linkedin.com/in/tmcleod3/">Thomas McLeod</a>, whose own
            stack the lessons come from. It is open source under the MIT licence. If a trap has caught you that isn&rsquo;t in
            the manual, <a href={`${REPO_URL}/issues/new?template=lesson.yml`}>send it in</a>.
          </p>
        </section>
      </div>
    </>
  );
}
