const fs = require('fs');
const raw = fs.readFileSync('resources/english/english.json', 'utf8');
const data = JSON.parse(raw.replace(/^\uFEFF/, ''));
const clean = [];
const removed = [];
for (let i = 0; i < data.length; i++) {
  const q = data[i];
  const opts = [q[2], q[3], q[4], q[5]];
  const emptyOpts = opts.filter(o => !o || !o.trim()).length;
  if (!q[1] || !q[1].trim()) { removed.push(`Item ${i}: empty question text`); continue; }
  if (emptyOpts >= 4) { removed.push(`Item ${i} (Q#${q[0]}): all options empty`); continue; }
  if (/write an essay|translate|paragraph/i.test(q[1]) || /write an essay|translate|paragraph/i.test(q[6])) { removed.push(`Item ${i} (Q#${q[0]}): not MCQ`); continue; }
  for (let j = 2; j <= 5; j++) { if (!q[j] || !q[j].trim()) q[j] = '---'; }
  clean.push(q);
}
console.log(`Removed ${removed.length}:`);
removed.forEach(r => console.log(`  ${r}`));
console.log(`\nRemaining: ${clean.length}`);
fs.writeFileSync('resources/english/english.json', JSON.stringify(clean, null, 2), 'utf8');
fs.writeFileSync('src/data/english.json', JSON.stringify(clean, null, 2), 'utf8');
