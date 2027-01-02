/* Numbers: the weekly and the Hebrew-month summary, and the map of the whole Shas. */
(function () {
  'use strict';
  const DF = window.DF;
  const { esc, icon } = DF;
  const V = DF.views;
  // The whole Shas in one picture: a small square for every daf, right to left.
  V.map = () => {
    const per = 45, st = 8, paths = ['', '', '', ''], W = per * st - 1;
    let i = 0;
    DF.shas().forEach((m) => { for (let d = m.from; d <= m.to; d++, i++) paths[Math.min(3, DF.times(m.id, d))] += 'M' + (W - 7 - (i % per) * st) + ' ' + Math.floor(i / per) * st + 'h7v7h-7z'; });
    return '<svg class="map" viewBox="0 0 ' + W + ' ' + (Math.ceil(i / per) * st - 1) + '" role="img" aria-label="מפת כל דפי הש״ס">' + paths.map((p, k) => (p ? '<path class="m' + k + '" d="' + p + '"/>' : '')).join('') + '</svg>';
  };
  const tile = (n, l) => '<div class="stat"><b>' + DF.fmt(n) + '</b><span>' + l + '</span></div>';
  V.stats = () => {
    const ui = DF.ui, p = DF.period(ui.period, ui.back), s = DF.shasStats(), max = Math.max(1, ...p.bars.map((b) => b.a + b.b));
    const diff = p.now.total - p.prev.total, w = ui.period === 'week' ? 'מהשבוע שלפניו' : 'מהחודש שלפניו';
    let h = V.head('נתונים') + V.seg('period', [['week', 'סיכום שבועי'], ['month', 'חודש עברי']], ui.period, 'תקופה');
    h += '<div class="pager"><button type="button" class="icon-btn" aria-label="אחורה" data-action="period-move" data-v="1">' + icon('back') + '</button><div><b>' + esc(p.name) + '</b>' + (p.name === p.title ? '' : '<span>' + esc(p.title) + '</span>') + '</div><button type="button" class="icon-btn" aria-label="קדימה" data-action="period-move" data-v="-1"' + (ui.back ? '' : ' disabled') + '>' + icon('chevL') + '</button></div>';
    h += '<div class="stats3">' + tile(p.now.fresh, 'דפים חדשים') + tile(p.now.again, 'חזרות') + tile(p.now.days, 'ימי לימוד') + '</div>';
    h += '<section class="card pad stack"><div class="line"><b>' + (ui.period === 'week' ? 'לפי ימים' : 'לפי שבועות') + '</b><span class="keys2"><i class="fresh"></i>חדשים <i class="again"></i>חזרות</span></div><div class="chart">' +
      p.bars.map((b) => '<div><em>' + (b.a + b.b || '') + '</em><i class="again" style="height:' + Math.round((92 * b.b) / max) + 'px"></i><i class="fresh" style="height:' + Math.round((92 * b.a) / max) + 'px"></i><span>' + b.l + '</span></div>').join('') + '</div>' +
      (p.now.total || p.prev.total ? '<span class="fine">' + (diff === 0 ? 'אותה כמות כמו ' + w.slice(1) : '<b>' + DF.plural(Math.abs(diff), 'דף אחד', 'דפים') + (diff > 0 ? ' יותר' : ' פחות') + '</b> ' + w) + '</span>' : '<span class="fine">עוד לא סומנו דפים בתקופה הזו</span>') + '</section>';
    h += '<button type="button" class="btn secondary" data-action="share-period">' + icon('share') + 'שיתוף הסיכום</button>';
    h += '<section class="card pad stack"><div class="line"><b>מפת הש״ס</b><span>' + DF.pct(s.learned, s.n) + '</span></div>' + V.map() + '<div class="legend4"><span><i class="l0"></i>טרם</span><span><i class="l1"></i>פעם</span><span><i class="l2"></i>פעמיים</span><span><i class="l3"></i>3 ומעלה</span></div></section>';
    h += '<div class="stats3">' + tile(s.learned, 'דפים שונים') + tile(s.total, 'לימודים בסך הכל') + tile(s.done, 'מסכתות') + '</div>';
    return h;
  };
})();
