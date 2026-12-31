/* Pieces shared by the screens: rows, switches, progress bars. */
(function () {
  'use strict';
  const DF = window.DF;
  const { esc, icon } = DF;
  const V = DF.views;
  V.head = (title, sub, extra) => '<header class="top"><div class="titles"><h1 class="h1">' + esc(title) + '</h1>' + (sub ? '<span class="kicker">' + esc(sub) + '</span>' : '') + '</div>' + (extra || '') + '</header>';
  V.bar = (a, b, cls) => '<div class="pbar' + (cls ? ' ' + cls : '') + '"><span style="width:' + (b ? Math.max(a ? 1.5 : 0, (100 * a) / b) : 0).toFixed(1) + '%"></span></div>';
  V.sw = (key, label, sub, on, ic) => '<div class="row">' + (ic ? '<span class="lead">' + icon(ic) + '</span>' : '') + '<span class="grow"><span class="t">' + esc(label) + '</span>' + (sub ? '<span class="s">' + esc(sub) + '</span>' : '') + '</span>' +
    '<button type="button" class="switch-hit" role="switch" aria-checked="' + !!on + '" data-action="toggle-setting" data-k="' + key + '" aria-label="' + esc(label) + '"><span class="switch"></span></button></div>';
  V.navRow = (action, ic, label, sub, value, extra) => '<button type="button" class="row" data-action="' + action + '"' + (extra || '') + '>' + (ic ? '<span class="lead">' + icon(ic) + '</span>' : '') + '<span class="grow"><span class="t">' + esc(label) + '</span>' + (sub ? '<span class="s">' + esc(sub) + '</span>' : '') + '</span>' + (value ? '<span class="v">' + esc(value) + '</span>' : '') + '<span class="chev">' + icon('chevL', 'sm') + '</span></button>';
  V.seg = (action, items, cur, label) => '<div class="seg" role="group" aria-label="' + esc(label) + '">' + items.map((t) => '<button type="button" data-action="' + action + '" data-v="' + t[0] + '" aria-pressed="' + (String(cur) === String(t[0])) + '">' + esc(t[1]) + '</button>').join('') + '</div>';
  V.lvl = (t) => 'l' + Math.min(3, t);
})();
