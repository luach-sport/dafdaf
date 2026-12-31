/* The Hebrew calendar, computed here (no need for the phone's own): dates, months, and days without reminders. */
(function () {
  'use strict';
  const DF = window.DF;

  const ONES = ['', 'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט'];
  const TENS = ['', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ'];
  const HUNDREDS = ['', 'ק', 'ר', 'ש', 'ת', 'תק', 'תר', 'תש', 'תת', 'תתק'];
  // 5787 → תשפ״ז, 15 → ט״ו, 2 → ב׳
  DF.gematria = (n) => {
    n = n % 1000;
    let s = HUNDREDS[Math.floor(n / 100)];
    const r = n % 100;
    if (r === 15) s += 'טו';
    else if (r === 16) s += 'טז';
    else s += TENS[Math.floor(r / 10)] + ONES[r % 10];
    return s.length > 1 ? s.slice(0, -1) + '״' + s.slice(-1) : s + '׳';
  };

  const leap = (y) => (7 * y + 1) % 19 < 7;
  const fl = Math.floor;
  // Days from the epoch to Rosh Hashana of year y, with the four postponement rules.
  function elapsed(y) {
    const c = (y - 1) % 19, m = 235 * fl((y - 1) / 19) + 12 * c + fl((7 * c + 1) / 19);
    const p = 204 + 793 * (m % 1080), h = 5 + 12 * m + 793 * fl(m / 1080) + fl(p / 1080);
    const parts = 1080 * (h % 24) + (p % 1080);
    let d = 1 + 29 * m + fl(h / 24);
    if (parts >= 19440 || (d % 7 === 2 && parts >= 9924 && !leap(y)) || (d % 7 === 1 && parts >= 16789 && leap(y - 1))) d++;
    if (d % 7 === 0 || d % 7 === 3 || d % 7 === 5) d++;
    return d;
  }
  const EPOCH = -1373428;
  const newYear = (y) => EPOCH + elapsed(y);
  function months(y) {
    const len = newYear(y + 1) - newYear(y);
    return [['תשרי', 30], ['חשוון', len % 10 === 5 ? 30 : 29], ['כסלו', len % 10 === 3 ? 29 : 30], ['טבת', 29], ['שבט', 30]]
      .concat(leap(y) ? [['אדר א׳', 30], ['אדר ב׳', 29]] : [['אדר', 29]])
      .concat([['ניסן', 30], ['אייר', 29], ['סיוון', 30], ['תמוז', 29], ['אב', 30], ['אלול', 29]]);
  }
  // Day numbers that don't depend on the hour or on daylight saving.
  DF.dayNum = (ts) => { const d = new Date(ts); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5) + 719163; };
  DF.fromDayNum = (n) => { const u = new Date((n - 719163) * 864e5); return new Date(u.getUTCFullYear(), u.getUTCMonth(), u.getUTCDate(), 12).getTime(); };

  // { year, mi (index in the year), month, day, start, len } of a day number.
  DF.hebOf = (n) => {
    let y = fl((n - EPOCH) / 366) + 1;
    while (n >= newYear(y + 1)) y++;
    let start = newYear(y);
    const ms = months(y);
    for (let i = 0; i < ms.length; i++) {
      if (n < start + ms[i][1]) return { year: y, mi: i, month: ms[i][0], day: n - start + 1, start, len: ms[i][1] };
      start += ms[i][1];
    }
    return null;
  };
  DF.hebDate = (ts, noYear) => { const h = DF.hebOf(DF.dayNum(ts)); return DF.gematria(h.day) + ' ב' + h.month + (noYear ? '' : ' ' + DF.gematria(h.year)); };

  // Yom Tov in Israel (no reminders), by month name and day.
  const YT = { 'תשרי': [1, 2, 10, 15, 22], 'ניסן': [15, 21], 'סיוון': [6] };
  DF.isRest = (n) => { if (n % 7 === 6) return true; const h = DF.hebOf(n); return (YT[h.month] || []).includes(h.day); };
  // Israeli clock, by month: the earliest candle lighting, and when it is surely over (in minutes).
  const IN = [960, 985, 1010, 1095, 1120, 1135, 1125, 1095, 1055, 965, 950, 950];
  const OUT = [1080, 1105, 1190, 1215, 1235, 1240, 1240, 1225, 1195, 1155, 1065, 1055];
  DF.isQuiet = (ts) => {
    const d = new Date(ts), n = DF.dayNum(ts), min = d.getHours() * 60 + d.getMinutes(), m = d.getMonth();
    if (DF.isRest(n + 1) && min >= IN[m]) return true;
    return DF.isRest(n) && min < OUT[m];
  };
})();
