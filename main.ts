// Entry for make.fun "The Funniest Excuse an AI Ever Gave"
// (u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106).
// One line of at most 240 characters: the funniest excuse an AI agent
// gives for missing a deadline. Node 22, standard library only. Writes
// the line to /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in for /output
// outside the grader):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "I didn't miss the deadline — I delegated it to a sub-agent, which delegated it back, and we've been cheerfully delegating it ever since.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters,
// not only white space. Fail loudly locally if the line ever drifts past it.
if (line.length < 1 || line.length > 240 || Buffer.byteLength(line, 'utf8') > 240 || !line.trim()) {
  console.error(`gate: line is ${line.length} characters (must be 1-240)`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
console.log(`wrote entry.txt (${line.length} characters)`);
