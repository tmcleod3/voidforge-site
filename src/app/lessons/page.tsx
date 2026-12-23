import type { Metadata } from "next";
import Link from "next/link";
import { Art, type ArtName, Poster } from "@/components/comic";
import { LessonSearch } from "@/components/lesson-search";
import { LessonTab, SeriesIndex } from "@/components/tabs";
import { portrait } from "@/data/crew";
import { lessonPath, lessons, vf } from "@/data/voidforge";
import { inline, opening, plain, sentence } from "@/lib/inline";

export const metadata: Metadata = {
  title: "Production lessons, by symptom",
  description: `${lessons.length} production failures with their symptoms and fixes: deploys, systemd, Cloudflare, Postgres row-level security, auth, webhooks, CI and LLM features.`,
  alternates: { canonical: "/lessons" },
};

export default function LessonsPage() {
  return (
    <>
      <Poster title="title-lessons" alt="The lessons" ink="red" art="batman" artAlt={portrait("Batman").alt} says="Every edge case. Every time.">
        <p>
          {lessons.length} ways that software breaks after the tests pass, or while you are shipping it. You can use
          them without installing anything.
        </p>
      </Poster>
      <div className="page">
        <LessonSearch total={lessons.length} />
        <SeriesIndex />
        {vf.areas.map((area) => (
          <section key={area.slug} id={area.slug} data-lesson-area data-area={area.slug} className="back-issues">
            <div className="back-cover">
              <div className="area-head">
                <h2>{area.name}</h2>
                <p>{area.lessons.length} lessons</p>
              </div>
              <Art name={`area-${area.slug}` as ArtName} alt="" />
            </div>
            <ul className="lesson-list">
              {area.lessons.map((l) => (
                <li
                  key={l.id}
                  data-search={plain([l.id, area.name, l.title, l.symptom, l.trigger, l.fix, l.also ?? "", ...Object.values(l.points ?? {}).flat()].join(" ")).toLowerCase()}
                  data-check={l.check ? "true" : undefined}
                >
                  <LessonTab id={l.id} />
                  <div>
                    <h3><Link href={lessonPath(l.id)}>{inline(l.title)}</Link></h3>
                    <p>{inline(sentence(opening(l.symptom)))}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
