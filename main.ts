// Explain Your Job to Grandma in One Line — make.fun bounty entry.
// One sentence, at most 25 words and 200 characters, that explains a
// modern job to Grandma through a kitchen she already understands:
// good design is just moving the chairs and labelling the jars so
// nobody makes a mistake, even half asleep with soup.
//
// Deterministic, no network, no randomness. Writes the line (no
// trailing newline) to $MAKEFUN_OUTPUT_DIR/entry.txt, falling back
// to /output/entry.txt, and prints it to stdout.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm a UX designer, Grandma: I move kitchen chairs and label jars so Grandpa, half asleep with soup, never sits wrong or salts his tea.";

// ---- Self-checks: the bounty rules, enforced before anything is written.
const words = LINE.trim().split(/\s+/).filter(Boolean);
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${LINE.length}`);
}
if (words.length > 25) {
  throw new Error(`line must be at most 25 words, got ${words.length}`);
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("line must be a single line");
}
if (!LINE.endsWith(".") || (LINE.match(/\./g) ?? []).length !== 1) {
  throw new Error("line must be one sentence ending in a single full stop");
}

// ---- Write the entry exactly as judged: no trailing newline.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");

console.log(LINE);
