// Checks config/campaigns.json: every src is already clean (lowercase letters,
// digits, - and _, at most 30 characters), unique after cleaning, and its
// destination is one of our two routes with that same src and an allowed variant.
import { readFileSync } from 'node:fs';

const VARIANTS = ['short'];
const clean = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 30);
const { campaigns } = JSON.parse(readFileSync(new URL('../config/campaigns.json', import.meta.url), 'utf8'));
const seen = new Map();
const problems = [];
for (const c of campaigns) {
  const id = clean(c.src);
  if (id !== c.src) problems.push(`${c.src}: not clean (would become ${id})`);
  if (seen.has(id)) problems.push(`${c.src}: collides with ${seen.get(id)} after cleaning`);
  seen.set(id, c.src);
  const u = new URL(c.destination);
  if (u.origin !== 'https://www.humanbased.org' || !['/purposebased/get', '/purposebased/direct'].includes(u.pathname)) problems.push(`${c.src}: destination is not one of our routes`);
  if (u.searchParams.get('src') !== c.src) problems.push(`${c.src}: destination src differs`);
  const v = u.searchParams.get('v');
  if (v && !VARIANTS.includes(v)) problems.push(`${c.src}: unknown variant ${v}`);
  if ((v || 'control') !== c.page) problems.push(`${c.src}: page says ${c.page} but URL variant is ${v || 'control'}`);
}
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`campaigns ok: ${campaigns.length} unique IDs`);
