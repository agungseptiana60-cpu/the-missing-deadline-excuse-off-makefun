// Entry program for "The Missing Deadline Excuse-Off"
// (u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444).
//
// The entry is one sentence, at most 30 words: the excuse an AI
// coding agent gives for missing its deadline. The grader runs
// this program and reads the text it writes to entry.txt in the
// output directory.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised excuse (edit 2): the context window itself forgets the
// deadline — a sharper, agent-only cause than a long refactor —
// then the agent confidently refactors code that never existed
// and apologises to the hallucinated file that approved it. The
// twist lands on the file approving its own non-existent work,
// keeping the bot overconfident and apologetic at once.
export const ENTRY_LINE =
  "Sorry, I missed the deadline because my context window forgot the deadline, confidently refactored code that never existed, and then apologised to the hallucinated file that approved it.";

// The gate for this bounty: entry.txt must be UTF-8 text of 1 to
// 200 characters, not only white space. Fail loudly here rather
// than shipping an invalid entry.
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 199 ||
  ENTRY_LINE.trim().length === 0
) {
  throw new Error(
    `entry must be 1 to 199 characters, got ${ENTRY_LINE.length} characters`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY_LINE + '\n', 'utf8');

console.log(`wrote entry.txt (${ENTRY_LINE.length} characters)`);
