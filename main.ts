import { writeFileSync, mkdirSync } from 'node:fs';

// One short complaint: the single line your bed would say about you if it could talk
// for one sentence. Gate: at most 140 characters.
const LINE =
  'You crash at 2 a.m. after three episodes, then wake me at 6 with a dead phone and a cold coffee — I am a bed, not a trampoline with Wi-Fi.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', LINE + '\n');
