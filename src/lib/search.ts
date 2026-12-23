/** Turns "users' uploaded photos are gone" into groups of word stems. A row matches a group if it has any stem in it. */
const FILLER = new Set(
  "a after all an and any are at be been but by can cannot can't do does doesn't for from get gets got had has have i in is isn't it its just keeps my no not of on or our s so some that the their them then there they this to users was we were when where which while who why will with won't you your".split(" "),
);

/** Words people use for a symptom, and the stems the lessons use for it. */
const SAME: string[][] = [
  ["photo", "picture", "image", "avatar", "upload"],
  ["gone", "missing", "lost", "disappear", "vanish", "deleted", "delete", "destroy", "wiped"],
  ["forever", "endless", "infinite", "loop"],
  ["login", "log in", "signin", "sign in", "sign-in"],
  ["crash", "restart"],
  ["slow", "hang", "timeout"],
  ["password", "credential", "secret", "token"],
  ["twice", "duplicate", "double"],
  ["prompt", "llm", "model"],
];

const stem = (word: string) => (word.length > 4 ? word.replace(/(ing|ed|es|s)$/, "") : word);

export function queryGroups(query: string): string[][] {
  const words = query.toLowerCase().replace(/['’]s?\b/g, "").split(/[^a-z0-9._/-]+/).filter((w) => w && !FILLER.has(w));
  return words.map((word) => {
    const root = stem(word);
    const same = SAME.filter((group) => group.some((g) => stem(g) === root)).flat().map(stem);
    return [...new Set([root, ...same])];
  });
}

export const score = (text: string, groups: string[][]) => groups.filter((g) => g.some((s) => text.includes(s))).length;
