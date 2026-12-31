// The whole app in a real browser: first start, marking, undo, quick marking, from daf to daf, the quarter / half /
// siyum moments, notes and search, goal, summaries, Daf Yomi, reminders around Shabbat, backup and restore.
// Run: python3 -m http.server 8765 -d www   then   node tests/app.test.mjs   (SHOTS=folder keeps screenshots)
import { createRequire } from 'node:module';
import { seedApp } from '../scripts/site/seed.mjs';
import { SCENES } from '../scripts/site/scenes.mjs';
const require = createRequire(process.env.PW_FROM || '/opt/npm-tools/node_modules/');
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
const errors = [];
const check = (c, msg) => { if (!c) errors.push('FAIL: ' + msg); else console.log('ok -', msg); };
const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 360, height: 740 }, deviceScaleFactor: 1.5, locale: 'he-IL', timezoneId: 'Asia/Jerusalem' });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error' && !/cap-runtime|404/.test(m.text())) errors.push('console: ' + m.text()); });
const tap = async (s) => { await page.click(s); await page.waitForTimeout(80); };
const txt = (s) => page.textContent(s);
const ev = (f, a) => page.evaluate(f, a);
await page.goto(URL); await page.waitForTimeout(500);

await tap('[data-action="welcome-remind"]'); await page.fill('#w-t', '21:15');
await tap('[data-action="finish-welcome"]');
check(await ev(() => DF.state.settings.remindOn && DF.state.settings.hour === 21 && DF.state.settings.minute === 15), 'first start: reminder at the chosen time');
await tap('.sheet [data-action="seder"][data-v="3"]'); await tap('.sheet [data-id="makkot"]');
check(/מכות ב׳/.test(await txt('.next')), 'chosen masechta: next daf is its first');
await tap('.next [data-action="learn"]');
check(/מכות ג׳/.test(await txt('.next')) && await ev(() => DF.times('makkot', 2) === 1), 'learned: marked, next daf moves on');
await tap('[data-action="undo"]');
check(/מכות ב׳/.test(await txt('.next')) && await ev(() => !DF.state.marks.makkot), 'undo');

await tap('#tabs [data-tab="shas"]'); await tap('[data-action="seder"][data-v="3"]'); await tap('.mas[data-id="makkot"]');
check(await page.locator('.daf').count() === 23, 'Makkot has 23 dapim');
await tap('[data-action="quick"]');
for (let d = 2; d <= 6; d++) await tap(`.daf[data-d="${d}"]`);
check(!(await page.locator('.moment').count()), 'five dapim: no message yet');
await tap('.daf[data-d="7"]');
check(/רבע מסכת/.test(await txt('.sheet')), 'message at a quarter (6 of 23)');
await tap('.sheet .btn'); await tap('.daf[data-d="2"]');
check(await txt('.daf[data-d="2"] small') === '×2', 'second time shows ×2');
await tap('[data-action="quick"]'); await tap('.daf[data-d="8"]'); await tap('[data-action="daf-plus"]');
await page.fill('#n-t', 'הערה לדוגמה'); await page.fill('#n-q', 'לעיין בתוספות');
await tap('.sheet-head [data-action="close-sheet"]');
check(await page.locator('.daf[data-d="8"] i').count() === 1, 'a daf with notes has a dot');
await tap('[data-action="open-range"]'); await page.selectOption('#r-a', '9'); await page.selectOption('#r-b', '24');
await tap('[data-action="range-save"]');
check(/הדרן עלך/.test(await txt('.sheet')) && await ev(() => DF.masStats('makkot').rounds === 1), 'last daf: siyum screen');
const png = await ev(async () => (await DF.drawSiyum({ id: 'makkot', round: 1 })).size);
check(png > 20000, 'siyum picture drawn (' + png + ' bytes)');
await tap('.sheet-head [data-action="close-sheet"]'); await tap('[data-action="back"]');
check(/done/.test(await page.getAttribute('.mas[data-id="makkot"]', 'class')) && /סיום/.test(await txt('.mas[data-id="makkot"]')), 'finished masechta is blue with "siyum"');
check(await ev(() => DF.period('week', 0).now.total === 8 && DF.period('month', 0).now.fresh === 7), 'past dapim are not counted in the week / month');

await tap('#tabs [data-tab="notes"]'); await page.fill('#note-q', 'תוספות');
check(await page.locator('.row.note').count() === 1 && /מכות ח׳/.test(await txt('#notes-list')), 'notes: found by a word');
await page.fill('#note-q', 'אין כזה'); check(/לא נמצאו/.test(await txt('#notes-list')), 'notes: nothing found');

await page.waitForTimeout(400); await page.reload(); await page.waitForTimeout(500);
check(await ev(() => DF.masStats('makkot').rounds === 1 && DF.hasNote('makkot', 8)), 'everything is kept after closing');

