#!/usr/bin/env node
// Reads the VoidForge repo and writes src/data/voidforge.json. Every lesson, check, count,
// command and piece of terminal output on the site comes from here.
//
//   npm run sync                 clone the main branch into a temp folder and read it
//   npm run sync -- <checkout>   read a local checkout instead
//
// Terminal output is recorded by running the real scripts against small sample projects made in
// a temp folder. HOME and VF_HOME point there too, so nothing touches your own ~/.voidforge.
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

const REPO = "https://github.com/tmcleod3/voidforge.git";
const OUT = path.resolve(import.meta.dirname, "../src/data/voidforge.json");
const tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "vf-sync-")));
const must = (value, what) => {
  if (!value || (Array.isArray(value) && value.length === 0)) throw new Error(`sync: could not read ${what}`);
  return value;
};

let src = process.argv[2] && path.resolve(process.argv[2]);
if (!src) {
  src = path.join(tmp, "voidforge");
  execFileSync("git", ["clone", "-q", "--depth", "1", REPO, src], { stdio: "inherit" });
}
const read = (p) => fs.readFileSync(path.join(src, p), "utf8");
const plugin = path.join(src, "plugins/voidforge");
const list = (dir) => fs.readdirSync(path.join(src, dir)).map((f) => f.replace(/\.md$/, "")).sort();

// --- lessons ---------------------------------------------------------------------------------
// Order and short names are the site's; everything inside an area comes from the rules file.
const AREAS = [
  ["deploy", "Deploys"],
  ["host", "Hosts and proxies"],
  ["data", "Databases"],
  ["auth", "Auth and payments"],
  ["tests-ci", "Tests and CI"],
  ["ai", "LLM features"],
];
const FIELDS = { Trigger: "trigger", Symptom: "symptom", Fix: "fix", Verify: "verify", "Not this": "notThis", Also: "also", Check: "check", Source: "source" };

function parseArea([slug, name]) {
  const text = read(`plugins/voidforge/rules/${slug}.md`);
  const paths = [...text.split("---")[1].matchAll(/^\s*- "?([^"\n]+)"?$/gm)].map((m) => m[1]);
  const lessons = text.split(/^### /m).slice(1).map((block) => {
    const [head, ...lines] = block.trim().split("\n");
    const [id, title] = head.split(" · ");
    const lesson = { id, title };
    let field;
    for (const line of lines.filter((l) => l.trim())) {
      const m = line.match(/^- \*\*([^:]+):\*\* (.+)$/);
      if (m) lesson[(field = must(FIELDS[m[1]], `field "${m[1]}" in ${id}`))] = m[2];
      // A list under a field becomes that field's points.
      else if (field && line.startsWith("  - ")) ((lesson.points ??= {})[field] ??= []).push(line.slice(4));
      else throw new Error(`sync: line not understood in ${id}: ${line}`);
    }
    for (const f of ["title", "trigger", "symptom", "fix", "source"]) must(lesson[f], `${f} of ${id}`);
    return lesson;
  });
  return { slug, name, bytes: Buffer.byteLength(text), paths: must(paths, `paths of ${slug}`), lessons: must(lessons, `lessons in ${slug}`) };
}
const ruleFiles = fs.readdirSync(path.join(plugin, "rules")).map((f) => f.replace(/\.md$/, ""));
const unknown = ruleFiles.filter((f) => !AREAS.some(([slug]) => slug === f));
if (unknown.length) throw new Error(`sync: new lesson area(s) ${unknown.join(", ")}: add them to AREAS`);
const areas = AREAS.map(parseArea);

// --- running the real scripts ----------------------------------------------------------------
const env = {
  ...process.env, HOME: tmp, VF_HOME: path.join(tmp, ".voidforge"),
  GIT_CONFIG_GLOBAL: "/dev/null", GIT_CONFIG_NOSYSTEM: "1",
  GIT_AUTHOR_NAME: "sample", GIT_AUTHOR_EMAIL: "sample@example.com", GIT_AUTHOR_DATE: "2026-01-01T00:00:00Z",
  GIT_COMMITTER_NAME: "sample", GIT_COMMITTER_EMAIL: "sample@example.com", GIT_COMMITTER_DATE: "2026-01-01T00:00:00Z",
};
const run = (cmd, args, cwd, input) => {
  const r = spawnSync(cmd, args, { cwd, env, input, encoding: "utf8" });
  return { out: (r.stdout + r.stderr).trimEnd(), code: r.status };
};
const vfCheck = path.join(plugin, "bin/vf-check");
const sample = (name, files) => {
  const dir = path.join(tmp, name);
  for (const [f, body] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true });
    fs.writeFileSync(path.join(dir, f), body);
  }
  run("git", ["init", "-q", "-b", "main"], dir);
  run("git", ["add", "-A"], dir);
  run("git", ["commit", "-qm", "sample"], dir);
  return dir;
};

