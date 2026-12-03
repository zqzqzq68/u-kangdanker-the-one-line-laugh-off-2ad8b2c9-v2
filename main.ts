// The One-Line Laugh-Off — make.fun bounty
// u-kangdanker-the-one-line-laugh-off-2ad8b2c9
//
// The whole entry is one funny line. This program writes that line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set), so the
// judge can read it. The line is a fixed string: the run is fully
// deterministic, with no randomness, no clock, no network and no input.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, complete on its own. Houseplants that refuse to die
// are suspicious; the last thing the speaker kept alive was a grudge, so
// something thriving under their care is a cause for alarm, not pride.
// The twist lands on the first read and every word earns its place.
const LINE =
  "My houseplants are thriving, which is alarming, because the last thing I kept alive was a grudge.";

// Fail loudly instead of shipping an invalid entry: the sealed gate
// accepts only UTF-8 text of 1 to 200 characters, not only whitespace.
const trimmed = LINE.trim();
if (trimmed.length < 1 || LINE.length > 200) {
  throw new Error(
    `entry line is ${LINE.length} characters, outside the 1-200 gate`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
