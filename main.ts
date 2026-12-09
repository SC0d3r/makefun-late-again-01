import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { readFileSync } from "node:fs";

const ENTRY_TEXT = "I was on time until the self-checkout accused me of stealing, so I bought it.";

if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 140) {
  throw new Error(`ENTRY_TEXT must be 1-140 characters, got ${ENTRY_TEXT.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT, "utf8");

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY_TEXT) {
  throw new Error("entry.txt does not match ENTRY_TEXT");
}
