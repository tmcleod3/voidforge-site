import { vf } from "@/data/voidforge";

// Plain-word descriptions of the jobs in the VoidForge cast skill. The names, universes, commands
// and lines come from the repo through voidforge.json. A job with no entry here fails the build.
const JOBS: Record<string, string> = {
  preflight: "Checks a deploy before and after it goes out.",
  review: "Reviews risky changes, and asks for proof.",
  ux: "Reviews your interface from real screenshots.",
  debrief: "Finds out what went wrong and writes the lesson.",
  campaign: "Runs a long build, one mission at a time.",
  "planted bugs": "Breaks the code on purpose, to see whether the test notices.",
};
const LENSES: Record<string, string> = {
  authz: "Who may do what, and whether the code checks",
  tenancy: "Whether one customer can reach another's data",
  runtime: "Deploy scripts, health checks, the next restart",
  contracts: "Two files that each look right and don't agree",
  "ui-states": "Loading, empty, error and success",
  claims: "What the docs say against what the code does",
};

function describe(table: Record<string, string>, key: string): string {
  if (!table[key]) throw new Error(`src/data/crew.ts has no description for "${key}"`);
  return table[key];
}

const order = Object.keys(JOBS);
export const voices = vf.crew.voices
  .map((v) => ({ ...v, does: describe(JOBS, v.job) }))
  .sort((a, b) => order.indexOf(a.job) - order.indexOf(b.job));
export const reviewers = vf.crew.lenses.map((l) => ({ ...l, does: describe(LENSES, l.lens) }));
