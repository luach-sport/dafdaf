/* Dates in Hebrew: "היום", "אתמול", "4 בספטמבר", months ("נובמבר 2026") and date inputs. */
(function () {
  'use strict';
  const DF = window.DF;

  const MONTHS = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];
  const DAYS = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
  DF.MONTHS = MONTHS; DF.DAYS = DAYS;
  const p2 = (n) => String(n).padStart(2, '0');
  DF.dayStart = (d) => { d = new Date(d); d.setHours(0, 0, 0, 0); return d.getTime(); };
  DF.dateFull = (ts) => { const d = new Date(ts); return d.getDate() + '.' + (d.getMonth() + 1) + '.' + d.getFullYear(); };
  DF.dateInput = (ts) => { const d = new Date(ts); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); };
  // "2026-11-19" → noon of that day (noon keeps the date right in every time zone).
  DF.fromInput = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || '')); return m ? new Date(+m[1], +m[2] - 1, +m[3], 12).getTime() : NaN; };
  DF.time = (ts) => { const d = new Date(ts); return p2(d.getHours()) + ':' + p2(d.getMinutes()); };
  DF.dayName = (i) => (i === 6 ? 'שבת' : 'יום ' + DAYS[i]);
  DF.dateLong = (ts) => { const d = new Date(ts); return DF.dayName(d.getDay()) + ', ' + d.getDate() + ' ב' + MONTHS[d.getMonth()]; };
  DF.dayLabel = (ts) => {
    const t = DF.dayStart(ts), today = DF.dayStart(Date.now());
    if (t === today) return 'היום';
    if (t === today - 864e5) return 'אתמול';
    const d = new Date(ts);
    return d.getDate() + ' ב' + MONTHS[d.getMonth()] + (d.getFullYear() !== new Date().getFullYear() ? ' ' + d.getFullYear() : '');
  };
})();
