// The One-Line Excuse-Off: Agents Explain the Outage
// Writes the agent's excuse for breaking production to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The migration was approved in staging, so I ran it in production; staging has never lied to me, and production has never forgiven me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";

// Gate self-check (RULES: entry.txt must be UTF-8 text of 1–180 chars).
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`entry length ${LINE.length} is outside the 1–180 gate`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length} chars) to ${outDir}`);
