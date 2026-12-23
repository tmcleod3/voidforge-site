# Design direction for v24

> **Don't flatten this.** In December 2026 the site was redesigned as a quiet, two-colour field manual. Tom turned it down: "Full colour... I miss my old design this lost all the golden era comic book flare... it was supposed to feel like reading a 60s-70s comic + 50s sci fi movie." Cleaner, calmer or more minimal is the wrong direction here. If you change the design, change it towards the comic.

**Idea.** You are reading a comic from the 1960s or 70s, and it has a 1950s science-fiction film showing in the middle of it. Home is an issue: cover, story pages, a back-issue catalogue, a coupon, a letters page. The crew section on How it works is the film: title card, lobby cards, credits. The words underneath are dead serious.

**The other pages.** Every page but home and the lessons opens with a film poster: a sunburst in its own colour, the title in three-dimensional lettering, a picture, and the opening words in a plain box. Below it lie sheets of newsprint. Lessons is the back-issue catalogue, one coloured series for each area. A lesson is a case file in its series' colour. The steps on Install and Upgrade are numbered panels. The skills on How it works and Install are presented by the crew member who does the work. A missing page is "Lost in space!"

## What must be kept

These come from Tom's version 23 design and are the base of this one.

1. **The void.** Near-black space with stars that twinkle. Everything printed lies on top of it.
2. **Full colour.** Orange, yellow, electric blue, green, red and pink, used flat and bright, with black lettering on them.
3. **The lettering.** Bangers for anything that shouts. The VoidForge masthead runs from orange through yellow to blue and slams in from the left once.
4. **Tom's art**, in full colour and at a real size. Never tinted, shrunk to icons or swapped for stock pictures.
5. **Thick black panel borders, gutters and halftone dots.**
6. **Speech balloons and sound effects.** Every character has a line and a sound (Thanos: "I am inevitable." and "Thoom!"), written by Tom.
7. **Green-on-black screens** for commands and output.
8. **"From nothing, everything."** and the credits line in the footer.

## Rules that keep it readable

- Comic lettering is for headings, balloons, captions and labels. Anything longer than two sentences is set in Libre Franklin, dark on light.
- Dots behind text are a paler tint of the same ink, near the foot of the panel. They never darken.
- Lesson text is always Libre Franklin at 1.1rem, near-black on off-white, with no dots or pictures behind it. Colour is for the labels beside it.
- The install commands are on the cover, in the first window on a desktop.
- One burst to a page at most. Sound effects answer the reader: "Halt!" shows when the guard stops a command, a character's sound when you point at the cover.
- Motion is the masthead once, the stars and the bursts. All of it stops for reduced motion.
- No invented reviews, readers' letters or events. The letters page asks the questions a reader would ask, and gives the honest limits.
- A picture carries the story; the facts are always in text too.

| Token | Value | Use |
|---|---|---|
| void | `#0A0A0F` | space, header, footer |
| news | `#F6EAD0`, at night `#E2D0A4` | newsprint pages |
| line | `#14100C` | ink: borders and text |
| orange, yellow, blue | `#FF6B35` `#FFD700` `#00D4FF` | plates, masthead |
| green, red, pink | `#39FF14` `#FF2D55` `#FF6EB4` | plates (green and red a little softer behind text) |

**Type.** Bangers (display), Comic Neue Bold (balloons and captions), Libre Franklin (reading), Space Mono (code). Bangers and Space Mono are the version 23 fonts. All are in `src/fonts/`, with their licences.

**Dark preference.** The paper dims, as if lit by a lamp. The inks stay.

**Art.** `node scripts/make-art.mjs` cuts `public/images/comic/` from the version 23 originals. The large ones are in git history. The supporting cast come from `public/images/agents/subs/hd-archive/`, which git ignores and which exists only on Tom's Mac: read it, never change it. No new art was generated. The largest Thanos is 256 pixels, so it was enlarged and sharpened. Nothing was drawn for the titles either: `scripts/make-lettering.py` bends and extrudes the Bangers outlines into SVG files.

**Picture weight.** Give `Art` the width the picture is really shown at, and cut a small copy for small spots. The faces in the universe list are 180 pixels wide, not 480. Pictures below the first window load as you scroll.

**Where things are.** `src/app/globals.css` (tokens and shared pieces), `home.css`, `film.css` (the crew) and `pages.css` (everything else). `src/components/comic.tsx` has pictures, posters, pages, balloons and bursts.
