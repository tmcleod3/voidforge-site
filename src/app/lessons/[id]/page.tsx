import type { Metadata } from "next";
import Link from "next/link";
import { Art, type ArtName } from "@/components/comic";
import { JsonLd } from "@/components/json-ld";
import { LessonRecord } from "@/components/lesson-record";
import { SeriesIndex } from "@/components/tabs";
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
    <>
      <JsonLd data={{
        "@type": "TechArticle", headline: plain(lesson.title), description: plain(lesson.symptom),
        url: `${SITE_URL}${lessonPath(lesson.id)}`, isPartOf: { "@type": "WebSite", name: "VoidForge", url: SITE_URL },
      }} />
      <article className="page lesson" data-area={area.slug}>
        <header className="lesson-head">
          <div className="lesson-title">
            <p className="lesson-no"><Link href={`/lessons#${area.slug}`}>{area.name}</Link> <b>{lesson.id}</b></p>
            <h1>{inline(lesson.title)}</h1>
          </div>
          <Art name={`area-${area.slug}` as ArtName} alt="" eager />
        </header>
        <LessonRecord lesson={lesson} />

        <section className="panel stack lesson-more" data-ink="yellow">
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

        <nav className="pager" aria-label="More lessons">
          {previous && <Link href={lessonPath(previous.id)} data-area={previous.area.slug}><strong>Previous, {previous.id}</strong><span>{plain(previous.title)}</span></Link>}
          {next && <Link href={lessonPath(next.id)} data-area={next.area.slug} className="pager-next"><strong>Next, {next.id}</strong><span>{plain(next.title)}</span></Link>}
        </nav>
        <SeriesIndex current={area.slug} />
        <p className="lesson-source">
          <a href={`${REPO_URL}/blob/${vf.commit}/plugins/voidforge/rules/${area.slug}.md`}>See this lesson in the VoidForge repo</a>.
          In the source line, FR numbers are VoidForge field reports.
        </p>
      </article>
    </>
  );
}