const checkList = run("bash", [vfCheck, "list"], tmp).out;
const checks = must(checkList.split("\n").map((l) => {
  const [, name, lesson, about] = l.match(/^\s*(\S+)\s+(VF-\d+) — (.+)$/);
  return { name, lesson, about };
}), "vf-check list");

// The guard hook, asked about each command exactly as Claude Code asks it.
const guard = [
  "rsync -az --delete ./dist/ prod:/srv/app/",
  "rm -rf /srv/app/uploads",
  'psql "$DATABASE_URL" -c "DELETE FROM sessions;"',
  "docker compose down -v",
  "git push --force origin main",
  "kill $(lsof -ti :3000)",
  "pkill -f server.js",
  "pkill -f '[n]ext-server' -n",
  "docker image prune -a",
  "rsync -az --delete --exclude uploads --exclude .env ./dist/ prod:/srv/app/",
].map((command) => {
  const { out } = run("bash", [path.join(plugin, "hooks/guard.sh")], tmp, JSON.stringify({ tool_input: { command } }));
  const answer = out ? JSON.parse(out).hookSpecificOutput : null;
  return { command, decision: answer?.permissionDecision ?? null, reason: answer?.permissionDecisionReason ?? null };
});
if (guard.filter((g) => g.decision === "ask").length !== guard.length - 1) throw new Error("sync: the guard answered differently than the site explains; review the guard list");

const shop = sample("shop", {
  "deploy.sh": '#!/usr/bin/env bash\nset -e\nexport $(cat .env | xargs)\nnpm run build\nrsync -az --delete ./dist/ prod:/srv/shop/\n',
});
const checkFail = run("bash", [vfCheck, "static", "."], shop);
fs.writeFileSync(path.join(shop, "deploy.sh"), '#!/usr/bin/env bash\nset -e\nnpm run build\nrsync -az --delete --exclude .env --exclude uploads ./dist/ prod:/srv/shop/\n');
const checkPass = run("bash", [vfCheck, "static", "."], shop);

// A server whose API is down and whose catch-all answers every path with index.html.
const server = http.createServer((_, res) => { res.setHeader("content-type", "text/html"); res.end("<!doctype html><title>Shop</title>"); });
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const origin = `http://127.0.0.1:${server.address().port}`;
const probe = await new Promise((resolve) => {   // async: the server lives in this process
  const p = spawn("bash", [vfCheck, "spa-probe", origin, "/api/health", '"ok":true'], { cwd: tmp, env });
  let out = "";
  p.stdout.on("data", (d) => (out += d)); p.stderr.on("data", (d) => (out += d));
  p.on("close", (code) => resolve({ out: out.trimEnd().replaceAll(origin, "https://shop.example"), code }));
});
server.close();

// A mission that fails, then passes. Approval normally needs a person at a terminal; the sample
// writes the approved hash itself, which is the one step here that is not how you would use it.
const vm = path.join(src, "plugins/voidforge-campaign/bin/vf-mission");
const missions = "## M1 · Health endpoint\ncovers: R1\n\n```done_when\ntest -f health.json\ngrep -q '\"ok\": true' health.json\n```\n";
const camp = sample("camp", { "health.json": '{ "ok": false }\n', ".voidforge/campaign/missions.md": missions });
const hash = run("bash", [vm, "hash", "M1"], camp).out;
fs.writeFileSync(path.join(camp, ".voidforge/campaign/approved"), `M1 ${hash}\n`);
const missionFail = run("bash", [vm, "run", "M1"], camp);
fs.writeFileSync(path.join(camp, "health.json"), '{ "ok": true }\n');
run("git", ["commit", "-qam", "M1"], camp);
const missionPass = run("bash", [vm, "run", "M1"], camp);
for (const [name, r, code] of [["static fail", checkFail, 1], ["static pass", checkPass, 0], ["probe", probe, 1], ["mission fail", missionFail, 1], ["mission pass", missionPass, 0]]) {
  if (r.code !== code) throw new Error(`sync: recording "${name}" exited ${r.code}, expected ${code}:\n${r.out}`);
}

