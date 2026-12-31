// The Hebrew calendar and Daf Yomi of the app against @hebcal/hdate and @hebcal/learning, every day for 30 years.
// Run: HEBCAL=<folder with node_modules> node tests/hebrew.test.mjs
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';
const dir = join(process.env.HEBCAL || '.', 'node_modules');
const { HDate } = await import(pathToFileURL(join(dir, '@hebcal/hdate/dist/esm/index.js')));
const { DafYomi } = await import(pathToFileURL(join(dir, '@hebcal/learning/dist/esm/dafYomiBase.js')));
const window = { DF: {} };
for (const f of ['core/helpers', 'core/hebrew', 'core/shas', 'data/dafyomi']) vm.runInNewContext(readFileSync('www/js/' + f + '.js', 'utf8'), { window, Date, Math, String, Set, Object, Infinity });
const DF = window.DF, NAMES = {};
let bad = 0, n = 0;
for (let d = new Date(2020, 0, 1, 12); d.getFullYear() < 2050; d.setDate(d.getDate() + 1), n++) {
  const h = new HDate(d), m = DF.hebOf(DF.dayNum(d)), y = DF.dafYomi(d), e = new DafYomi(d);
  if (h.getDate() !== m.day || h.getFullYear() !== m.year) bad++;
  if (new Date(DF.fromDayNum(DF.dayNum(d))).toDateString() !== d.toDateString()) bad++;
  if (y.daf !== e.getBlatt() || (NAMES[y.id] = NAMES[y.id] || e.getName()) !== e.getName()) bad++;
}
if (Object.keys(NAMES).length !== 40 || DF.TOTAL !== 2711) bad++;
console.log(n, 'days,', Object.keys(NAMES).length, 'masechtot,', DF.TOTAL, 'dapim, errors:', bad);
process.exit(bad ? 1 : 0);
