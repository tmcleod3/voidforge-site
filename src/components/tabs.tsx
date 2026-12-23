import Link from "next/link";
import { getLesson, lessonPath, vf } from "@/data/voidforge";

/** A lesson number on its series' colour. */
export function LessonTab({ id, link = false }: { id: string; link?: boolean }) {
  const area = getLesson(id).area.slug;
  return link ? (
    <Link className="tab" data-area={area} href={lessonPath(id)}>{id}</Link>
  ) : (
    <span className="tab" data-area={area}>{id}</span>
  );
}

/** The six series of lessons. */
export function SeriesIndex({ current }: { current?: string }) {
  return (
    <nav className="series" aria-label="Lesson areas">
      <ul>
        {vf.areas.map((a) => (
          <li key={a.slug}>
            <Link href={`/lessons#${a.slug}`} data-area={a.slug} aria-current={a.slug === current ? "true" : undefined}>
              {a.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
