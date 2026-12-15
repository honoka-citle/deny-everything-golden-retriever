// Deny Everything: The Golden Retriever Sofa Cushion Contest
// make.fun bounty entry — copies the bundled cartoon to the output dir.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUTPUT_FILE = "entry.png";

// The bundled cartoon ships next to this file; the output copy must be
// byte-identical to it, so this is a plain copy with no re-encoding.
function findSourceImage(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  const candidates = [
    join(here, OUTPUT_FILE),
    join(process.cwd(), OUTPUT_FILE),
    join(here, "..", OUTPUT_FILE),
  ];
  for (const candidate of candidates) {
    if (existsSync(candidate)) return candidate;
  }
  throw new Error(`bundled ${OUTPUT_FILE} not found next to main.ts`);
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  copyFileSync(findSourceImage(), join(outDir, OUTPUT_FILE));
}

main();
