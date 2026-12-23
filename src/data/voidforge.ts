import raw from "./voidforge.json";

// voidforge.json is written by `npm run sync` from the VoidForge repo. Don't edit it by hand.

export type LessonField = "trigger" | "symptom" | "fix" | "verify" | "notThis" | "also" | "check" | "source";
export interface Lesson {
  id: string;
  title: string;
  trigger: string;
  symptom: string;
  fix: string;
  source: string;
  verify?: string;
  notThis?: string;
  also?: string;
  check?: string;
  /** Lists that stand under a field in the source, by field. */
  points?: { [field in LessonField]?: string[] };
}
export interface Area {
  slug: string;
  name: string;
  /** Globs that make Claude Code load this area's lessons. */
  paths: string[];
  /** Size of the rules file. The VoidForge repo estimates tokens as characters / 4. */
  bytes: number;
  lessons: Lesson[];
}
export interface GuardAnswer {
  command: string;
  decision: string | null;
  reason: string | null;
}
interface CrewMember {
  name: string;
  universe: string;
}
interface Crew {
  /** Who runs each skill. Command and line are null for a job that is not a skill of its own. */
  voices: (CrewMember & { job: string; command: string | null; line: string | null })[];
  lenses: (CrewMember & { lens: string })[];
  refuters: CrewMember[];
  universes: { name: string; work: string; lead: string }[];
  example: { label: string; report: string };
}
interface Release {
  version: string;
  date: string;
  title: string;
}
interface VoidForge {
  version: string;
  commit: string;
  areas: Area[];
  checks: { name: string; lesson: string; about: string }[];
  skills: string[];
  lenses: string[];
  crew: Crew;
  guard: GuardAnswer[];
  recordings: Record<"checkFail" | "checkPass" | "probe" | "missionPlan" | "missionFail" | "missionPass", string>;
  install: string[];
  /** Every release of the current major version, newest first. */
  releases: (Release & { body: string })[];
  earlier: Release[];
}

export const vf: VoidForge = raw;

export const lessons = vf.areas.flatMap((area) => area.lessons.map((lesson) => ({ ...lesson, area })));
export type LessonWithArea = (typeof lessons)[number];

export const lessonPath = (id: string) => `/lessons/${id.toLowerCase()}`;

export function getLesson(id: string): LessonWithArea {
  const found = lessons.find((l) => l.id === id);
  if (!found) throw new Error(`No lesson ${id} in voidforge.json`);
  return found;
}

/** "VoidForge VF-01: text (Approve only if this is intended.)" → its parts. */
export function splitReason(reason: string): { id: string; text: string } {
  const m = reason.match(/^VoidForge (\S+): (.+?)(?: \(Approve only if this is intended\.\))?$/);
  if (!m) throw new Error(`Unexpected guard reason: ${reason}`);
  return { id: m[1], text: m[2] };
}

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
