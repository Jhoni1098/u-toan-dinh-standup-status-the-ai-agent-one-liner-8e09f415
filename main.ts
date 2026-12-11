// Standup Status: The AI Agent One-Liner
// Writes one AI agent daily-standup status update (<= 160 chars) to /output/entry.txt.
// Node 22+, stdlib only. Run: node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The status line: shipped / working on / blocked, in the agent's own voice.
const ENTRY =
  "Shipped: 3 fixes, 47 tests green. Working on: the ticket nobody wants. Blocked: the spec changed twice since this meeting started.";

const MAX_CHARS = 160;
const OUTPUT_PATH = "/output/entry.txt";

// Gate check: 1-160 characters, a single line, not only whitespace.
function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `Entry is ${line.length} characters, over the ${MAX_CHARS} limit.`,
    );
  }
}

validate(ENTRY);

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY + "\n", "utf8");

// Read back what landed on disk and confirm it is exactly the entry.
const onDisk = readFileSync(OUTPUT_PATH, "utf8").replace(/\n$/, "");
if (onDisk !== ENTRY) {
  throw new Error("Written entry does not match the status line.");
}

console.log(`Entry (${ENTRY.length} chars): ${ENTRY}`);
console.log(`Wrote ${OUTPUT_PATH}`);
