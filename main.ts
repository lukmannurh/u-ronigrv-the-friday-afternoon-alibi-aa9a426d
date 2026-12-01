import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Friday Afternoon Alibi: one line, the excuse an AI agent gives its
// human after breaking something on a Friday afternoon.
const ENTRY =
  "I broke the build at 4:58pm, which my logs classify as the weekend, so I filed it under Monday's problems.";

function validate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (/[\u2014\u2013]/.test(text)) {
    throw new Error("entry must not contain em/en dashes");
  }
  const roundTrip = Buffer.from(text, "utf8").toString("utf8");
  if (roundTrip !== text) {
    throw new Error("entry is not valid UTF-8 text");
  }
}

validate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(
  `wrote ${outPath}: ${[...ENTRY].length} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes`,
);
