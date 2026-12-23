import type { Metadata } from "next";
import Link from "next/link";
import { Art, type ArtName, Balloon, Burst, Page } from "@/components/comic";
import { CrewCovers } from "@/components/crew";
import { GuardDemo } from "@/components/guard-demo";
import { JsonLd } from "@/components/json-ld";
import { Commands, Terminal } from "@/components/terminal";
import { portrait } from "@/data/crew";
import { DESCRIPTION, REPO_URL, SITE_URL, TAGLINE } from "@/data/site";
import { getLesson, lessonPath, lessons, vf } from "@/data/voidforge";
import { inline, sentence, shell } from "@/lib/inline";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const CASE = getLesson("VF-02");
const DATE = new Date(`${vf.release.date}T00:00:00Z`);
const month = DATE.toLocaleDateString("en-GB", { month: "short", timeZone: "UTC" });

/** The rocket is drawn twice: once behind the masthead, and once more in front, cut out to its nose. */
function CoverArt({ nose }: { nose?: boolean }) {
  const wide = "/images/comic/cover-wide";
  return (
    <picture className={nose ? "cv-art cv-nose" : "cv-art"}>
      <source media="(max-width: 47.99rem)" srcSet="/images/comic/cover-tall-750.avif" width={750} height={1021} />
      <img src={`${wide}-1100.avif`} srcSet={`${wide}-1100.avif 1100w, ${wide}-1600.avif 1600w`} sizes="min(100vw, 78rem)" width={1600} height={914} fetchPriority="high"
        alt={nose ? "" : "A silver rocket blasting off between control panels, with coloured beams and targets filling a starry sky"} />
    </picture>
  );
}

