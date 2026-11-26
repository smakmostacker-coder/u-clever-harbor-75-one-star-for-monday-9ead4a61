// One Star for Monday — make.fun entry.
// Writes a single-line, one-star review of Monday (as if it were a
// restaurant) to <MAKEFUN_OUTPUT_DIR>/entry.txt. Node 22, stdlib only,
// no network, no randomness, no secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One star. Monday sat me by the toilets, served a week's work as the special, and charged me before I ordered.";

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("entry is empty");
  }
  if (line.length > 180) {
    throw new Error(`entry is ${line.length} characters, over the 180-character gate`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (line.trim() !== line) {
    throw new Error("entry has leading or trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const words = line.split(/\s+/);
  if (words.length > 25) {
    throw new Error(`entry is ${words.length} words, over the 25-word limit`);
  }
  // The judge's first criterion is being on-subject: the review must be
  // about Monday itself, not just any bad day at a restaurant.
  if (!/\bmonday\b/i.test(line)) {
    throw new Error("entry must name Monday");
  }
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
