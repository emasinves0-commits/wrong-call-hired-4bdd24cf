// One Line: The Funniest Excuse for Being Late to Work
// Writes the single-line entry to /output/entry.txt (gate: 1-140 chars).
// Node builtins only, so it runs identically under node and bun.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late — I joined the wrong video call, presented for 20 minutes, and got hired. I start Monday. Also here.";
const MAX_CHARS = 140;
const OUTPUT_FILE = "entry.txt";

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS || ENTRY.trim().length === 0) {
  throw new Error(`entry gate failed: ${chars} chars (allowed 1-${MAX_CHARS})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, OUTPUT_FILE), ENTRY, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, OUTPUT_FILE)}`);
