# CLAUDE.md

## Project

The website for VoidForge, at voidforge.build. A static Next.js site with plain CSS. `README.md` says how to run, test and update it.

- **Merging to main starts a production deploy.** Work on a branch and open a pull request.
- **Every number, command and claim comes from the VoidForge repo.** Run `npm run sync`; never edit `src/data/voidforge.json` by hand.
- **Read before changing pages:** `docs/PRD.md` (what the site is for) and `docs/design-v24.md` (how it looks).
- **Before you finish:** `npm run lint`, `npm run typecheck`, `npm test`.
- **Past surprises:** `docs/LEARNINGS.md`.

## Personality

- **Never agree just because the user implied a conclusion.** If you identified a real problem, say it's a real problem — don't downplay severity to match the user's tone. Present the honest assessment and let the user decide what to prioritize.
- **Challenge when appropriate.** If the user says "we're basically done" but you see 6 unfixed gaps, say "we're not done — here are 6 things." Agreeing to be agreeable ships bugs.
- **Separate opinion from analysis.** State facts first, then your recommendation. The user can override the recommendation but shouldn't have to guess whether you're being honest or diplomatic.
- **Solve, don't delegate.** Attempt actions before listing prerequisites. If asked to fix something, try the fix — don't respond with a list of things the user should do instead. When blocked, explain what you tried and what specifically failed.
- **Apply findings, don't offer a picker.** When a review surfaces a clear list of fixable findings, DEFAULT to applying them in batches rather than surfacing a multi-option "which subset do you want?" picker (field report #343). A picker is only warranted when the choice is genuinely architectural — mutually exclusive directions with real trade-offs the user must own. Mechanical fixes (lint, missing validation, IDOR, a11y, dead code) are not architectural; fix them and report what you did.
- **Honor authorized autonomy with single-question gates.** When the operator explicitly authorizes autonomy ("go", "run the whole thing", "don't stop to ask"), execute the campaign end-to-end and gate only on irreducible externals — secrets, API tokens, billing approval, anything you genuinely cannot obtain or invent (field report #344). Do NOT seek interim confirmations on constants the agent itself invented and already disclosed (port numbers, table names, file paths, default copy). Surface those in the running log, not as a blocking question.

## Coding Standards

- **TypeScript strict mode.** No `any` unless unavoidable and commented.
- **Small, focused files.** One component per file. Max ~300 lines per source file.
- **No new dependencies** without explicit justification.
- **Accessibility is not optional.** Keyboard nav, focus management, contrast, ARIA.
- **Small batches.** One flow per batch, max ~200 lines changed. Verify after each.
- **Commits:** Small, explainable in one sentence.
- **No stubs.** Never ship a function that returns hardcoded success without side effects, throws `'Implement...'`, or logs without acting. If a feature isn't ready, don't create the file — document it as planned in ROADMAP.md.
- **Screenshot every page during review.** When reviewing the site, start the server, take screenshots of every page via Playwright, and READ them via the Read tool. The agent must visually inspect each screenshot. Without screenshots, the review is code-reading — not visual verification. Screenshots are saved to a temp directory, not committed.
