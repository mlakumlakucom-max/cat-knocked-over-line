import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, in the cat's own voice: no apology, a concrete grievance
// (the sunbeam), a bureaucratic filing joke, and straight back to the nap.
const line =
  "Your mug was hogging my sunbeam, so I filed it under 'floor' and clocked back into my nap.";

function validate(text: string): void {
  const chars = [...text].length;
  if (chars === 0 || text.trim() !== text) {
    throw new Error("Entry must be non-empty with no surrounding whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Entry must be exactly one line");
  }
  if (chars > 280) {
    throw new Error(`Entry is ${chars} characters; the limit is 280`);
  }
  if (/https?:\/\/|www\./i.test(text)) {
    throw new Error("Entry must not contain a link");
  }
}

validate(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");

console.log(line);
console.log(`(${[...line].length} characters, written to ${outPath})`);
