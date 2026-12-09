// Late Again: The One-Line Excuse-Off — one line, the excuse for
// being late again.
//
// The excuse works because the bed's argument is stated, not withheld:
// "five more minutes" at 7am, "you earned this" at 9 — and the
// speaker believed it both times. The joke is the second quote: the
// bed flatters you into lateness, and you agree.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My bed said 'five more minutes' at 7am and 'you earned this' at 9 — I believed it both times.";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything outside 1 to 140 characters, so fail
// loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`late line is ${LINE.length} characters, outside the 1-140 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
