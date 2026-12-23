# PRD: voidforge.build for v24

Status: built on branch `v24-site`, 2026-12-22. Replaces `docs/archive/PRD-v23.md`. The findings behind it are in `docs/v24-review.md`.

## Audience

Developers who let Claude Code write and deploy real software, and who run at least part of it themselves: a server, a reverse proxy, a database, a deploy script. They arrive in one of three ways:

1. **From a link**, never having heard of VoidForge.
2. **From a search for a symptom**, such as "Cloudflare flexible redirect loop", landing on one lesson.
3. **From v23**, wondering where the agents went. (They are the crew who run the skills: `docs/website-brief.md`, rule 4, in the VoidForge repo.)

Not for: people who want an app builder, or who don't use a terminal. The site should let them find that out quickly.

## The one message

**VoidForge warns your agent just before it repeats a known production failure.**

Everything on the site either shows that happening, helps someone install it, or states a limit.

## Pages

| Page | The visitor must be able to |
|---|---|
| `/` | Say what it is after one screen, see the guard answer a real command, decide whether their stack fits, reach the install page. |
| `/lessons` | Find a lesson by symptom, area, or "has a check", with or without JavaScript. |
| `/lessons/vf-01` to `vf-50` | Fix the problem they searched for, without installing anything. Then see that VoidForge would have caught it. |
| `/how-it-works` | Explain which parts are deterministic and which depend on the model, and what the known limits are. |
| `/install` | Finish an install, prove that it worked, wire the checks into a deploy script, and know how to remove it. |
| `/upgrade` | Remove v23 safely, and find what replaced the command or tool they used. |
| `/changelog` | See what changed in v24 and when earlier versions shipped. |

## What gets deleted, and where its URL goes

All permanent redirects, in `vercel.json`. The full list of old URLs is in `scripts/old-urls.json`.

| Old | New |
|---|---|
| `/tutorial`, `/tutorial/install` and the getting-started tutorials | `/install` |
| `/tutorial/migrate` | `/upgrade` |
| Tutorials for campaign, PRD, review, deploy, lessons | the matching section of `/how-it-works`, or `/lessons` |
| Tutorials for removed tools, `/forge-labs`, `labs.voidforge.build` | `/upgrade#removed` |
| `/commands`, `/commands/*` | the replacement if there is one, otherwise `/upgrade#commands` |
| `/agents`, `/agents/*` | `/how-it-works#cast` |
| `/patterns`, `/patterns/*` | `/upgrade#patterns` |
| `/protocol`, `/protocol/*` | `/how-it-works` |
| `/prophecy` | `/changelog` |
| `/about` | `/#author` |

## Truth rules

- Lessons, checks, skills, version, release list and all terminal output come from the VoidForge repo through `npm run sync`. It writes `src/data/voidforge.json` with the commit it read. The footer shows that commit.
- Terminal output is recorded by running the real scripts, never typed by hand.
- "About 400 field reports" is the author's figure, from the v24 README.
- No users, quotes, logos, benchmarks or download counts. There is no GitHub release for v24.0.0 yet, so the site does not link to one.

## How we'll know it works

Before going live:

- A reader who has never seen it can say what it is, whether it fits them, and how to start, from the home page alone.
- The install commands, copied from the site, succeed in a clean home folder.
- Every old URL lands on a page that exists. Every internal link and anchor resolves.
- All pages read fully without JavaScript, by keyboard, in both themes, with no sideways scroll at 375, 768 and 1440 px.
- Lighthouse: 95 or higher in all four categories on `/`, `/lessons` and `/install`, mobile.

After going live, once Plausible is switched on (it is wired up but has no domain set):

- Visits to `/install` as a share of visits, and how many lesson pages get search traffic.

## Out of scope

Accounts, comments, a docs portal, a theme switch (the site follows the system setting), a blog, translations.
