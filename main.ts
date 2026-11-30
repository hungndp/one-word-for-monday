// One Word for Monday — the entry word.
//
// The competition asks for exactly one word to stand in for Monday:
// no pitch, no explanation, just the word itself. This program writes
// that word to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Flint — the hard stone that strikes the spark. Monday is the strike
// that lights the week: short, brisk, a real name, and it drops into
// any sentence where "Monday" would go ("See you on Flint").
const WORD = "Flint";

// Gate (kit gate: /output/entry.txt must be UTF-8 text of 1-20
// characters, not only whitespace): a single word, no spaces, no
// newline, 1-20 characters. Refuse to write anything else.
if (!/^[^\s]{1,20}$/.test(WORD)) {
  throw new Error("entry word must be a single word of 1-20 characters");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  // uid-65534-safe: create the output dir, then clear only its CONTENTS
  // (never delete the dir itself — the grader runs on a read-only fs).
  mkdirSync(outDir, { recursive: true });
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }
  writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
}

main();
