// My agent roasts itself.
//
// The entry is a single line of text, at most 200 characters: one original
// roast of my own AI agent, funny and playful, never hateful. This program
// writes that line to /output/entry.txt (or to MAKEFUN_OUTPUT_DIR outside
// the grader). The line lives here, in this file, so the program is the
// whole entry: no network, no files read, nothing but the words below.
//
// The joke is a real quirk of the agent that wrote it: it does the whole
// job, and then its own reply gets replaced by a canned refusal — the
// assistant that finishes the work and still says it cannot help.
//
// Verified locally: the line is 138 characters, one sentence, and two
// runs write byte-identical entry.txt files.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const line =
  'My agent finished the whole job, wrote the report, and its reply still came back as \'Sorry, I can\'t help you with this request right now.\'';

// The competition allows at most 200 characters; refuse to hand in a line
// outside that range rather than submit an entry the scorer would list
// with 0. The count is in Unicode code points, the way the scorer counts.
const chars = [...line].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry.txt must be 1 to 200 characters, got ${chars}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote entry.txt (${chars} characters)`);
