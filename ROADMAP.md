# ROADMAP — VoidForge Marketing Site

> This is the history of the version 23 site. The current plan is in `docs/PRD.md`.

## v18 — The Data Integrity Gate (COMPLETE — 2026-05-10)

ADR-022 v1.1 + Phase 2 tests. Bundled with Site v2.14.0 release. /architect --plan and /campaign --plan synthesis (23 total agent passes across two plan-mode commands) surfaced one architectural critique (Phase reshuffle), two latent bugs (sentinel/engage invisibility, dead exports), and three doc bugs in ADR-022 v1.0. All addressed.

| Mission | Name | Status | Scope |
|---------|------|--------|-------|
| 1 | The Amendment | COMPLETE | ADR-022 v1.0 → v1.1: fix grep case sensitivity, fix line citations (14 → 15+42), add ADR-020 supersedes-in-part link, move stats parity from Phase 2 → Phase 1, promote local-source codegen Phase 3 → Phase 2, drop Phase 2 #6 version-string scan and Phase 3 #8 cross-repo artifact per Faramir |
| 2 | The Stats Parity Test | COMPLETE | `consistency.test.ts` — `totalMethodDocs === fs.readdirSync('docs/methods').length`, `totalADRs >= 60` and `totalScaffoldTests >= 1000` plausibility lower bounds per Spock |
| 3 | The Group Extraction | COMPLETE | Extract `groups[]` from `src/app/commands/page.tsx` → `src/data/command-groups.ts` (Feyd-Rautha's "read actual groups, not a mirror" critique), then bidirectional rendering completeness test |
| 4 | The Universe Coherence | COMPLETE | Bidirectional universe-label test: every Universe key has matching search-index entry AND every "<X> Universe" entry references known label |
| 5 | The ts-prune Backstop | COMPLETE | Filtered `dead-exports` npm script + CI gate (Feyd-Rautha's "close the class, not the instance"). Removed `BreadcrumbJsonLd` (the one real dead export it surfaced) |
| 6 | The Chronicle | COMPLETE | ROADMAP catch-up v15-v18, CHANGELOG, version bump 2.13.1 → 2.14.0, tag site-v2.14.0, push, deploy, smoke, debrief |

### Source
/architect --plan 9-agent pass on ADR-022 + /campaign --plan 14-agent pass on next-campaign scope.

### Key Decisions
- **ADR-022 amended in place (v1.1)** rather than superseded by ADR-023 — unshipped scope, no downstream cites, errata-grade fix doesn't warrant a new ADR record (Picard).
- **Local-source codegen for commands deferred** — no frontmatter exists in `.claude/commands/*.md`; upstream RFC required (Stark).
- **Cross-repo JSON artifact (Phase 3 #8) reclassified as gold-plating** — site's monthly update cadence doesn't justify cross-repo coordination cost (Faramir).
- **`.voidforge` marker file shipped in v2.13.1** to prevent `findProjectRoot()` bug recurrence (Feyd-Rautha's hidden blade; upstream issue #331).

---

## v17 — Field Report Reckoning (COMPLETE — 2026-05-10)

Methodology resync v23.9.2 → v23.11.1 absorbing three upstream releases: v23.10.0 (6 field reports, deploy preflight + cross-repo scalar sync), v23.11.0 (18 field reports closed across two waves, 9 new patterns), v23.11.1 (/git tag-by-default + --npm opt-in publish, closed the silent-release gap). Site v2.13.0.

### Headline shipped
- 8 new pattern entries added to `src/data/patterns.ts` (audit-log, ai-prompt-safety, llm-state-dedup, deploy-preflight, multi-tenant-pool-bypass, multi-tenant-property-test, adr-verification-gate, refactor-extraction). Patterns count 37 → 45.
- Combined v23.10.0–v23.11.1 release entry titled "Field Report Reckoning" in `releases.ts`.
- "THE GATE" callout on `/protocol` page covering ADR-048/050/051/060/061 with SEC-003 fail-closed bypass discipline.
- `/blueprint` slug wired into STRIKE OPS group on `/commands` page (entry existed in commands.ts:969 but never rendered).
- ADR-022 (v1.0): Data Integrity Gate Against Methodology Drift. Phase 1 landed (.md filter + dated comments); Phase 2/3 documented as deferred follow-ups.

### Latent-bug patch (Site v2.13.1)
Same day. Campaign A of post-v2.13 cleanup. Surfaced by the /architect agent sweep that reviewed ADR-022:
- `/sentinel` and `/engage` slugs wired into RECON OPS group (same invisibility class as /blueprint).
- Dead exports `display.methodDocs` + `display.adrs` removed from stats.ts.
- `.vercelignore` added — keep methodology files out of Vercel source upload.
- `.voidforge` marker file added — prevents findProjectRoot bug (upstream issue tmcleod3/voidforge#331).
- Vercel redirects 307 → 308 (permanent) for `/github` + both labs.voidforge.build rewrites.

### Source
Picard + 9 parallel agents on /architect during /void. Operational incident: `npx voidforge-build update` wrote 45 methodology files into `$HOME` because `findProjectRoot()` matched `~/.voidforge/` (the global-state directory). Recovered by copying from npm cache. Upstream issue filed.

---

## v16 — The Gate (COMPLETE — 2026-04-20)

Methodology resync v23.8.3 → v23.9.2 + /engage-review a11y pass. Site v2.12.0. Materialized `/engage` (canonical for `/review`) and `/sentinel` (canonical for `/security`) per upstream ADR-050; both aliases remain permanent. 8-finding /assemble fix batch addressed cross-cutting issues from the resync + 3 Must-Fix items from Phase 1-5 /engage code review. Two project-scoped learnings filed: (1) Vercel auto-deploy is broken; manual `vercel --prod` required after every push, (2) this repo's `CHANGELOG.md` tracks site versions, not methodology — future `/void` syncs must exclude it.

---

## v15 — The Covenant (COMPLETE — 2026-04 to 2026-04-20)

Site v2.11.0. Absorbed v23.8.13 "The Gate" (ADR-051 hook enforcement + ADR-060 gate state path) + v23.9 "The Covenant" (ADR-061 npm rename to voidforge-build, SLSA provenance). Site content sync only; the substantive methodology work was upstream. Established the `site-v2.x.x` git tag convention and the manual-`vercel --prod` workaround (auto-deploy Git Integration disconnected at this point).

---

## v14 — The Personality Sync (COMPLETE — 2026-04-12)

v23.8.0 methodology sync content pass. 5 missing release entries + hero spotlight + ADR count + version reference fix.

| Mission | Name | Status | Scope | Findings |
|---------|------|--------|-------|----------|
| 1 | The Release Entries | COMPLETE | Add v23.7.0 "The Decount", v23.7.1-v23.7.3 Silver Surfer patches, v23.8.0 "The Personality" to releases.ts shipped array | F-01 |
| 2 | The Spotlight | COMPLETE | Update hero spotlight from v23.5 "The Herald" to v23.8 "The Personality" — heralding one-liners for all 264 agents | F-02 |
| 3 | The Details | COMPLETE | Fix commands page version ref (v23.5 → v23.6 for Silver Surfer), update ADR count 48 → 49 in stats.ts | F-03, F-04 |
| 4 | The Chronicle | COMPLETE | ROADMAP, CHANGELOG, version bump (2.10.0), verify, deploy | — |

### Detail

**F-01** `src/data/releases.ts` — Missing 5 releases: v23.7.0 "The Decount" (eliminate hardcoded counts), v23.7.1 (Silver Surfer as Agent sub-process), v23.7.2 (explicit Agent invocation), v23.7.3 "Cosmic Heraldings" (Silver Surfer one-liners), v23.8.0 "The Personality" (heralding one-liners for all 264 agents, ADR-049)
**F-02** `src/components/landing/hero.tsx:59` — Spotlight says "v23.5 — THE HERALD" → update to "v23.8 — THE PERSONALITY" with description of agent heraldings
**F-03** `src/app/commands/page.tsx:66` — "Since v23.5, the Silver Surfer" → "Since v23.6" (Silver Surfer introduced in v23.6.0, not v23.5)
**F-04** `src/data/stats.ts:26` — totalADRs: 48 → 49 (ADR-049 added in v23.8.0)

### Dependencies

```
Mission 1 ─────────────────────────────── (independent — release data)
Mission 2 ─────────────────────────────── (independent — hero component)
Mission 3 ─────────────────────────────── (independent — minor fixes)
Mission 4 ──── depends on ──── Missions 1-3 (chronicles completed work)
```

### Source

Picard's architecture review with Uhura (content accuracy) and Spock (data integrity) after v23.6.1 → v23.8.0 methodology sync. 5 findings: 1 Critical (missing releases), 3 Medium (hero, version ref, ADR count), 1 Low (first-build tutorial /build context — no fix needed).

### Key Decisions

- **ADR count in stats.ts** refers to upstream VoidForge ADRs (49), not site-local ADRs (21). This is correct — it's a marketing metric about the methodology's maturity.
- **/build on first-build tutorial** is contextually appropriate (the tutorial teaches single-pass builds). No change needed.
- **Spock's 38 patterns / 30 commands count** was a counting error — build verification confirms 37 patterns and 28 commands.

---

## v13 — The Silver Surfer Sync (COMPLETE — 2026-04-12)

v23.6.0 methodology sync + 34-finding site accuracy audit + speech bubble animations. ADR-021.

| Mission | Name | Status | Scope | Findings |
|---------|------|--------|-------|----------|
| 1 | The Upstream Sync | COMPLETE | /void sync v23.5.4 + v23.6.0 + v23.6.1, add Silver Surfer agent definition (#264), update VERSION.md. v23.6.1 propagates 264-agent count across command/method files. | — |
| 2 | The Silver Surfer | COMPLETE | Add Silver Surfer to agents.ts (Marvel, scout/Haiku), update tier breakdown (38→39 scouts), add to releases.ts (v23.5.4 + v23.6.0 entries) | F-11 |
| 3 | The Herald Feature | COMPLETE | Add Herald intelligent dispatch to homepage (feature card or hero callout), feature --focus flag on commands overview + tutorial pages, add Silver Surfer CLI bridge mention | F-15, F-16 |
| 4 | The Numbers Pass | COMPLETE | Fix about page "1,340+" → "1,384" tests, fix releases.ts "40 total" → "37" patterns, add ADR count (48) to about/prophecy, add method docs count (29) to stats.ts, agents page hero text: sub-agents → total agents | F-12, F-13, F-14, F-18 |
| 5 | The Prophecy Update | COMPLETE | Add v23.5.1-v23.6.0 release entries, verify per-universe agent counts (Cosmere/Foundation/Anime), update prophecy timeline with Herald era features | F-19–F-23, F-31 |
| 6 | The Animation Pass | COMPLETE | Wrap SpeechBubble instances in ScrollReveal across ~30 pages per ADR-021 §6 (first bubble: no animation per ADR-018, subsequent: staggered delays) | — |
| 7 | The Verification | COMPLETE | Pattern page URL audit (Finding 34), test all changes, typecheck, build verification, verify 141+ pages generate | F-34 |
| 8 | The Chronicle | COMPLETE | ROADMAP, CHANGELOG, CAMPAIGN-STATE archive, version bump (2.9.0), deploy | — |

### Detail

**F-11** `src/app/agents/page.tsx:49` — PageHeader subtitle shows `${subAgents.length}+ sub-agents` → change to `${stats.totalAgents}+ agents across ${display.universes} universes` for homepage consistency
**F-12** `src/app/about/page.tsx:74` — "1,340+ tests" → "1,384 tests" (VoidForge upstream v23.6.0 count)
**F-13** `src/data/releases.ts:1043` — "40 total" patterns → "37 total" (this was wrong at time of writing)
**F-14** Stats expansion: add `totalMethodDocs: 29` and `totalADRs: 48` to stats.ts; add `methodDocs` and `adrs` to display object
**F-15** Homepage feature: Herald intelligent dispatch — Haiku pre-scans code, selects optimal agent roster automatically
**F-16** Commands overview + tutorials: mention --focus "topic" flag (available on 14 commands)
**F-18** About/prophecy: "48 architecture decision records" as credibility metric
**F-19** Prophecy Cosmere count: verify data includes all 18 agents (Hoid + Marsh confirmed in agents.ts)
**F-20** Prophecy Foundation count: verify data includes all 13 agents (Wanda Seldon confirmed in agents.ts)
**F-21** Prophecy per-universe narrative counts: cross-check against agents.ts computed breakdown
**F-22** Prophecy Anime count: verify 66 or actual count against agents.ts
**F-23** Prophecy Foundation narrative: verify "11 agents" → "13 agents"
**F-31** Prophecy timeline: add v23.5.0 Herald, v23.5.1-v23.5.4 patches, v23.6.0 Silver Surfer
**F-34** Pattern pages: verify sitemap URLs match patterns.ts slugs (37 patterns = 37 + 1 index = 38 URLs expected)

### Dependencies

```
Mission 1 ─────────────────────────────── (must be first — methodology sync)
Mission 2 ──── depends on ──── Mission 1 (Silver Surfer agent def must exist)
Mission 3 ──── depends on ──── Mission 2 (Herald feature needs agent data current)
Mission 4 ─────────────────────────────── (independent — number fixes)
Mission 5 ──── depends on ──── Mission 2 (release entries need Silver Surfer)
Mission 6 ─────────────────────────────── (independent — animation work)
Mission 7 ──── depends on ──── Missions 1-6 (verify all changes)
Mission 8 ──── depends on ──── Mission 7 (chronicles completed work)
```

### Source

34-finding v23.6.0 accuracy audit. 18 findings already resolved in v2.8.0. 16 outstanding items + speech bubble animations + upstream sync. Architecture review by Picard (ADR-021) with Spock (data), Uhura (content accuracy), Torres (component architecture), La Forge (failure modes), Data (tech debt).

### Key Decisions (ADR-021)

- **Historical release narratives stay as-is** — except the v20.1.0 "40 total" which was wrong at write time
- **ScrollReveal wrapping** for speech bubbles (not new component, not client-ifying SpeechBubble)
- **Agents page hero text** changes from sub-agent count to total agent count
- **stats.ts expansion** — add methodDocs and ADRs as computed marketing metrics

---

## v12 — The Accuracy Pass (COMPLETE — 2026-04-12)

Full content accuracy audit after methodology sync to v23.5.0. 3-agent review (Troi, Batman, Data) found 15 items across 11 files.

| Mission | Name | Status | Scope | Items |
|---------|------|--------|-------|-------|
| 1 | Critical Fixes | COMPLETE | Fix 2 actively wrong facts: "Eight universes" → "Nine" in gauntlet tutorial, "741 tests" → "1,340+" in about page | R-01, R-02 |
| 2 | Release Data | COMPLETE | Add 4 missing release entries (v23.3.1, v23.4.0, v23.4.1, v23.5.0) + majorEras["23"] to releases.ts | R-03, R-04 |
| 3 | Hero Spotlight | COMPLETE | Update hero spotlight from v23.1 "The Injection" to v23.5 "The Herald" or another recent highlight | R-05 |
| 4 | Command Data | COMPLETE | Add --focus flag to 14 commands, remove/deprecate --blitz from /campaign | R-06, R-07 |
| 5 | Count Hardening | COMPLETE | Replace hardcoded counts in about page, agents page tier breakdown, search index, install tutorial | R-08–R-12 |
| 6 | Pattern Groups | COMPLETE | Add combobox + kongo-integration to pattern page groups (currently exist in data but never display on index) | R-13 |
| 7 | Chronicle | COMPLETE | ROADMAP, CHANGELOG, version bump, verify, deploy | — |

### Detail

**R-01** `src/app/tutorial/gauntlet/page.tsx:24` — "Eight universes" → "Nine universes" (Foundation added v16.0.0)
**R-02** `src/app/about/page.tsx:73` — "741 tests" → "1,340+ tests" (v23.3.0 delivered 599 new tests)
**R-03** `src/data/releases.ts` — Add v23.3.1, v23.4.0, v23.4.1, v23.5.0 to shipped array
**R-04** `src/data/releases.ts` — Add majorEras["23"] for the Herald era
**R-05** `src/components/landing/hero.tsx:51-69` — Update v23.1 spotlight to v23.5
**R-06** `src/data/commands.ts` — Add --focus flag to 14 Herald-enabled commands
**R-07** `src/data/commands.ts` — Remove/deprecate --blitz from /campaign
**R-08** `src/app/about/page.tsx:70,130` — Hardcoded "263 agents across 9 universes" (×2)
**R-09** `src/app/about/page.tsx:74` — "33+ campaigns" → "37+"
**R-10** `src/app/agents/page.tsx:82,90,98,106` — Hardcoded tier breakdown (20/190/38/15)
**R-11** `src/data/search-index.ts:34,97` — Hardcoded "20 lead agents" and "37 code patterns"
**R-12** `src/app/tutorial/install/page.tsx:143` — "260+ agent definitions"
**R-13** `src/app/patterns/page.tsx` — combobox + kongo-integration missing from display groups

### Dependencies

```
Mission 1 ─────────────────────────────── (independent — 2 factual fixes)
Mission 2 ─────────────────────────────── (independent — release data)
Mission 3 ─────────────────────────────── (independent — hero component)
Mission 4 ─────────────────────────────── (independent — command data)
Mission 5 ──── depends on ──── Mission 2 (campaign count needs release data)
Mission 6 ─────────────────────────────── (independent — pattern groups)
Mission 7 ──── depends on ──── Missions 1-6 (chronicles completed work)
```

### Source

3-agent content accuracy audit (Troi/PRD compliance, Batman/QA dynamic count check per FR #298, Data/tech debt catalog) after methodology sync v23.3.0 → v23.5.0. 15 findings: 2 Critical (actively wrong), 5 High (missing content), 5 Medium (hardcoded fragile), 1 Medium (pre-existing pattern gap), 2 Informational.

---

## v11 — The Kongo Lifecycle (COMPLETE — 2026-04-03)

Companion guide to v10: full lifecycle with Kongo integrated — 3-layer A/B testing, seed-to-conversion feedback loop, autonomous page generation.

| Mission | Name | Status | Scope |
|---------|------|--------|-------|
| 1 | The Kongo Tutorial | COMPLETE | /tutorial/google-ads-kongo page (seed extraction, page generation, variant generation, growth signal, 3-layer testing, weekly feedback loop, full data flow diagram, comparison table), hub + search + sitemap, cross-link from google-ads guide |
| 2 | The Chronicle | COMPLETE | ADR-016 committed, ROADMAP, CHANGELOG, version bump, verify, deploy |

### Dependencies

```
Mission 1 ─────────────────────────────── (independent — tutorial page + wiring)
Mission 2 ──── depends on ──── Mission 1 (chronicles completed work)
```

### Source

User-authored Kongo lifecycle guide. ADR-016 documents the decision to create a companion guide rather than expanding the base guide. Content covers the full Kongo data flow from PRD → seed → pages → ads → conversions → feedback → next cycle.

---

## v10 — The Growth Guide (COMPLETE — 2026-04-03)

Full lifecycle tutorial: /cultivation + SaaS + Google Ads. Shows the complete command sequence from deployed product to autonomous ad spend optimization.

| Mission | Name | Status | Scope |
|---------|------|--------|-------|
| 1 | The Growth Tutorial | COMPLETE | /tutorial/google-ads page (7 sections), tutorial hub entry, search index, sitemap, Forge Labs lifecycle link |
| 2 | The Chronicle | COMPLETE | ROADMAP, CHANGELOG, version bump, verify, deploy |

### Dependencies

```
Mission 1 ─────────────────────────────── (independent — tutorial page + wiring)
Mission 2 ──── depends on ──── Mission 1 (chronicles completed work)
```

### Source

User-authored lifecycle guide synthesized from 3 agent perspectives. ADR-015 documents the architectural decision. Content covers: /cultivation install → /grow --setup → /grow → daemon → /treasury --status → /grow --content.

---

## v9 — The Kongo Engine (COMPLETE — 2026-04-02)

Void sync v20.1.1 (Kongo Engine + Parallel Agent Standard). Wire all new capabilities. Structural + semantic audit applied per LEARNINGS.md.

| Mission | Name | Status | Scope |
|---------|------|--------|-------|
| 1 | The New Pattern + Releases | COMPLETE | Add kongo-integration (37th pattern), v20.1.0 + v20.1.1 release entries, search index, update v20.0 future |
| 2 | The Parallel Standard | COMPLETE | Update /build, /campaign, /assemble, /qa, /security, /gauntlet descriptions with Parallel Agent Standard + field report rules |
| 3 | The Kongo Wire | COMPLETE | Update /grow, /cultivation descriptions with Kongo features. Update Forge Labs page. |
| 4 | The Chronicle | COMPLETE | ROADMAP, CHANGELOG, version bump, verify, deploy |

### Dependencies

```
Mission 1 ─────────────────────────────── (independent — data entries)
Mission 2 ─────────────────────────────── (independent — command descriptions)
Mission 3 ─────────────────────────────── (independent — Kongo-specific)
Mission 4 ──── depends on ──── Missions 1-3 (chronicles completed work)
```

### Source

Content audit of void sync v19.5.0 → v20.1.1. 3 structural + 21 semantic gaps found. Semantic check applied per LEARNINGS.md lesson.

---

## v8 — The Living Docs (COMPLETE — 2026-04-01)

Wire all void sync content changes into the marketing site. Every new capability (ADR-035 Operational Learnings, field report rules, command enhancements) must be visible to site visitors.

| Mission | Name | Status | Scope |
|---------|------|--------|-------|
| 1 | The Learnings System | COMPLETE | Update /debrief, /vault, /build, /campaign, /architect, /assemble command descriptions to reflect LEARNINGS.md integration |
| 2 | The Field Reports | COMPLETE | Update /qa, /security, /gauntlet descriptions with new rules (CSP execution, read-operation guards, enum consistency, semantic verification) |
| 3 | The Release Entry | COMPLETE | Add void sync release to releases.ts for Prophecy page. Update protocol.ts Phase 0 to mention LEARNINGS.md |
| 4 | The Chronicle | COMPLETE | ROADMAP, CHANGELOG, version bump, verify, deploy |

### Dependencies

```
Mission 1 ─────────────────────────────── (independent — command descriptions)
Mission 2 ─────────────────────────────── (independent — command descriptions)
Mission 3 ──── depends on ──── Missions 1-2 (release entry summarizes all changes)
Mission 4 ──── depends on ──── Missions 1-3 (chronicles completed work)
```

### Source

Content audit of void sync changes vs. site data. 14 findings: 4 High, 6 Medium, 4 Low. Root cause: v7 audited data structure but not data content — command descriptions were stale.

---

## v7 — The Architect's Eye (COMPLETE — 2026-04-01)

Void sync (18 files, ADR-035 Operational Learnings), full 8-agent Muster architecture review, fix all Critical/High findings, SEO hardening, test expansion.

| Mission | Name | Status | Scope |
|---------|------|--------|-------|
| 1 | The New Pattern | COMPLETE | Add combobox.tsx (36th pattern) to patterns.ts, search-index.ts, sitemap. Wire void sync commit. |
| 2 | The Missing Seven | COMPLETE | Surface all 15 tutorials from hub. Add 8 missing tutorials to search index. Add Search to mobile nav. |
| 3 | The SEO Foundation | COMPLETE | Dynamic sitemap.ts, canonical URLs on all pages, BreadcrumbList JSON-LD, Forge Labs metadata fix, home page metadata. |
| 4 | The Consistency Tests | COMPLETE | Bidirectional pattern↔file and command↔file tests, search index completeness, generateStaticParams validation. |
| 5 | The Data Cleanup | COMPLETE | Consolidate 3 agent image maps, fix duplicate release titles, protocol accordion detail links, Bilbo image fix, misc Low fixes. |
| 6 | The PRD Reconciliation | COMPLETE | Sweep all stale numbers (commands: 28, patterns: 36, pages: 134+). Reconcile 5 feature descriptions with actual implementation. |
| 7 | The Chronicle | COMPLETE | ROADMAP, CHANGELOG, version bump, deploy, UX muster verification. |

### Dependencies

```
Mission 1 ─────────────────────────────── (independent — new pattern data)
Mission 2 ─────────────────────────────── (independent — tutorial hub + search)
Mission 3 ──── depends on ──── Mission 1 (sitemap needs pattern entry)
Mission 4 ──── depends on ──── Missions 1-2 (tests validate new data)
Mission 5 ─────────────────────────────── (independent — data cleanup)
Mission 6 ──── depends on ──── Missions 1-5 (PRD numbers need final counts)
Mission 7 ──── depends on ──── Missions 1-6 (chronicles completed work)
```

### Source

8-agent Muster architecture review (Picard, Galadriel, Batman, Kusanagi, Navani, Troi, Riker, Constantine). 21 findings: 3 Critical, 7 High, 6 Medium, 4 Low, 1 Enchantment. Void sync 18 files (ADR-035 wiring + field reports #258/#259/#263).

---

## v6 — The Blueprint (COMPLETE — 2026-03-31)

Sync with VoidForge v19.5.0, wire marketing copy for v19.4+v19.5, add /blueprint command, deep UX muster, deploy.

| Mission | Name | Status | Scope |
|---------|------|--------|-------|
| 1 | Void Sync v19.5.0 | COMPLETE | 12 shared files synced: /blueprint command, 3 pattern impls, Gauntlet fixes, HOLOCRON updates |
| 2 | New Data | COMPLETE | /blueprint as 28th command, v19.4+v19.5 releases, search index entry |
| 3 | Landing Refresh | COMPLETE | Hero v19.5 spotlight callout, 7th feature card "Blueprint Path" |
| 4 | Tutorial + Team | COMPLETE | 4-path tutorial hub (wizard/blueprint/scaffold/import), 9 universes section on about page |
| 5 | UX Muster Fixes | COMPLETE | 2 Critical + 2 High fixes: spotlight nav guard, tutorial progress, clipboard check, focus restoration |
| 6 | SEO Overhaul | COMPLETE | Dynamic OG/Twitter meta, JSON-LD, sitemap, stats cleanup |
| 7 | Chronicle | COMPLETE | ROADMAP, final verification, deploy |

### Source

VoidForge void sync v19.3.0 → v19.5.0 (12 files, 624 insertions). Marketing copy from upstream `docs/marketing/v19-release-copy.md`. Galadriel's UX Muster (30 findings: 2 Critical, 4 High, 10 Medium, 9 Low, 4 Enchantment).

---

## v5 — The Reality Check (COMPLETE — 2026-03-30)

Sync with VoidForge v19.3.0, apply assessment findings, fix data gaps, harden a11y, expand tests.

| Mission | Name | Status |
|---------|------|--------|
| 1-7 | Void Sync + Patterns + Data + Dead Code + A11y + Tests + Chronicle | ALL COMPLETE |

### Dependencies

```
Mission 1 ─────────────────────────────── (independent — void sync)
Mission 2 ──── depends on ──── Mission 1 (new patterns need synced methodology)
Mission 3 ─────────────────────────────── (independent — data fixes)
Mission 4 ─────────────────────────────── (independent — cleanup)
Mission 5 ─────────────────────────────── (independent — a11y)
Mission 6 ──── depends on ──── Missions 2-5 (tests validate all changes)
Mission 7 ──── depends on ──── Missions 1-6 (chronicles completed work)
```

### Source

Picard's Pre-Build Assessment (`/assess`) with 6 parallel agents: Spock (data), Uhura (integrations), Batman (QA), Galadriel (UX/a11y), Kenobi (security), Kusanagi (infra). Findings grouped into 9 root causes. VoidForge void sync from v19.2.0 to v19.3.0 (19 files, 78 insertions).

---

## v4 — The Alignment (COMPLETE — 2026-03-26)

Sync with VoidForge v19.0.0, fix content accuracy, eliminate stale-count bugs, mark growth tools as experimental.

| Mission | Name | Status | Scope |
|---------|------|--------|-------|
| 1 | The Foundations | COMPLETE | robots.txt domain fix, Claude Code install links, wizard NPX rewrite, prerequisite download links |
| 2 | The Data Sync | COMPLETE | 3 new patterns (stablecoin-adapter, ad-billing-adapter, funding-plan), v19.0.0 "The Funding Rail" shipped release, future releases refresh, 8→9 universes, 17→18 leads |
| 3 | The Living Counts | COMPLETE | Created stats.ts with computed counts. Replaced hardcoded counts in feature-cards, comic-strip, agents page, tests. Eliminated stale-count bug class. |
| 4 | The Welcome Mat | COMPLETE | Install page: "Verify Your Tools" section, "Windows Notes" section, Scaffold recommendation for Windows, SEO title |
| 5 | The Forge Labs | COMPLETE | ForgeLabsBanner component, banners on 4 growth tutorials, FORGE LABS badges on tutorial hub, Bilbo speech updated |
| 6 | The Chronicle | COMPLETE | SEO title optimization across 8 tutorial pages |

### Dependencies

```
Mission 1 ─────────────────────────────── (independent)
Mission 2 ─────────────────────────────── (independent)
Mission 3 ──── depends on ──── Mission 2 (data must be current first)
Mission 4 ──── depends on ──── Mission 1 (prerequisite links must exist)
Mission 5 ─────────────────────────────── (independent)
Mission 6 ──── depends on ──── Missions 1-5 (chronicles the completed work)
```

### Source

13-agent `/architect --muster` review across 6 universes (Star Trek, Marvel, DC, Tolkien, Cosmere, Anime). Findings synthesized in 3 waves: Vanguard (Picard, Galadriel, Batman, Stark, Kusanagi), Main Force (Troi, Navani, Vision, Samwise, Dalinar), Adversarial (Constantine, Riker, Deathstroke).

### BLOCKED Items (non-code)

| Item | Type | Who Unblocks |
|------|------|-------------|
| Claude Code canonical install URL | Reference | User — confirm the correct download/install URL |
| `QUICKSTART-WINDOWS.md` from upstream | Asset | Upstream VoidForge — file referenced in HOLOCRON but doesn't exist yet |
| Plausible analytics setup | Infrastructure | User — deploy action |

### Key Decisions

- **No separate platform pages.** Install page expansion only (Dalinar). The three-path model (wizard/scaffold/import) is organized by user intent, not operating system.
- **Computed counts, not hardcoded.** stats.ts derives counts from data arrays (Riker). Every forge sync that adds patterns/agents/commands auto-updates site-wide.
- **PRD as historical document.** Add a status header, update key counts, but don't maintain as living spec. Current stats live at /prophecy.
- **Forge Labs, not "beta".** Creative comic-book treatment for experimental growth tools — honest about requirements, fun about presentation.

## Future

- **Tutorial breadcrumbs** — Track context showing "You are on: Scaffold Path, Step 2 of 3"
- **Tutorial hub discoverability** — Surface all 15 tutorials from the hub, not just 7
- **Platform quickstart guides** — When upstream `QUICKSTART-WINDOWS.md` ships, create matching site content
- **Growth tools graduation** — Move Forge Labs → stable as Cultivation, Treasury, Danger Room features mature
- **Structured data expansion** — BreadcrumbList schema for tutorials, HowTo schema for step-by-step guides
