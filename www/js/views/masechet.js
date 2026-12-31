/* One masechta: the table of all its dapim. The blue gets deeper with every chazara; a dot marks a daf with notes. */
(function () {
  'use strict';
  const DF = window.DF;
  const { esc, icon } = DF;
  const V = DF.views;
  V.masechet = (id) => {
    const m = DF.mas(id), s = DF.masStats(id), nx = DF.nextDaf(), cur = DF.state.current && DF.state.current.id === id;
    let cells = '';
    for (let d = m.from; d <= m.to; d++) {
      const t = DF.times(id, d), note = DF.hasNote(id, d), isNext = nx && nx.id === id && nx.daf === d;
      cells += '<button type="button" class="daf ' + V.lvl(t) + (isNext ? ' next-daf' : '') + '" data-action="daf" data-id="' + id + '" data-d="' + d + '" aria-label="דף ' + DF.gematria(d) + (t ? ', נלמד ' + DF.plural(t, 'פעם אחת', 'פעמים') : ', טרם נלמד') + (note ? ', יש הערות' : '') + '"><b>' + DF.dafLetters(d) + '</b>' + (t > 1 ? '<small>×' + t + '</small>' : '') + (note ? '<i></i>' : '') + '</button>';
    }
    let h = '<div class="bar-top"><button type="button" class="icon-btn" aria-label="חזרה" data-action="back">' + icon('back') + '</button><div class="grow"><h1>מסכת ' + esc(m.name) + '</h1><span class="kicker">דף ' + DF.gematria(m.from) + ' עד ' + DF.gematria(m.to) + ' · ' + m.n + ' דפים</span></div></div>';
    if (s.done) h += '<div class="siyum-strip">' + icon('star') + '<div class="grow"><b>סיימת את המסכת' + (s.rounds > 1 ? ' ' + s.rounds + ' פעמים' : '') + '</b><span>' + (s.next ? 'חזרה ' + (s.rounds + 1) + ': ' + s.next + ' מתוך ' + s.n + ' דפים' : 'הדרן עלך מסכת ' + esc(m.name)) + '</span></div><button type="button" class="mini-btn" data-action="open-siyum" data-id="' + id + '">שיתוף</button></div>';
    else h += '<section class="card pad stack"><div class="line"><b>' + s.learned + ' מתוך ' + s.n + ' דפים</b><span>' + DF.pct(s.learned, s.n) + '</span></div><div class="quarters">' + V.bar(s.learned, s.n) + '<i></i><i></i><i></i></div></section>';
    h += '<div class="legend4"><span><i class="l0"></i>טרם</span><span><i class="l1"></i>פעם</span><span><i class="l2"></i>פעמיים</span><span><i class="l3"></i>3 ומעלה</span></div>';
    h += '<div class="quick' + (DF.ui.quick ? ' on' : '') + '"><span class="grow">' + (DF.ui.quick ? 'כל לחיצה על דף מוסיפה לו פעם' : 'לחיצה על דף פותחת אותו') + '</span><button type="button" class="chip accent" data-action="quick" aria-pressed="' + DF.ui.quick + '">' + icon('bolt', 'sm') + 'סימון מהיר</button></div>';
    h += '<div class="dafim">' + cells + '</div>';
    h += '<div class="btn-row"><button type="button" class="btn secondary" data-action="open-range" data-id="' + id + '">מדף עד דף</button>' +
      (cur && nx.daf ? '' : '<button type="button" class="btn" data-action="set-current" data-id="' + id + '">' + (s.done ? 'חוזרים עליה' : 'זו המסכת שלי עכשיו') + '</button>') + '</div>';
    if (cur && nx.daf) { const f = DF.finishDay(); if (f) h += '<p class="fine center">בקצב של ' + esc(DF.goalText()) + ' מסיימים ב' + esc(DF.dayName(f % 7) + ', ' + DF.hebDate(DF.fromDayNum(f), true)) + '</p>'; }
    if (m.mishna) h += '<p class="fine center">' + (id === 'shekalim' ? 'בש״ס נדפס כאן התלמוד הירושלמי.' : 'משניות בלבד, בלי גמרא.') + '</p>';
    return h;
  };
})();
