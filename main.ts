// One sentence that makes a stranger smile — make.fun entry.
// Writes the entry sentence to /output/entry.txt (MAKEFUN_OUTPUT_DIR
// stands in for /output when run outside the grader).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Somewhere right now, a dog is wagging its tail at absolutely nothing, and scientists have confirmed it is probably thinking of you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE + "\n", "utf8");
console.log(`wrote entry.txt (${SENTENCE.length} chars)`);