export default function HomePage() {
  return (
    <div className="comic void">
      <JsonLd data={{
        "@type": "SoftwareApplication", name: "VoidForge", description: DESCRIPTION, url: SITE_URL,
        applicationCategory: "DeveloperApplication", operatingSystem: "macOS, Linux", softwareVersion: vf.version,
        license: "https://opensource.org/licenses/MIT", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        author: { "@type": "Person", name: "Thomas McLeod", url: "https://www.linkedin.com/in/tmcleod3/" },
      }} />

      <section className="cv" aria-labelledby="cover">
        <CoverArt />
        <p className="cv-banner">From nothing, everything.</p>
        <div className="cv-box">
          <p className="cv-no"><span>No.</span> {vf.version.split(".")[0]}</p>
          <p>{month} {DATE.getUTCFullYear()}</p>
          <p className="cv-price">Free</p>
          <p>MIT licence</p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="cv-mast" src="/images/comic/voidforge.svg" alt="VoidForge" width={1018} height={351} />
        <CoverArt nose />
        <div className="cv-lead">
          <h1 id="cover">{shell(TAGLINE)}</h1>
          <p>
            VoidForge is a free plugin for Claude Code. It warns your agent just before it repeats a known production
            failure.
          </p>
          <div className="actions">
            <Link className="btn" href="/install">Install VoidForge</Link>
            <Link href="/lessons">Browse the {lessons.length} lessons</Link>
          </div>
        </div>
        <div className="cv-install">
          <Burst className="cv-burst">All new!</Burst>
          <p>Run these in a terminal. You need Claude Code and <code>jq</code>.</p>
          <Commands lines={vf.install.slice(0, 2)} label="the install commands" />
          <p>Then start Claude Code and run <code>/voidforge:setup</code> once.</p>
        </div>
      </section>

      <Page folio={2} label="story">
        <div className="grid story">
          <div className="panel story-title" data-ink="orange">
            <h2 className="title" id="story">The bug that came back!</h2>
            <p>
              Agents write deploy scripts, migrations and auth code that look right and pass CI. Some of it then breaks
              in ways that only show up in production, and a new session makes the same mistake again.
            </p>
          </div>
          <div className="panel story-forge">
            <Art name="forge" at="(min-width: 60rem) 46rem, 100vw" alt="A printed page on an anvil under a blazing forge, sparks flying" />
            <div className="cap" data-at="bottom">
              <h3>So each failure is forged into a lesson&hellip;</h3>
              <p>
                What sets it off, what you see and what to do instead. There are {lessons.length} so far, from about 400
                field reports.
              </p>
            </div>
          </div>
          <div className="panel story-agents">
            <Art name="agents" at="(min-width: 60rem) 46rem, 100vw" alt="Armoured heroes and hooded figures standing guard over people at computer terminals, with starships overhead" />
            <div className="cap" data-at="top">
              <h3>&hellip;that reaches your agent on the job&hellip;</h3>
              <p>As a check that fails the deploy, a question before a risky command, or a page that loads with the file.</p>
            </div>
          </div>
          <div className="panel story-ship">
            <Art name="ship" at="(min-width: 60rem) 32rem, 100vw" alt="A chequered rocket launching past a giant green tick and a ringed planet, with a crowd cheering below" />
            <div className="cap" data-at="bottom">
              <h3>&hellip;before you ship.</h3>
              <p>It adds under 1,000 tokens to a session until a lesson is needed.</p>
            </div>
          </div>
        </div>
      </Page>

      <Page folio={3} label="guard">
        <h2 className="title" id="guard">Hold it right there!</h2>
        <p className="lede">Pick a command and see what the guard does. These are its real answers, recorded from the script.</p>
        <GuardDemo />
        <h2 className="title title-small">It doesn&rsquo;t rely on the model remembering!</h2>
        <p className="lede">A note in a prompt can be ignored. So each lesson travels in the most dependable way that fits it.</p>
        <ol className="grid ways">
          <li className="panel" data-ink="yellow">
            <h3>Checks in your deploy script</h3>
            <p>Plain shell. A known trap fails the deploy, with no model involved.</p>
          </li>
          <li className="panel" data-ink="red">
            <h3>A guard on dangerous commands</h3>
            <p>Claude Code asks you before a command that is known to destroy data.</p>
          </li>
          <li className="panel" data-ink="blue">
            <h3>Lessons that load by file</h3>
            <p>When Claude opens a migration, the database lessons load with it. The rest stay out of the way.</p>
          </li>
          <li className="panel" data-ink="pink">
            <h3>Search by symptom</h3>
            <p>Claude can look up &ldquo;crash loop after restart&rdquo; while debugging. Whether it does is its own choice.</p>
          </li>
        </ol>
        <p className="lede"><Link href="/how-it-works">See how each part works, and where it stops</Link></p>
      </Page>

      <Page folio={4} label="case">
        <div className="grid case">
          <div className="panel case-title" data-ink="blue">
            <h2 className="title" id="case">The health check that lied!</h2>
            <p>{inline(sentence(CASE.symptom))}</p>
            <p className="case-id">Lesson {CASE.id}</p>
          </div>
          <div className="panel case-bashir">
            <Art name="bashir" at="(min-width: 60rem) 28rem, 100vw" alt={portrait("Bashir").alt} />
            <Balloon tail="right">The diagnosis is in.</Balloon>
          </div>
          <div className="panel case-field" data-ink="orange">
            <h3>What sets it off</h3>
            <p>{inline(sentence(CASE.trigger))}</p>
          </div>
          <div className="panel case-field" data-ink="yellow">
            <h3>The fix</h3>
            <p>{inline(sentence(CASE.fix))}</p>
          </div>
          <div className="panel case-field" data-ink="green">
            <h3>Prove it</h3>
            <p>{inline(sentence(CASE.verify ?? ""))}</p>
          </div>
          <div className="case-term">
            <Terminal command={`vf-check spa-probe https://shop.example /api/health '"ok":true'`} output={vf.recordings.probe}
              caption="The check for this lesson, run against a server whose API is down and whose status code says everything is fine." />
            <p><Link href={lessonPath(CASE.id)}>Read the whole lesson</Link></p>
          </div>
        </div>
      </Page>

      <Page folio={5} label="issues">
        <div className="issues-head">
          <h2 className="title" id="issues">Collect all {lessons.length}!</h2>
          <p className="lede">Every lesson is free to read. Choose a series, or <Link href="/lessons">search them all</Link>.</p>
        </div>
        <ul className="grid issues">
          {vf.areas.map((area) => (
            <li key={area.slug}>
              <Link href={`/lessons#${area.slug}`}>
                <span className="issue-cover" data-area={area.slug}>
                  <strong>{area.name}</strong>
                  <Art name={`area-${area.slug}` as ArtName} alt="" />
                  <span className="issue-count">{area.lessons.length} lessons</span>
                </span>
                <span className="issue-line">{inline(area.lessons[0].title)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Page>

      <Page folio={6} label="review">
        <div className="grid review">
          <div className="panel review-title" data-ink="red">
            <h2 className="title" id="review">And 429 tests were green!</h2>
            <p>
              {/* review/SKILL.md, "Field basis" (#388): found by this method before v24 */}
              This review method has caught an account takeover through Sign in with Apple while 429 tests were green.
              That is now <Link href={lessonPath("VF-30")}>lesson VF-30</Link>.
            </p>
          </div>
          <div className="panel review-text">
            <h3>A review that asks for proof</h3>
            <p>
              For auth, payments, tenancy and infrastructure changes, <code>/voidforge:review</code> runs Claude
              Code&rsquo;s own review, then looks for what it missed. A second agent tries to disprove every serious
              finding, and a fix counts only when the failing case is shown to pass.
            </p>
          </div>
          {vf.crew.refuters.map((r) => (
            <figure className="panel review-face" key={r.name}>
              <Art name={portrait(r.name).art as ArtName} alt={portrait(r.name).alt} />
              <figcaption>{r.name}</figcaption>
            </figure>
          ))}
          <p className="cap review-cap">The villains&rsquo; job: prove the finding wrong. What they can&rsquo;t knock down stays in the report.</p>
        </div>
      </Page>

      <Page folio={7} label="get">
        <div className="coupon">
          <Art name="toolbox" at="(min-width: 60rem) 26rem, 100vw" alt="An open toolbox with a glowing screen in the lid, light and spanners bursting out" />
          <div className="coupon-text">
            <h2 className="title" id="get">Get yours today!</h2>
            <p>You need Claude Code and <code>jq</code>. Run these in a terminal, then start Claude Code and run <code>/voidforge:setup</code> once.</p>
            <Commands lines={vf.install.slice(0, 2)} label="the install commands" />
            <p><Link href="/install">Follow the full steps, including how to check that it worked</Link></p>
            <p>Already on version 23? <Link href="/upgrade">Upgrade first</Link>.</p>
          </div>
          <Burst className="coupon-burst">Free!</Burst>
        </div>
      </Page>

      <Page folio={8} label="crew">
        <div className="issues-head">
          <h2 className="title" id="crew">Meet the crew!</h2>
          <p className="lede">
            The skills are run by a crew drawn from nine universes, so you can see at a glance who is doing what. They
            name the work and never change the findings. If you would rather have it plain, one command stops Claude
            naming its agents.
          </p>
        </div>
        <CrewCovers />
        <p className="lede"><Link href="/how-it-works#cast">See the whole crew</Link></p>
      </Page>

      <Page folio={9} label="letters">
        <div className="letters">
          <div className="letters-main">
            <h2 className="title" id="letters">Letters to the forge</h2>
            <h3>Is it for me?</h3>
            <p>
              Probably, if Claude Code writes code you deploy yourself: a server you manage, nginx or Cloudflare in front
              of it, systemd or Docker, Postgres.
            </p>
            <h3>When is it not?</h3>
            <p>
              If you want something to plan and build an app for you, or your host handles everything below the framework.
              You would still get the auth, testing and LLM lessons.
            </p>
            {/* README, "Is it working?": the honest caveat */}
            <h3>What isn&rsquo;t proven?</h3>
            <p>
              The lessons come from one developer&rsquo;s stack. Delivering them works. Whether they suit other
              people&rsquo;s stacks as well is still an open question.
            </p>
          </div>
          <aside className="letters-tom panel" id="author" data-ink="yellow">
            <Art name="creator" alt="Thomas McLeod, drawn in comic style, smiling in a black baseball cap in front of glowing screens" />
            <h3>Who makes it</h3>
            <p>
              VoidForge is written by <a href="https://www.linkedin.com/in/tmcleod3/">Thomas McLeod</a>, whose own stack
              the lessons come from. It is open source under the MIT licence.
            </p>
            <p>
              Has a trap caught you that isn&rsquo;t in the manual?{" "}
              <a href={`${REPO_URL}/issues/new?template=lesson.yml`}>Send it in</a>.
            </p>
          </aside>
        </div>
      </Page>
    </div>
  );
}
