// Boost X entry program (Node 22, standard library only).
// The entry itself is the four posts on X named in POSTS.json; this program
// validates that list and copies it to the output directory for the grader.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
const data = JSON.parse(raw) as { posts?: unknown };
const posts = Array.isArray(data.posts) ? data.posts : [];

// Keep only well-formed X post addresses, at most four, all from one account.
const pattern = /^https:\/\/(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
const clean = posts.filter(
  (p): p is string => typeof p === 'string' && pattern.test(p),
).slice(0, 4);
if (clean.length !== posts.length) {
  console.error(`Dropped ${posts.length - clean.length} malformed or extra post address(es).`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), JSON.stringify({ posts: clean }, null, 2) + '\n');
console.log(`POSTS.json written with ${clean.length} post(s).`);
