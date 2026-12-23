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
  tenancy: "Whether one customer can reach another’s data",
  runtime: "Deploy scripts, health checks, the next restart",
  contracts: "Two files that each look right and don’t agree",
  "ui-states": "Loading, empty, error and success",
  claims: "What the docs say against what the code does",
};
/** Lines and sound effects from Tom's version 23 agent cards. */
const VOICES: Record<string, { says: string; bang: string }> = {
  Kusanagi: { says: "The net is vast and infinite. Your uptime should be too.", bang: "Blitz!" },
  Thanos: { says: "I am inevitable.", bang: "Thoom!" },
  Galadriel: { says: "Even the smallest pixel can change the course of a user\u2019s journey.", bang: "Shine!" },
  Bashir: { says: "I\u2019m not just cataloguing injuries. I\u2019m figuring out why the battle plan failed.", bang: "Crack!" },
  Sisko: { says: "I don\u2019t plan the architecture. I win the war. One mission at a time.", bang: "Kapow!" },
  Batman: { says: "I\u2019m not testing the code. I\u2019m testing every assumption behind it.", bang: "Wham!" },
};

/** What each portrait in public/images/comic shows. A name with no entry here fails the build. */
const PORTRAITS: Record<string, string> = {
  Bashir: "A young officer in a teal uniform, holding a scanner, with light bursting behind",
  Batman: "A detective in a blue hat and cape, reading a newspaper through a magnifying glass",
  Chani: "A desert fighter in a wrapped hood, with a sandworm rearing behind",
  Deathstroke: "A masked face, one half black steel and one half orange",
  "Feyd-Rautha": "A curly-haired young noble in armour under a pink sky, staring straight ahead",
  Galadriel: "An elf queen in green robes and a tall crown, looking up into the light",
  Kelsier: "A scarred figure in a headband with a sly smile, one hand glowing, coins in the air",
  Kenobi: "An old, bearded monk in a brown hood under two suns, holding out a glowing sword hilt",
  Kusanagi: "A cyborg with a sharp black fringe, lit in pink, between rows of servers",
  Loki: "A trickster with slicked-back green hair and a very wide grin",
  Maul: "A horned face covered in red and black tattoos, glaring",
  Picard: "A bald captain with a hand to the chin, in front of a wall of screens",
  "Red Hood": "A figure in a shining red helmet and red leather coat, holding up two revolvers",
  Riker: "A bearded officer in a red uniform, with a slight smile",
  Seldon: "An old professor with a white beard, in front of a sky full of equations",
  Sisko: "A bald, bearded commander in a blue dress uniform, leaning over a glowing map",
  Spock: "An officer in blue with pointed ears and a straight fringe, giving nothing away",
  Stark: "An engineer in red and gold armour, in front of a wall of diagrams",
  Thanos: "A huge purple figure in gold armour, holding up a jewelled gauntlet",
  Troi: "An officer in blue with long dark curls, looking at you closely",
};

export function portrait(name: string): { art: string; alt: string } {
  return { art: name.toLowerCase().replaceAll(" ", "-"), alt: describe(PORTRAITS, name) };
}

function describe<T>(table: Record<string, T>, key: string): T {
  if (!table[key]) throw new Error(`src/data/crew.ts has no description for "${key}"`);
  return table[key];
}

const order = Object.keys(JOBS);
export const voices = vf.crew.voices
  .map((v) => ({ ...v, does: describe(JOBS, v.job), ...describe(VOICES, v.name) }))
  .sort((a, b) => order.indexOf(a.job) - order.indexOf(b.job));
export const reviewers = vf.crew.lenses.map((l) => ({ ...l, does: describe(LENSES, l.lens) }));
