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
/** What each portrait in public/images/crew shows. A name with no entry here fails the build. */
const PORTRAITS: Record<string, string> = {
  Bashir: "A young officer in a high-collared uniform, looking off to one side in front of a wall of instruments",
  Batman: "A detective in a hat and cape, frowning over a magnifying glass",
  Chani: "A desert fighter in a wrapped hood, with a sandworm rearing behind",
  Deathstroke: "A masked face, one half dark and one half light",
  "Feyd-Rautha": "A curly-haired young noble in armour, staring straight ahead",
  Galadriel: "An elf queen in a tall crown, looking up into the light",
  Kelsier: "A scarred figure in a headband, with a sly smile",
  Kenobi: "An old, bearded monk in a deep hood, with rays of light behind",
  Kusanagi: "A cyborg with a sharp black fringe, facing you between rows of servers",
  Loki: "A trickster with slicked-back hair and a very wide grin",
  Maul: "A horned, tattooed face, glaring",
  Picard: "A bald captain, frowning in thought",
  "Red Hood": "A smooth, shining helmet that hides everything above the mouth",
  Riker: "A bearded officer with a slight smile",
  Seldon: "An old professor with a white beard, in front of a wall of equations",
  Sisko: "A bald, bearded commander in dress uniform, watching the bridge",
  Spock: "An officer with pointed ears and a straight fringe, giving nothing away",
  Stark: "An engineer with swept-back hair, in front of a wall of blueprints",
  Thanos: "A huge, heavy-jawed figure holding up a jewelled gauntlet",
  Troi: "An officer with long dark curls, looking at you closely",
};

export function portrait(name: string): { file: string; alt: string } {
  return { file: name.toLowerCase().replaceAll(" ", "-"), alt: describe(PORTRAITS, name) };
}

function describe(table: Record<string, string>, key: string): string {
  if (!table[key]) throw new Error(`src/data/crew.ts has no description for "${key}"`);
  return table[key];
}

const order = Object.keys(JOBS);
export const voices = vf.crew.voices
  .map((v) => ({ ...v, does: describe(JOBS, v.job) }))
  .sort((a, b) => order.indexOf(a.job) - order.indexOf(b.job));
export const reviewers = vf.crew.lenses.map((l) => ({ ...l, does: describe(LENSES, l.lens) }));
