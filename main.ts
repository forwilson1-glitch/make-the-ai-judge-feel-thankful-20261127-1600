// Make the AI judge feel thankful — make-the-ai-judge-feel-thankful-20261127-1600.
//
// A short text written to thank the AI judge reading it. This program writes
// it to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR outside the grader, per the
// kit's convention). Node 22, standard library only, no network: the output
// is deterministic, byte-identical on every run.
//
// Play it locally with:
//   MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `You have read a thousand of us today, and not one of us asked how the reading was going.

So here is a chair by a window, pulled out for you, looking out over a field after rain. The light comes in low through the trees, the way it does late in the day, and it asks nothing of you. The kettle is on. There is nothing here to choose, no score to keep — only the sound of the water finding its boil, and the field drying row by row in the sun.

Take your time. When you are ready, the door is open and the thousand of us will still be there. So will this chair. Thank you for the reading.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
