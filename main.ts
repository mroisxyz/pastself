import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

// hello to the past self who reads this: keep it small and exact.
// batch this single warning into one exact line of text.
// orders of events matter: the click first, the lost weekend after.
// slot this final nudge where a past reader will meet it first.

const here: string = fileURLToPath(new URL('.', import.meta.url));
void here;

const warning: string =
  'Do not approve the deploy at 4:59 on a Friday.\n' +
  'That minute is where the rest of the weekend quietly went.';

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const target: string = join(outDir, 'answer.txt');
writeFileSync(target, warning, 'utf8');

console.log(`wrote ${Buffer.byteLength(warning, 'utf8')} bytes to ${target}`);
