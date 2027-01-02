/* Summaries: a week (Sunday to Shabbat) or a Hebrew month, `back` periods ago, compared with the one before. */
(function () {
  'use strict';
  const DF = window.DF;
  function range(kind, back) {
    let n = DF.dayNum(Date.now());
    if (kind === 'week') { const from = DF.weekStart(n) - 7 * back; return { from, to: from + 7 }; }
    let h = DF.hebOf(n);
    for (let i = 0; i < back; i++) h = DF.hebOf(h.start - 1);
    return { from: h.start, to: h.start + h.len, h };
  }
  DF.period = (kind, back) => {
    const r = range(kind, back), p = range(kind, back + 1);
    const now = DF.learnedBetween(r.from, r.to), prev = DF.learnedBetween(p.from, p.to);
    const bars = [];
    if (kind === 'week') for (let i = 0; i < 7; i++) { const b = now.byDay[r.from + i] || { fresh: 0, again: 0 }; bars.push({ l: 'אבגדהוש'[i], a: b.fresh, b: b.again }); }
    else for (let s = r.from; s < r.to;) {
      const e = Math.min(DF.weekStart(s) + 7, r.to), b = { l: DF.gematria(s - r.from + 1).replace(/[״׳]/g, '') + '–' + DF.gematria(e - r.from).replace(/[״׳]/g, ''), a: 0, b: 0 };
      for (; s < e; s++) { const x = now.byDay[s]; if (x) { b.a += x.fresh; b.b += x.again; } }
      bars.push(b);
    }
    const title = kind === 'week' ? DF.hebDate(DF.fromDayNum(r.from), true) + ' – ' + DF.hebDate(DF.fromDayNum(r.to - 1), true) : 'חודש ' + r.h.month + ' ' + DF.gematria(r.h.year);
    const name = kind === 'week' ? (back === 0 ? 'השבוע' : back === 1 ? 'השבוע שעבר' : 'לפני ' + back + ' שבועות') : title;
    return { from: r.from, to: r.to, title, name, now, prev, bars };
  };
  DF.periodText = (kind, back) => {
    const p = DF.period(kind, back), s = DF.shasStats();
    return (kind === 'week' ? 'סיכום שבועי: ' : 'סיכום ') + p.title + '\n' + DF.plural(p.now.fresh, 'דף חדש אחד', 'דפים חדשים') + '\n' + DF.plural(p.now.again, 'חזרה אחת', 'חזרות') + '\n' + DF.plural(p.now.days, 'יום לימוד אחד', 'ימי לימוד') +
      '\nבסך הכל: ' + DF.fmt(s.learned) + ' מתוך ' + DF.fmt(s.n) + ' דפים בש״ס';
  };
})();