// --- the crew --------------------------------------------------------------------------------
// Who runs what comes from the cast skill, which universe a name is from comes from its roster,
// and each character's line is the one that opens the skill they run.
const castText = read("plugins/voidforge/skills/cast/SKILL.md");
const rosterText = read("plugins/voidforge/skills/cast/roster.md").split(/^## /m).slice(1);
const names = (text) => text.split(/, and |, or |, | and | or /).map((n) => n.trim());
const leads = names(must(castText.match(/lead for the main agent of a domain: ([^.]+)\./), "cast leads")[1]);
const universes = must([...castText.split("Choose the universe by domain:")[1].split(/^2\. /m)[0].matchAll(/^\s+- ([^:\n]+): (.+)$/gm)], "universes")
  .map(([, name, work], i) => ({ name, work, lead: leads[i] }));
const universeOf = (name) => {
  const has = new RegExp(`^(Leads?: .*\\b|- )${name}\\b`, "m");
  const section = must(rosterText.find((s) => has.test(s)), `universe of ${name}`);
  return must(universes.find((u) => section.toUpperCase().startsWith(u.name.toUpperCase())), `universe for ${section.split("\n")[0]}`).name;
};
for (const u of universes) if (universeOf(u.lead) !== u.name) throw new Error(`sync: ${u.lead} does not lead ${u.name}`);
const member = (name) => ({ name, universe: universeOf(name) });
const voiced = Object.fromEntries(["voidforge", "voidforge-campaign"].flatMap((p) =>
  list(`plugins/${p}/skills`).map((skill) => [skill, { command: `/${p}:${skill}`, line: read(`plugins/${p}/skills/${skill}/SKILL.md`).match(/^\*(\w+) runs [^.]+\. (.+)\*$/m) }])));
const crew = {
  voices: names(must(castText.match(/The skill voices are ([^.]+)\./), "skill voices")[1]).map((v) => {
    const [, name, job] = must(v.match(/^(\S+) \((.+)\)$/), `voice "${v}"`);
    const skill = voiced[job];
    if (skill && skill.line?.[1] !== name) throw new Error(`sync: the ${job} skill does not open with ${name}`);
    return { ...member(name), job, command: skill?.command ?? null, line: skill?.line[2] ?? null };
  }),
  lenses: must([...castText.split("review lenses use fixed names:")[1].split("Refuters")[0].matchAll(/^- (\S+): (.+)$/gm)], "lens names")
    .map(([, lens, name]) => ({ ...member(name), lens })),
  refuters: names(must(castText.match(/Refuters are adversaries: (.+?), in that order/), "refuters")[1]).map(member),
  universes,
  example: { label: must(castText.match(/such as `([^`]+)`/), "name example")[1], report: must(castText.match(/reporting back \("([^"]+)"\)/), "report example")[1] },
};

// --- install commands, releases, skills ------------------------------------------------------
const installBlock = read("README.md").split("## Install")[1].match(/```bash\n([\s\S]*?)```/)[1];
const install = must([...installBlock.matchAll(/^(claude plugin [^#\n]*?)\s*(?:#.*)?$/gm)].map((m) => m[1]), "install commands");
const changelog = read("CHANGELOG.md").split(/^## \[/m).slice(1).map((entry) => {
  const [, version, date] = entry.match(/^([^\]]+)\] - (\S+)/) ?? [];
  return { version, date, title: entry.match(/^### (.+)$/m)?.[1] ?? "", body: entry.split("\n").slice(1).join("\n").trim() };
}).filter((r) => r.version && r.date);
const latest = must(changelog[0], "latest release");
const version = JSON.parse(read("plugins/voidforge/.claude-plugin/plugin.json")).version;
if (latest.version !== version) throw new Error(`sync: changelog says ${latest.version}, plugin says ${version}`);

const current = (r) => r.version.split(".")[0] === version.split(".")[0];
const data = {
  version,
  commit: run("git", ["-C", src, "rev-parse", "HEAD"], tmp).out,
  areas,
  checks,
  skills: list("plugins/voidforge/skills"),
  lenses: list("plugins/voidforge/lenses"),
  crew,
  guard,
  recordings: {
    checkFail: checkFail.out, checkPass: checkPass.out, probe: probe.out,
    missionPlan: missions.trim(), missionFail: missionFail.out, missionPass: missionPass.out,
  },
  install,
  // The current major version in full, newest first. Older ones by title only.
  releases: changelog.filter(current).map((r) => ({ ...r, body: r.body.replace(/^### .+\n+/, "") })),
  earlier: changelog.filter((r) => !current(r)).map(({ version, date, title }) => ({ version, date, title })),
};
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(data, null, 2) + "\n");
fs.rmSync(tmp, { recursive: true, force: true });
const n = areas.reduce((s, a) => s + a.lessons.length, 0);
console.log(`v${version} @ ${data.commit.slice(0, 7)}: ${n} lessons, ${checks.length} checks, ${data.skills.length} skills, ${data.earlier.length} earlier releases`);
