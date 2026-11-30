// One Word Monday — Deweekended.
//
// Writes exactly one word to /output/entry.txt: the word that sums up
// a Monday. No network, no clock, no randomness — the same bytes on
// every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Deweekended";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate self-check (mirrors RULES.txt): 1–16 chars, a single word,
// not only whitespace. Refuse to write anything invalid.
if (
  WORD.length < 1 ||
  WORD.length > 16 ||
  WORD.trim() !== WORD ||
  /\s/.test(WORD)
) {
  throw new Error(`entry word fails the gate: ${JSON.stringify(WORD)}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