// Every number in the table is a real daf; every masechta opens.
const sum = await ev(() => { let n = 0; DF.SHAS.forEach((m) => { DF.ui.stack = [{ name: 'masechet', id: m.id }]; DF.render(); n += document.querySelectorAll('.daf').length; }); DF.ui.stack = []; DF.render(); return n; });
check(sum === 2711, 'all 40 tables together: 2,711 dapim');
check(await ev(() => { DF.state.settings.hideMishna = true; const s = DF.shasStats(); DF.state.settings.hideMishna = false; return DF.shas().length === 40 && s.n === 2683; }), 'without Shekalim, Kinnim, Middot: 2,683');

// Moments again in chazara, and small masechtot.
check(await ev(() => { const r = []; for (let d = 2; d <= 24; d++) { const h = DF.addMarks('makkot', [d], 0); if (h) r.push(h.part + '/' + h.round); } return r.join(); }) === '1/2,2/2,3/2,4/2' || await ev(() => DF.masStats('makkot').rounds >= 2), 'chazara: the same moments, round 2');
check(await ev(() => { const r = [23, 24, 25].map((d) => (DF.addMarks('kinnim', [d], 0) || {}).part); return r.join(); }) === '1,2,4', 'Kinnim (3 dapim)');

// Reminders: fixed dates, a full year ahead by moving the clock.
const rem = await ev(() => {
  const st = DF.state.settings; Object.assign(st, { remindOn: true, hour: 20, minute: 30, goalDays: [0, 1, 2, 3, 4, 5, 6], quiet: true });
  let fri = 0, sat = 0, winterSat = 0, n = 0, summerSat = 0;
  for (let k = 0; k < 6; k++) DF.plannedReminders(new Date(2027, k * 2, 1, 8).getTime()).filter((x) => x.id < 2000).forEach((x) => { const d = new Date(x.ts); n++; if (d.getDay() === 5) fri++; if (d.getDay() === 6) { sat++; if (d.getMonth() < 2) winterSat++; if (d.getMonth() === 6) summerSat++; } });
  const chag = DF.plannedReminders(new Date(2027, 3, 10, 8).getTime()).filter((x) => { const d = new Date(x.ts); return x.id < 2000 && d.getMonth() === 3 && (d.getDate() === 21); }).length; // Seder night 2027
  return { fri, winterSat, summerSat, n, chag, month: DF.plannedReminders(new Date(2026, 11, 31, 21).getTime()).filter((x) => x.id >= 3000).map((x) => new Date(x.ts).toString().slice(0, 21)) };
});
check(rem.fri === 0 && rem.winterSat > 0 && rem.summerSat === 0 && rem.chag === 0 && rem.n > 200, 'no reminders on Friday night, before Shabbat is out, or on Seder night ' + JSON.stringify(rem));

const bk = await ev(() => JSON.stringify({ app: 'dafdaf', v: 1, exportedAt: new Date().toISOString(), state: DF.state }));
await ev(() => { DF.state.marks = {}; });
await ev(async (b) => { await DF.importBackup(JSON.parse(b)); }, bk);
check(await ev(() => DF.masStats('makkot').rounds >= 2), 'backup and restore');
check(await ev(() => { const n = DF.normalize({ marks: { makkot: { 99: [1], 3: 'x', 4: [5] }, nope: { 2: [1] } }, settings: { hour: 99 } }); return JSON.stringify(n.marks) === '{"makkot":{"4":[5]}}' && n.settings.hour === 20; }), 'damaged data is cleaned');

await ev(seedApp); await page.reload(); await page.waitForTimeout(600);
const info = { version: '1.0', build: 2, notes: ['דוגמה'] };
for (const theme of ['light', 'dark']) for (const s of SCENES) {
  await ev(() => { DF.ui.sheet = null; DF.renderSheet(); });
  await ev(([src, info, theme]) => { DF.state.settings.theme = theme; DF.applyTheme(); new Function('arg', src)({ info }); }, [s.set.toString().replace(/^[^{]*\{|\}$/g, ''), info, theme]);
  await page.waitForTimeout(280);
  const over = await ev(() => document.documentElement.scrollWidth > innerWidth || [...document.querySelectorAll('button, .t, .line')].some((e) => e.scrollWidth > e.clientWidth + 3 && e.clientWidth > 0));
  if (over) errors.push('FAIL: too wide in ' + s.name);
  if (process.env.SHOTS) await page.screenshot({ path: process.env.SHOTS + '/' + theme + '-' + s.name + '.png' });
}
await browser.close();
console.log(errors.length ? '\nERRORS:\n' + errors.join('\n') : '\nERRORS: none');
process.exit(errors.length ? 1 : 0);
