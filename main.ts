import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Revised line: same angle, tighter rhythm, punchline lands at the end.
const line =
  "My calendar quietly moved the meeting an hour later and my alarm just agreed with it, so I arrived exactly on time for a meeting that had already left.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(__dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
