import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { LessonRecord } from "@/components/lesson-record";
import { LessonTab, ThumbIndex } from "@/components/tabs";
import { REPO_URL, SITE_URL } from "@/data/site";
import { getLesson, lessonPath, lessons, vf } from "@/data/voidforge";
import { inline, plain, sentence } from "@/lib/inline";

export const dynamicParams = false;
export const generateStaticParams = () => lessons.map((l) => ({ id: l.id.toLowerCase() }));

type Props = { params: Promise<{ id: string }> };
const find = async ({ params }: Props) => getLesson((await params).id.toUpperCase());

export async function generateMetadata(props: Props): Promise<Metadata> {
  const lesson = await find(props);
  const symptom = plain(sentence(lesson.symptom));
  return {
    title: plain(lesson.title),
    description: symptom.length > 180 ? `${symptom.slice(0, 177).replace(/\s+\S*$/, "")}…` : symptom,
    alternates: { canonical: lessonPath(lesson.id) },
  };
}

export default async function LessonPage(props: Props) {
  const lesson = await find(props);
  const { area } = lesson;
  const at = lessons.findIndex((l) => l.id === lesson.id);
  const [previous, next] = [lessons[at - 1], lessons[at + 1]];
  const check = vf.checks.find((c) => c.lesson === lesson.id);
  const guarded = vf.guard.some((g) => g.reason?.startsWith(`VoidForge ${lesson.id}:`));

  return (
    <div className="wrap page-head">
      <JsonLd data={{
        "@type": "TechArticle", headline: plain(lesson.title), description: plain(lesson.symptom),
        url: `${SITE_URL}${lessonPath(lesson.id)}`, isPartOf: { "@type": "WebSite", name: "VoidForge", url: SITE_URL },
      }} />
      <div className="with-thumbs">
        <ThumbIndex current={area.slug} />
        <article>
          <header className="lesson-head">
            <LessonTab id={lesson.id} />
            <h1>{inline(lesson.title)}</h1>
          </header>
          <div style={{ marginTop: "2rem" }}><LessonRecord lesson={lesson} /></div>

          <section className="section stack" style={{ marginTop: "3rem" }}>
            <h2>Have your agent warned about this</h2>
            <p>
              <Link href="/install">VoidForge</Link>, a free Claude Code plugin, carries this lesson.{" "}
              {check && <>Its <code>{check.name}</code> check can fail a deploy that has this problem, with no model involved. After setup, <code>vf-check</code> is in <code>~/.voidforge/bin/</code>. </>}
              {guarded && <>Its guard makes Claude Code ask you before the command runs. </>}
              Claude reads the lesson when it opens a matching file:
            </p>
            <p>{area.paths.slice(0, 6).map((p, i) => <span key={p}>{i > 0 && ", "}<code>{p}</code></span>)}
              {area.paths.length > 6 && <> and {area.paths.length - 6} more patterns</>}.</p>
          </section>

          <nav className="section pager" style={{ marginTop: "3rem" }} aria-label="More lessons">
            <p>{previous && <Link href={lessonPath(previous.id)}><strong>Previous, {previous.id}</strong>{plain(previous.title)}</Link>}</p>
            <p>{next && <Link href={lessonPath(next.id)}><strong>Next, {next.id}</strong>{plain(next.title)}</Link>}</p>
          </nav>
          <p className="soft" style={{ marginTop: "2rem" }}>
            <a href={`${REPO_URL}/blob/${vf.commit}/plugins/voidforge/rules/${area.slug}.md`}>See this lesson in the VoidForge repo</a>.
            In the source line, FR numbers are VoidForge field reports.
          </p>
        </article>
      </div>
    </div>
  );
}
