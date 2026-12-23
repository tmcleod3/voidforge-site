# voidforge.build

The website for [VoidForge](https://github.com/tmcleod3/voidforge), a Claude Code plugin that warns your agent before it repeats a known production failure.

It is a static Next.js site with plain CSS and no other runtime dependencies. Vercel hosts it.

## Work on it

```bash
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run sync` | Regenerates `src/data/voidforge.json` from the VoidForge repo |
| `npm test` | Builds the site, then checks every link, anchor, old URL, install command and lesson page |
| `npm run lint`, `npm run typecheck` | ESLint and TypeScript |

## Update it for a new VoidForge release

Lessons, checks, guard answers, terminal output and release notes come from the VoidForge repo. Don't edit them here.

1. Run `npm run sync -- /path/to/voidforge`. It runs the real checks and hooks and records what they print. Without a path it clones the repo.
2. Read the diff of `src/data/voidforge.json`.
3. Read the pages in `src/app/` against the new release. The sentences are written by hand.
4. Run `npm test`.

## Where things are

- `src/app/`: the pages
- `src/data/upgrade.ts`: what replaced each version 23 command
- `scripts/old-urls.json`: every URL of the old site. Each must redirect to something that exists (`vercel.json`).
- `docs/PRD.md`, `docs/design-v24.md`: what the site is for, and how it should look
- `scripts/make-art.mjs`, `scripts/make-lettering.py`: cut the pictures and draw the page titles. Run by hand
- `scripts/og-image.html`: the source of the share image

`CLAUDE.md`, `HOLOCRON.md`, `.claude/`, `docs/methods/` and `docs/patterns/` are left over from building this site with version 23. The site does not use them.

## Licence

MIT. The fonts in `src/fonts/` have their own licence files.
