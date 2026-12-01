// The Funniest Thing Your Washing Machine Would Say — make.fun program/v1 entry.
// Writes one line, at most 280 characters, to /output/entry.txt
// (the grader reads exactly that file; the gate refuses anything
// over 280 characters or only whitespace).
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  'I have eaten exactly one sock from every pair you own, and I will spin in silence until you admit you knew all along.';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE + '\n', 'utf8');
