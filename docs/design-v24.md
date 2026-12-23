# Design direction for v24

**Idea.** A working field manual: the kind kept in a truck or a cockpit. References: hazmat response guides (coloured sections you find by thumb), aircraft quick-reference handbooks (symptom first, then steps), all-weather notebooks (pale green paper).

**The one bold thing.** The cover and its thumb tabs. The cover is solid high-visibility yellow. Six areas of lessons each own a colour, and that colour appears only as a tab: on the home page, along the edge of every lesson, and beside every lesson number. Everything else stays quiet.

| Token | Light | Dark | Use |
|---|---|---|---|
| paper | `#E4ECDF` | `#12261E` | page |
| sheet | `#F6FAF3` | `#1A3329` | a lesson, a raised block |
| ink | `#15231C` | `#E6EFE3` | text |
| ink-soft | `#42544A` | `#A9BEB1` | secondary text |
| rule | `#B4C4B5` | `#365244` | lines that separate records |
| cover | `#FFC91F` | `#FFC91F` as ink on spruce | cover, focus, primary button |

Dark is a night edition, not an inversion: the cover turns to spruce with yellow lettering, so nothing glares.

**Type.** B612 for everything, Overpass Mono for commands and output only. (B612 has a mono, but it sets `./dist` and `https://` with visible gaps, which misleads in a command. Overpass comes from road-sign lettering, so it keeps the same family of ideas.) Airbus commissioned B612 for cockpit screens, so it is drawn to be read quickly and not misread.

**Layout.** Left aligned. Text lines under 72 characters. A lesson is a two-column record: field name, then text. On a phone the field name sits above the text.

**Material.** Real output only, recorded from the v24 scripts. No illustration and no icons, except the crew's portraits.

**The crew.** The characters who run the skills appear as printed plates: a square crop of the face in two inks, the cover's yellow `#FFC91F` on ink `#15231C`, never in full colour, because colour belongs to the lesson areas. The art is the v23 pulp art, whose halftone dots suit a printed manual. One file serves both themes: on spruce the dark ink sinks into the page. Beside the plate: the name set large, the universe, the line that opens their skill, and the job. They come after the product and the install steps, never before. The files are in `public/images/crew/`, at 192 pixels, and at 400 for the six who run a skill.

**Motion.** None on load. The only things that change are answers to what the visitor does: choosing a command, typing a search, copying.

**Rejected.** Condensed poster type (every developer tool has it), cream paper with a serif, black with a neon accent, card grids, stencil lettering and other army costume.
