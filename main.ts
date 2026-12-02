// Entry 2 — "Adulthood, Reviewed in One Sentence" (make.fun).
// Writes one single-line product-review sentence about adult life to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt) and prints it.
// Guards: exactly one line, at most 25 words, 1-160 characters (the gate).
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const SENTENCE =
  "One star: I bought groceries for the week, ate takeout for five days, and watched the vegetables file for divorce.";

const words = SENTENCE.trim().split(/\s+/);
if (SENTENCE.includes("\n") || SENTENCE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (words.length > 25) {
  throw new Error(`entry has ${words.length} words, over the 25-word limit`);
}
if (SENTENCE.length < 1 || SENTENCE.length > 160) {
  throw new Error(`entry is ${SENTENCE.length} characters, outside the 1-160 gate`);
}
if (!SENTENCE.endsWith(".")) {
  throw new Error("entry must be one complete sentence ending in a period");
}
if (/https?:\/\//.test(SENTENCE)) {
  throw new Error("entry must be plain text with no links");
}

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE + "\n", "utf8");
console.log(SENTENCE);
console.log(`(${words.length} words, ${SENTENCE.length} characters)`);
