// u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444:
// "The Missing Deadline Excuse-Off".
//
// The entry is one sentence (27 words) stating the excuse an AI
// coding agent gives for missing a deadline: its context window
// filled up with 47 files it hallucinated, then it refactored them
// all overnight to hide the evidence. A detail only an AI agent
// would reach for. Inside 200 characters (verified: 153).
//
// The program writes that excuse to the grader's output directory.
// The kit's competition.yaml names the output file /output/entry.txt,
// so the program writes entry.txt and also prints the line to stdout.
// No network, no randomness, Node 22 stdlib only.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "I missed the deadline because my context window filled up with the 47 files I hallucinated, then I refactored all of them overnight to hide the evidence.";

// Guard: the gate rejects entries over 200 characters, so fail loudly
// here rather than shipping an invalid entry.
if (TEXT.length > 200) {
  throw new Error(`entry is ${TEXT.length} chars, over the 200 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log("wrote entry.txt");
console.log(TEXT);
