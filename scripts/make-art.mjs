#!/usr/bin/env node
// Cuts the web-sized art in public/images/comic from the version 23 originals.
// It only reads the originals: large PNGs come from git history, the supporting cast from the ignored hd-archive folder.
// Run it by hand after changing a crop: node scripts/make-art.mjs [name ...]
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp"; // installed with Next.js

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "public/images/comic");
const git = (commit, file) => execFileSync("git", ["show", `${commit}:public/images/${file}`], { cwd: root, maxBuffer: 1 << 26 });
const archive = (name) => fs.readFileSync(path.join(root, "public/images/agents/subs/hd-archive", `${name}.webp`));
// Commits that hold the originals. Pinned, because later commits replaced or removed the files.
const LAST_V23 = "6e44cb3", FIRST = "b93aa8a", SECOND = "0931dc7", THIRD = "8ded3fa";
const lead = (name, commit = FIRST) => () => git(commit, `agents/${name}.png`);
const strip = () => git(SECOND, "about-build-strip.png");

/** The largest Thanos is 256 pixels, so it is enlarged and its ink lines are sharpened again. */
const thanos = async () => sharp(git(LAST_V23, "agents/thanos.webp")).resize(1024, 1024, { kernel: "cubic" }).median(5).sharpen({ sigma: 3, m1: 0, m2: 6 }).linear(1.12, -10).png().toBuffer();

// name: [original, [left, top, width, height] as fractions, widths, quality]
const ART = {
  "cover-wide": [() => git(SECOND, "tutorials/tutorial-deploy.png"), [0, 0, 1, 1], [1100, 1600], 42],
  "cover-tall": [() => git(SECOND, "tutorials/tutorial-deploy.png"), [0.309, 0, 0.42, 1], [750], 42],
  forge: [() => git(FIRST, "panels/panel-prd.png"), [0.01, 0.01, 0.97, 0.97], [480, 900]],
  agents: [() => git(FIRST, "panels/panel-agents.png"), [0, 0.02, 1, 0.95], [480, 900]],
  ship: [() => git(FIRST, "panels/panel-ship.png"), [0.02, 0.01, 0.97, 0.97], [480, 800]],
  robot: [strip, [0.37, 0.02, 0.344, 0.47], [600]],
  developer: [strip, [0.641, 0.526, 0.252, 0.452], [440]],
  machine: [() => git(SECOND, "tutorials/tutorial-build.png"), [0.12, 0.03, 0.6, 0.94], [480, 800]],
  officer: [strip, [0.114, 0.016, 0.238, 0.476], [420]],
  council: [strip, [0.114, 0.526, 0.238, 0.45], [420]],
  toolbox: [() => git(FIRST, "tutorials/tutorial-install.png"), [0.02, 0.02, 0.96, 0.96], [480, 800]],
  crowd: [() => git(LAST_V23, "og-image.png"), [0.01, 0.01, 0.98, 0.97], [900, 1600], 40],
  creator: [() => git("aaa6d9c", "thomas-mcleod.png"), [0, 0, 1, 1], [480]],
  // One cover for each area of lessons
  "area-deploy": [() => git(FIRST, "tutorials/tutorial-deploy.png"), [0.02, 0.02, 0.76, 0.96], [420]],
  "area-host": [() => git(SECOND, "tutorials/tutorial-build.png"), [0.19, 0.06, 0.44, 0.9], [420]],
  "area-data": [strip, [0.37, 0.53, 0.21, 0.44], [380]],
  "area-auth": [strip, [0.73, 0.02, 0.163, 0.47], [300]],
  "area-tests-ci": [lead("batman"), [0.2, 0, 0.78, 0.98], [420]],
  "area-ai": [() => git(FIRST, "tutorials/tutorial-build.png"), [0.12, 0.02, 0.74, 0.93], [420]],
  // The six who run a skill
  kusanagi: [lead("kusanagi"), [0.13, 0.04, 0.74, 0.925], [180, 480, 800]],
  thanos: [thanos, [0.13, 0.02, 0.76, 0.95], [180, 480, 760]],
  galadriel: [lead("galadriel"), [0.01, 0.03, 0.69, 0.8625], [180, 480, 720]],
  bashir: [lead("bashir", THIRD), [0.26, 0.05, 0.72, 0.9], [180, 480, 750]],
  sisko: [lead("sisko", SECOND), [0.01, 0.02, 0.74, 0.925], [180, 480, 770]],
  batman: [lead("batman"), [0.14, 0.01, 0.76, 0.95], [180, 480, 780]],
  // The rest of the crew
  kenobi: [lead("kenobi"), [0.03, 0.02, 0.74, 0.925], [180, 360, 480]],
  picard: [lead("picard", SECOND), [0.08, 0.03, 0.76, 0.95], [180, 360, 480]],
  stark: [lead("stark"), [0.12, 0, 0.78, 0.975], [180, 360, 480]],
  chani: [lead("chani", SECOND), [0.02, 0.03, 0.76, 0.95], [180, 360, 480]],
  kelsier: [() => git(LAST_V23, "agents/kelsier.webp"), [0.1, 0.03, 0.76, 0.95], [180, 320]],
  seldon: [() => git(LAST_V23, "agents/seldon.webp"), [0.12, 0.02, 0.76, 0.95], [180, 360, 480]],
  spock: [() => archive("spock"), [0.11, 0.02, 0.78, 0.975], [180, 360, 480]],
  riker: [() => archive("riker"), [0.13, 0.03, 0.74, 0.925], [180, 360, 480]],
  troi: [() => archive("troi"), [0.22, 0.01, 0.78, 0.975], [180, 360, 480]],
  deathstroke: [() => archive("deathstroke"), [0.11, 0.01, 0.78, 0.975], [180, 360, 480]],
  "feyd-rautha": [() => archive("feyd-rautha"), [0.13, 0.05, 0.74, 0.925], [180, 360, 480]],
  loki: [() => archive("loki"), [0.14, 0.05, 0.72, 0.9], [180, 360, 480]],
  maul: [() => archive("maul"), [0.12, 0.01, 0.76, 0.95], [180, 360, 480]],
  "red-hood": [() => archive("red-hood"), [0.12, 0.01, 0.76, 0.95], [180, 360, 480]],
};

fs.mkdirSync(out, { recursive: true });
const wanted = process.argv.slice(2);
const files = await Promise.all(Object.entries(ART).filter(([name]) => !wanted.length || wanted.includes(name)).map(async ([name, [source, [l, t, w, h], widths, quality = 44]]) => {
  const input = await source();
  const { width, height } = await sharp(input).metadata();
  const box = { left: Math.round(l * width), top: Math.round(t * height), width: Math.floor(w * width), height: Math.floor(h * height) };
  return Promise.all(widths.map(async (size) => {
    const info = await sharp(input).extract(box).resize({ width: size }).avif({ quality, effort: 7, chromaSubsampling: "4:2:0" }).toFile(path.join(out, `${name}-${size}.avif`));
    console.log(`${name}-${size}.avif ${info.width}x${info.height} ${Math.round(info.size / 1024)} KB`);
    return [info.width, info.height];
  })).then((sizes) => [name, sizes]);
}));

// The Art component reads the sizes from here.
const index = path.join(root, "src/data/art.json");
const all = { ...(fs.existsSync(index) && wanted.length ? JSON.parse(fs.readFileSync(index, "utf8")) : {}), ...Object.fromEntries(files) };
fs.writeFileSync(index, `{\n${Object.entries(all).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(",\n")}\n}\n`);
