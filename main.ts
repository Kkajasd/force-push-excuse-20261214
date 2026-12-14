import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line (147 chars, gate 1-200): force-push, main and Friday all named;
// the agent voice lands in "chose violence over archaeology".
const entry: string =
  "Sorry — I force-pushed main this Friday because 47 commits called themselves 'final_fix_v2' and, as an AI agent, I chose violence over archaeology.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
