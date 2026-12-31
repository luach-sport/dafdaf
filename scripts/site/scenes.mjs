// The screenshots on דפדף's site, taken by the Itzko site kit (kit/lib/shots.mjs in luach-sport/itzko).
// prepare() fills the app with example data; every scene's `set` then runs inside the app page (sent as is)
// with { info }. `fill` types into a field afterwards, `scroll` is a selector to bring into view (or 'bottom').
import { seedApp } from './seed.mjs';

export async function prepare(page, { info }) {
  await page.evaluate(seedApp);
  await page.reload();
  await page.waitForTimeout(1200);
  return { info };
}
export const reset = () => { const DF = window.DF; DF.ui.sheet = null; DF.renderSheet(); window.scrollTo(0, 0); };

const at = (tab) => `const DF = window.DF, ui = DF.ui; ui.stack = []; ui.tab = '${tab}';`;
const scene = (name, body, extra) => Object.assign({ name, set: new Function('arg', body) }, extra || {});

export const SCENES = [
  scene('home', at('home') + 'DF.render();'),
  scene('shas', at('shas') + 'ui.seder = 1; DF.render();'),
  scene('masechet', at('shas') + "ui.stack = [{ name: 'masechet', id: 'beitzah' }]; DF.render();"),
  scene('daf', at('shas') + "ui.stack = [{ name: 'masechet', id: 'beitzah' }]; DF.render(); DF.openSheet('daf', { id: 'beitzah', daf: 24 });", { wait: 800 }),
  scene('range', at('shas') + "ui.stack = [{ name: 'masechet', id: 'yoma' }]; DF.render(); DF.openSheet('range', { id: 'yoma' }); Object.assign(ui.form, { from: 2, to: 20 }); DF.renderSheet();", { wait: 800 }),
  scene('half', at('home') + "DF.render(); DF.openSheet('moment', { id: 'beitzah', part: 2, round: 1 });", { wait: 800 }),
  scene('siyum', at('home') + "DF.render(); DF.openSheet('moment', { id: 'megillah', part: 4, round: 2 });", { wait: 800 }),
  scene('notes', at('notes') + 'DF.render();'),
  scene('goal', at('settings') + "DF.render(); DF.openSheet('goal');", { wait: 800 }),
  scene('reminder', at('settings') + "DF.render(); DF.openSheet('reminder');", { wait: 800 }),
  scene('week', at('stats') + "ui.period = 'week'; ui.back = 1; DF.render();"),
  scene('month', at('stats') + "ui.period = 'month'; ui.back = 0; DF.render();"),
  scene('settings', at('settings') + 'DF.render();'),
  scene('feedback', at('settings') + "DF.render(); DF.state.profile = { name: 'דני כהן', email: 'dani@example.com' }; DF.openSheet('feedback');",
    { fill: ['#fbm', 'הייתי רוצה לסמן גם משניות'], wait: 600 }),
  scene('share-app', at('settings') + "DF.render(); DF.openSheet('shareApp');", { wait: 800 }),
  scene('update', at('settings') + `DF.render();
    const b = parseInt(arg.info.build, 10) || 2;
    DF.VERSION.build = String(b > 1 ? b - 1 : b);
    DF.update.info = { version: arg.info.version, build: b, notes: arg.info.notes.slice(0, 5), inApp: true };
    DF.openSheet('update');`, { wait: 800 })
];
