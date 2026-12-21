import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One mutterable excuse: a named mechanism, a concrete count, and a
// physical image to land on. Kept well under the 140-character gate.
const line =
  "I set my alarm to Mum calling my full name; at 7, dream-me answered 'coming!' 3 times and woke holding a shoe to my ear.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
