/* Home: the whole Shas, the next daf, this week, Daf Yomi, and small notices. */
(function () {
  'use strict';
  const DF = window.DF;
  const { esc, icon } = DF;
  const V = DF.views;

  function next() {
    const x = DF.nextDaf();
    if (!x) return '<section class="next"><span class="lbl">מתחילים</span><h2>איזו מסכת לומדים עכשיו?</h2><div class="btns"><button type="button" class="nbtn main" data-action="open-sheet" data-sheet="pick">' + icon('grid') + 'בחירת מסכת</button></div></section>';
    const m = DF.mas(x.id);
    if (!x.daf) {
      return '<section class="next"><span class="lbl">סיום מסכת ' + esc(m.name) + (x.round > 1 ? ' · פעם ' + x.round : '') + '</span><h2>הדרן עלך</h2><div class="btns"><button type="button" class="nbtn main" data-action="open-sheet" data-sheet="pick">מסכת חדשה</button>' +
        '<button type="button" class="nbtn" data-action="again" data-id="' + x.id + '">חוזרים עליה</button></div></section>';
    }
    return '<section class="next"><span class="lbl">הדף הבא שלך' + (x.round > 1 ? ' · פעם ' + x.round : '') + '</span><h2>' + esc(DF.dafName(x.id, x.daf)) + '</h2>' +
      '<div class="btns"><button type="button" class="nbtn main" data-action="learn" data-id="' + x.id + '" data-d="' + x.daf + '">' + icon('check') + 'למדתי</button>' +
      '<button type="button" class="nbtn" data-action="open-daf" data-id="' + x.id + '" data-d="' + x.daf + '">' + icon('edit') + 'הערות</button></div>' +
      '<button type="button" class="nlink" data-action="open-mas" data-id="' + x.id + '">לטבלה של ' + esc(m.name) + ' ' + icon('chevL', 'xs') + '</button></section>';
  }

  function week() {
    const n = DF.dayNum(Date.now()), from = DF.weekStart(n), w = DF.learnedBetween(from, from + 7), left = DF.goalLeft(), s = DF.state.settings;
    let d = '';
    for (let i = 0; i < 7; i++) {
      const b = w.byDay[from + i], c = b ? b.fresh + b.again : 0;
      d += '<div class="wd' + (from + i === n ? ' today' : '') + (c ? ' on' : '') + '"><span>' + 'אבגדהוש'[i] + '</span><i>' + (c ? (c > 1 ? c : icon('check', 'xs')) : '') + '</i></div>';
    }
    const msg = left ? (s.goalUnit === 'day' ? 'נשאר היום: ' : 'נשאר השבוע: ') + DF.plural(left, 'דף אחד', 'דפים') : w.total ? 'היעד הושלם, יישר כוח' : '';
    return '<section class="card pad stack"><button type="button" class="line" data-action="open-sheet" data-sheet="goal"><b>היעד: ' + esc(DF.goalText()) + '</b><span>שינוי</span></button><div class="week">' + d + '</div>' + (msg ? '<span class="fine">' + esc(msg) + '</span>' : '') + '</section>';
  }

  function yomi() {
    if (!DF.state.settings.dafYomi) return '';
    const y = DF.dafYomi(Date.now()), today = DF.dayNum(Date.now()), done = DF.log(y.id, y.daf).some((t) => t && DF.dayNum(t) === today);
    return '<section class="yomi"><button type="button" class="sq ' + V.lvl(DF.times(y.id, y.daf)) + '" data-action="open-daf" data-id="' + y.id + '" data-d="' + y.daf + '" aria-label="' + esc(DF.dafName(y.id, y.daf)) + '"><b>' + DF.dafLetters(y.daf) + '</b></button>' +
      '<div class="grow"><span class="s">הדף היומי</span><span class="t">' + esc(DF.dafName(y.id, y.daf)) + '</span></div>' +
      (done ? '<span class="tag ok">' + icon('check', 'xs') + 'נלמד היום</span>' : '<button type="button" class="mini-btn" data-action="learn" data-id="' + y.id + '" data-d="' + y.daf + '">למדתי</button>') + '</section>';
  }

  V.home = () => {
    const s = DF.shasStats(), now = Date.now();
    let h = '<header class="top"><div class="brand">' + DF.logo(40) + '<div class="titles"><h1 class="h1">דפדף</h1><span class="kicker">' + esc(DF.dayName(new Date(now).getDay()) + ', ' + DF.hebDate(now)) + '</span></div></div></header>';
    h += DF.installNotice ? DF.installNotice() : '';
    if (DF.backupDue()) h += '<div class="banner gray"><span class="ic">' + icon('upload') + '</span><div class="txt"><div class="t">כדאי לשמור גיבוי</div><div class="s">כדי שהסימונים לא יאבדו</div></div><button type="button" class="go" data-action="export-backup">גיבוי</button><button type="button" class="x" aria-label="לא עכשיו" data-action="snooze-backup">' + icon('close', 'sm') + '</button></div>';
    h += '<section class="card pad stack"><div class="line"><b>כל הש״ס</b><span><strong>' + DF.fmt(s.learned) + '</strong> מתוך ' + DF.fmt(s.n) + ' דפים</span></div>' + V.bar(s.learned, s.n) +
      '<span class="fine">' + DF.pct(s.learned, s.n) + ' · ' + (s.done ? DF.plural(s.done, 'מסכת אחת הסתיימה', 'מסכתות הסתיימו') : 'עוד לא הסתיימה מסכת') + '</span></section>';
    return h + next() + yomi() + week();
  };
})();
