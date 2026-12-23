import type { Lesson, LessonField } from "@/data/voidforge";
import { inline, sentence } from "@/lib/inline";

const FIELDS: { key: LessonField; label: string }[] = [
  { key: "symptom", label: "Symptom" },
  { key: "trigger", label: "Trigger" },
  { key: "fix", label: "Fix" },
  { key: "verify", label: "Verify" },
  { key: "notThis", label: "Not this" },
  { key: "also", label: "Also" },
  { key: "check", label: "Check" },
  { key: "source", label: "Source" },
];

export function LessonRecord({ lesson }: { lesson: Lesson }) {
  return (
    <dl className="record">
      {FIELDS.filter((f) => lesson[f.key]).map((f) => (
        <div key={f.key} data-field={f.key}>
          <dt>{f.label}</dt>
          <dd>
            {inline(f.key === "check" ? lesson.check ?? "" : sentence(lesson[f.key] ?? ""))}
            {lesson.points?.[f.key] && <ul>{lesson.points[f.key]?.map((p) => <li key={p}>{inline(p)}</li>)}</ul>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
