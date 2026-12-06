// One-Sentence Moon Restaurant Review — make.fun program/v1 entry.
// Writes a single-sentence restaurant review of the Moon to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback ./output/entry.txt).
// Gate: UTF-8 text of 1 to 240 characters, not only whitespace,
// and exactly one sentence.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Superb crater-cauliflower soup and an Earthrise view worth the rocket fare, but I dock a star because in low gravity every course floated off my plate and the waiter had to net my dessert mid-orbit.";

function main(): void {
  if (entry.length < 1 || entry.length > 240) {
    throw new Error(`entry must be 1-240 characters, got ${entry.length}`);
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
  // Create the output directory if needed, but never remove it:
  // removing the directory itself can fail with EBUSY in the grader.
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
  console.log(`entry.txt written: ${entry.length} characters`);
}

main();
