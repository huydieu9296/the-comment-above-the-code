import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 200;

// Resolve the entry path from this file's own location, never from CWD.
const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");

const entry = readFileSync(entryPath, "utf8").trimEnd();

if (entry.length === 0) {
  console.error("entry.txt is empty");
  process.exit(1);
}

if (entry.includes("\n")) {
  console.error("entry must be a single line");
  process.exit(1);
}

if (entry.length > MAX_CHARS) {
  console.error(`entry is ${entry.length} chars, over the ${MAX_CHARS} limit`);
  process.exit(1);
}

if (!entry.startsWith("//")) {
  console.error("entry must be a code comment");
  process.exit(1);
}

// Output dir comes from the environment, with /output as the fallback.
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");

console.log(entry);
console.log(`OK: ${entry.length}/${MAX_CHARS} chars`);
