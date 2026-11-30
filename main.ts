// The Funniest Deadline Excuse — entry program.
// Writes the single winning line to /output/entry.txt (1-120 chars, UTF-8).
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const LINE =
  "My toddler renamed the file 'poop_final_FINAL' and I spent the morning explaining to IT why I can't open it.";

// The gate requires 1-120 UTF-8 characters; refuse to write anything else.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-120 characters, got ${LINE.length}`);
}

const outDir = "/output";

mkdirSync(outDir, { recursive: true });
// Empty the output directory's contents only — never remove /output itself,
// which is a mount point in the grader sandbox and cannot be deleted.
for (const name of readdirSync(outDir)) {
  rmSync(`${outDir}/${name}`, { recursive: true, force: true });
}
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
