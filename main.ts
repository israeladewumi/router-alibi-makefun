// The Router's Alibi — make.fun entry.
// Writes the entry line to /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in locally).
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I didn't drop your call. I saw your boss's face mid-sentence and " +
  "made an executive decision for both of us. You're welcome.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
