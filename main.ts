import { mkdirSync, writeFileSync } from "node:fs";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "Sorry I'm late. The self-checkout accused me of stealing, so I bought the thing I was stealing.";

if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 140) {
  throw new Error(`ENTRY_TEXT must be 1-140 characters, got ${ENTRY_TEXT.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_TEXT, "utf8");

const entryPath = join(outputDir, "entry.txt");
const writtenBack = readFileSync(entryPath, "utf8");
if (writtenBack !== ENTRY_TEXT) {
  throw new Error("Read-back check failed: entry.txt does not match ENTRY_TEXT");
}
