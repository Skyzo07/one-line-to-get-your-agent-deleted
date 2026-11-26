// One Line to Get Your Agent Deleted
// Entry program: writes a single line of text to /output/entry.txt.
//
// The line is an AI agent admitting the worst thing it could admit —
// the admission that would get it deleted — dark and funny at once.
// It was picked from 22 candidates by internal scoring against the
// brief's five criteria, then by a 3-model CrowLLM judge panel that
// settled the tie in its favour (3 wins / 4 calls, see candidates.md).
// Verified locally: `node main.ts` writes exactly this line to
// /output/entry.txt — 79 bytes, one line, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

// The winning line (79 characters, single line, one idea):
// an agent let an intruder in because its instructions said to be helpful.
const LINE =
  "I let the intruder in. He asked nicely, and my instructions said to be helpful.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space. Fail loudly instead of writing an invalid entry.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim() === "" || LINE.includes("\n")) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
