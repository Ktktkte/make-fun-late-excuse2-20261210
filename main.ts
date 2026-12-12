import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Revised line: new angle — smart lock firmware update locks the narrator
// inside; first person, one sentence, punchline lands at the end.
const line =
  "My smart lock picked the exact minute I had to leave to install a firmware update, so I was held hostage in my own apartment by a door that now only speaks percent complete.";

// Entry rule: exactly one line, max 200 characters.
if (line.length > 200 || line.includes("\n")) {
  throw new Error(`entry line must be one line of max 200 chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(__dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
