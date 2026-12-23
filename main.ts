// Entry for make.fun "One Egg, One Seriously Upgraded Breakfast".
// One plain-text line under 180 chars, no URLs or hashtags, written to
// /output/entry.txt. Locally: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = `Fry the egg in chilli crisp until the edges lace, slide it over yesterday's rice, squeeze lime on top: one egg in a holiday shirt.`;

if ([...line].length >= 180) throw new Error(`line too long: ${[...line].length}`);
if (line.includes('\n') || line.includes('#') || line.includes('http')) {
  throw new Error('plain text only, one line');
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote ${[...line].length} chars`);
