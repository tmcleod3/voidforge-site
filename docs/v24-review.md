# Review of the v23 site, before the v24 rebuild

Read on 2026-12-22 from voidforge.build at 375, 768 and 1440 px, as a developer who has never heard of VoidForge. 155 URLs in the sitemap.

## The four questions a stranger asks

| Question | What the site answers |
|---|---|
| What is it? | "A build methodology with 264+ AI agents across 9 fictional universes." It never says that it works inside Claude Code, or what problem it solves. |
| Is it for me? | Nothing says which stack, which tool, or which kind of project. |
| Why trust it? | Counts (agents, commands, patterns, tests). No example of it catching anything. |
| How do I start? | `npx voidforge-build`, which v24 has replaced. Following the site today installs the old product. |

## What goes wrong on screen

- The hero text is invisible until JavaScript fades it in. Half a second after load, the first screen is a starfield and a logo; without JavaScript it stays that way.
- At 768 px every page scrolls sideways: the navigation is 963 px wide.
- `/agents` is 25,667 px tall on a phone.
- One dark theme only. Comic lettering in capitals makes headings slow to read.
- 75 MB of images in the repo, most of them portraits of characters from other people's films, books and comics.

## Keep

- The domain, the static export, the security headers and the CI checks.
- The rule that numbers come from data and not from someone's memory.
- Search, narrowed to the one thing worth searching: the lessons.
- The author's name and links.

## Change

- The message: from "a team of 264 agents" to one promise, that it warns the agent before it repeats a known production failure.
- The proof: from counts to real output and real lessons, including the limits.
- The start: from a wizard to three `claude plugin` commands and one setup step.
- The look: from a comic book to a working manual, in light and dark.

## Delete

- Pages for commands, agents, universes, build phases, code patterns, 20 tutorials, Forge Labs and Prophecy. v24 removed what they describe. Every URL redirects to the closest thing that still exists.
- All character art, the starfield, the animation library and the image generation scripts.
