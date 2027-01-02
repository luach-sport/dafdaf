/* The Shas: every masechta with its first and last daf (Vilna print), in the order of the sedarim, which is also
   the order of Daf Yomi. Checked against two Daf Yomi libraries (Hebcal, KosherJava): 40 masechtot, 2,711 dapim.
   Kinnim, Tamid and Middot continue the numbering of Me'ilah. `mishna`: printed in the Shas without Bavli gemara. */
(function () {
  'use strict';
  const DF = window.DF;

  const SEDARIM = [
    ['זרעים', [['berachot', 'ברכות', 2, 64]]],
    ['מועד', [['shabbat', 'שבת', 2, 157], ['eruvin', 'עירובין', 2, 105], ['pesachim', 'פסחים', 2, 121], ['shekalim', 'שקלים', 2, 22, 1], ['yoma', 'יומא', 2, 88],
      ['sukkah', 'סוכה', 2, 56], ['beitzah', 'ביצה', 2, 40], ['rosh', 'ראש השנה', 2, 35], ['taanit', 'תענית', 2, 31], ['megillah', 'מגילה', 2, 32], ['moed', 'מועד קטן', 2, 29], ['chagigah', 'חגיגה', 2, 27]]],
    ['נשים', [['yevamot', 'יבמות', 2, 122], ['ketubot', 'כתובות', 2, 112], ['nedarim', 'נדרים', 2, 91], ['nazir', 'נזיר', 2, 66], ['sotah', 'סוטה', 2, 49], ['gittin', 'גיטין', 2, 90], ['kiddushin', 'קידושין', 2, 82]]],
    ['נזיקין', [['bk', 'בבא קמא', 2, 119], ['bm', 'בבא מציעא', 2, 119], ['bb', 'בבא בתרא', 2, 176], ['sanhedrin', 'סנהדרין', 2, 113], ['makkot', 'מכות', 2, 24], ['shevuot', 'שבועות', 2, 49], ['az', 'עבודה זרה', 2, 76], ['horayot', 'הוריות', 2, 14]]],
    ['קדשים', [['zevachim', 'זבחים', 2, 120], ['menachot', 'מנחות', 2, 110], ['chullin', 'חולין', 2, 142], ['bechorot', 'בכורות', 2, 61], ['arachin', 'ערכין', 2, 34], ['temurah', 'תמורה', 2, 34], ['keritot', 'כריתות', 2, 28],
      ['meilah', 'מעילה', 2, 22], ['kinnim', 'קינים', 23, 25, 1], ['tamid', 'תמיד', 26, 33], ['middot', 'מידות', 34, 37, 1]]],
    ['טהרות', [['niddah', 'נידה', 2, 73]]]
  ];
  DF.SEDARIM = SEDARIM.map((s, i) => ({ i, name: s[0], list: s[1].map((m) => ({ id: m[0], name: m[1], from: m[2], to: m[3], n: m[3] - m[2] + 1, mishna: !!m[4], seder: i })) }));
  DF.SHAS = DF.SEDARIM.reduce((a, s) => a.concat(s.list), []);
  const byId = {};
  DF.SHAS.forEach((m) => { byId[m.id] = m; });
  DF.mas = (id) => byId[id] || null;
  DF.TOTAL = DF.sum(DF.SHAS, (m) => m.n);

  // The masechtot this user counts (Shekalim, Kinnim and Middot can be hidden in the settings).
  DF.shas = () => (DF.state && DF.state.settings.hideMishna ? DF.SHAS.filter((m) => !m.mishna) : DF.SHAS);
  // "ביצה כ״ה"; in a table only the letters: "כה".
  DF.dafLetters = (d) => DF.gematria(d).replace(/[״׳]/g, '');
  DF.dafName = (id, d) => DF.mas(id).name + ' ' + DF.gematria(d);
})();
