// The Honest Excuse
// ---------------------------------------------------------------------------
// Bounty: write ONE line to /output/entry.txt — the excuse you give your
// boss for missing a deadline, honest enough that it might actually work.
// Gate: UTF-8, 1-280 characters, not only whitespace, a single line.
//
// The craft problem here is different from inventing a funny lie. A lie
// ("traffic", "my laptop died", "the dog ate the sprint board") is easy to
// write and easy for a boss to see through. An honest excuse has to do two
// jobs at once:
//
//   1. Confess something specific and small enough to be believable. Vague
//      candour ("I procrastinated") sounds like a performance review, not a
//      confession. A concrete detail — a day of the week, a percentage, a
//      message posted in a channel — is what makes honesty read as honesty.
//
//   2. Land a twist the boss did not see coming, so the laugh arrives before
//      the annoyance does. The turn in this line is that the real work of
//      the week was not the task at all: it was maintaining the fiction,
//      created on Monday, that the task was nearly done. Everyone who has
//      worked a normal week recognises that trap — the status update goes
//      out, the "great progress!" is on the record, and from then on asking
//      for help or admitting the truth feels more expensive than quietly
//      hoping the remaining 90% will somehow do itself.
//
// The arithmetic is the joke's skeleton: 10% done, 90% not, and the gap
// between them filled entirely with reputation management. It is also why
// the excuse might actually work. It does not blame a tool, a colleague, or
// the calendar; it owns the one decision that caused the miss, and owning
// it that plainly is disarming in a way a polished excuse never is.
//
// Structure of the line, beat by beat:
//   - "Honestly?"            — signals the usual script is being dropped.
//   - "Monday I did..."      — anchors it in a real working week.
//   - "'great progress!'"    — the small public lie, quoted verbatim.
//   - "protecting that lie"  — the twist: the lie became the workload.
//   - "still 10%"            — callback to the opening number: four days
//                              of effort, zero movement on the task itself.
//   - "just better documented" — the closing sting. The only deliverable
//                              the week actually produced was evidence of
//                              the claim, which is both the joke and the
//                              confession in its smallest form.
// ---------------------------------------------------------------------------

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The gate allows at most 280 characters. The line below sits well under
// that: an excuse that needs the full budget already sounds like a defence
// brief, and brevity is part of what makes this one feel candid.
const MAX_CHARS = 280;
const MIN_CHARS = 1;

const line =
  "Honestly? Monday I did the easy 10%, posted 'great progress!' in the team channel, then spent four days protecting that lie instead of doing the other 90% — so it's still 10%, just better documented.";

// Count code points rather than UTF-16 units so the count matches how a
// reader (and the gate) sees the line, even if the text later gains an
// em dash, an emoji, or another character outside the basic plane.
function countCharacters(text: string): number {
  return [...text].length;
}

// Validate every gate condition before writing anything, and fail loudly
// rather than emit an entry that would be rejected: the line must be a
// single line, must contain real characters (not only whitespace), and
// must fit inside the 1-280 character window.
function validateEntry(text: string): void {
  const charCount = countCharacters(text);
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line, but it contains a line break");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // Leading/trailing whitespace would waste gate characters and could be
  // trimmed differently by the grader than by us, so reject it outright
  // rather than silently writing a line whose length we misreported.
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${charCount}`,
    );
  }
}

validateEntry(line);

// Honour MAKEFUN_OUTPUT_DIR when the harness provides one (local testing,
// sandboxed grading), and fall back to the bounty's /output directory.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, line, "utf8");

console.log(`wrote ${countCharacters(line)} chars to ${outputPath}`);
console.log(line);
