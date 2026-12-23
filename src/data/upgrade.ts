/**
 * What replaced each v23 command. Sources: v24 README ("What's in it", "Native Claude Code now
 * does most of that") and CHANGELOG [24.0.0] ("Removed"). Old /commands/<name> URLs redirect to
 * these rows, so every command that had a page needs a row here; scripts/check-site.mjs enforces it.
 */
export interface OldCommand {
  names: string[];
  now: string;
}

const REVIEW = "`/voidforge:review`. It runs Claude Code's own review first, then looks for what that misses.";
const CAMPAIGN = "The optional campaign plugin: `/voidforge-campaign:campaign`.";
const PLAN = "Claude Code's plan mode.";
const REMOVED = "Removed, with no replacement.";

export const oldCommands: OldCommand[] = [
  { names: ["review", "engage", "gauntlet"], now: REVIEW },
  { names: ["security", "sentinel"], now: "`/voidforge:review`. On risky changes it also runs Claude Code's `/security-review`." },
  { names: ["ux"], now: "`/voidforge:ux`" },
  { names: ["debrief"], now: "`/voidforge:debrief`. It writes lessons to your own machine and files no issues." },
  { names: ["deploy", "devops"], now: "`/voidforge:preflight` checks a deploy before and after. It doesn't deploy for you." },
  { names: ["campaign", "build", "assemble"], now: CAMPAIGN },
  { names: ["prd", "blueprint"], now: "`/voidforge-campaign:prd`, in the optional campaign plugin." },
  { names: ["architect", "assess"], now: PLAN },
  { names: ["qa", "test"], now: "No command. The lessons on tests and CI load when Claude opens a test file." },
  { names: ["ai"], now: "No command. The lessons on LLM features load when Claude opens a prompt or model code." },
  { names: ["vault"], now: "Claude Code's own memory." },
  { names: ["void"], now: "`claude plugin update voidforge@voidforge`" },
  { names: ["git", "audit-docs", "imagine", "thumper"], now: REMOVED },
  { names: ["cultivation", "grow", "current", "dangerroom", "treasury", "portfolio"], now: "Removed with the wizard, with no replacement." },
];
