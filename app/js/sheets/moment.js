/* The special moments: a quarter, half and three quarters of a masechta, and the siyum. */
(function () {
  'use strict';
  const DF = window.DF;
  const { esc, icon } = DF;
  const PART = ['', 'רבע מסכת', 'חצי מסכת', 'שלושה רבעים'];
  const LINE = ['', 'התחלה יפה. ממשיכים.', 'עברת את האמצע.', 'הסיום כבר קרוב.'];
  DF.SHEETS.moment = {
    title: (x) => (x.part === 4 ? 'סיום מסכת' : 'יישר כוח'),
    onClose: () => DF.render(true),
    render: (x) => {
      const m = DF.mas(x.id);
      if (x.part === 4) {
        const done = DF.shasStats().done;
        return '<div class="siyum"><svg viewBox="0 0 120 120" width="112" height="112" aria-hidden="true">' + [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => '<rect x="' + (82 - (i % 3) * 38) + '" y="' + (6 + Math.floor(i / 3) * 38) + '" width="32" height="32" rx="7"/>').join('') + '</svg><span>הדרן עלך</span><h3>מסכת ' + esc(m.name) + '</h3><p>' + (x.round > 1 ? 'סיום פעם ' + x.round : 'סיום ראשון') + ' · ' + esc(DF.hebDate(Date.now())) + '</p><div class="two"><div><b>' + m.n + '</b>דפים</div><div><b>' + done + '</b>' + (done === 1 ? 'מסכת שסיימתי' : 'מסכתות שסיימתי') + '</div></div></div>' +
          '<button type="button" class="btn gold" data-action="share-siyum">' + icon('share') + 'שיתוף תמונת סיום</button><button type="button" class="btn secondary" data-action="open-sheet" data-sheet="pick">מתחילים מסכת חדשה</button><button type="button" class="btn ghost" data-action="again" data-id="' + x.id + '">חוזרים על ' + esc(m.name) + ' מההתחלה</button>';
      }
      const s = DF.masStats(x.id), have = x.round > s.rounds + 1 ? 0 : x.round === 1 ? s.learned : s.next;
      return '<div class="moment"><div class="ring q' + x.part + '"><b>' + ['', '¼', '½', '¾'][x.part] + '</b></div><h3>' + PART[x.part] + '</h3><p>מסכת ' + esc(m.name) + (x.round > 1 ? ', חזרה ' + x.round : '') + '. ' + LINE[x.part] + '</p>' + (have ? '<p class="fine">' + have + ' מתוך ' + m.n + ' דפים, נשארו ' + (m.n - have) + '</p>' : '') + '</div><button type="button" class="btn" data-action="close-sheet">ממשיכים</button>';
    }
  };
})();
