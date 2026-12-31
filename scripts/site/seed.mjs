// Example data for the screenshots, dated relative to today so the pictures always look current.
// seedApp runs inside the app page (sent to the browser as is) and writes the example data to the browser storage.
export function seedApp() {
  const day = 864e5, noon = new Date(); noon.setHours(12, 0, 0, 0);
  const ago = (n) => noon.getTime() - n * day;
  // Nothing is ever marked on Shabbat.
  const weekday = (n) => ago(new Date(ago(n)).getDay() === 6 ? n + 1 : n);
  const marks = {}, put = (id, d, ts) => { ((marks[id] = marks[id] || {})[d] = marks[id][d] || []).push(ts); marks[id][d].sort((a, b) => a - b); };
  const all = (id, a, b, times) => { for (let d = a; d <= b; d++) for (let k = 0; k < times; k++) put(id, d, 0); };
  all('berachot', 2, 64, 1); all('berachot', 2, 21, 1); all('sukkah', 2, 56, 3); all('megillah', 2, 32, 2); all('makkot', 2, 24, 2); all('taanit', 2, 31, 1); all('bm', 2, 33, 1);
  for (let i = 0; i < 40; i++) put('bk', 2 + i, weekday(70 - i));
  // Beitzah: 23 dapim in the last weeks, with chazarot on the way.
  const skip = (n) => new Date(ago(n)).getDay() === 6;
  let d = 2, n = 30;
  while (d <= 24 && n >= 1) { if (!skip(n)) put('beitzah', d++, ago(n)); n--; }
  for (let i = 2; i <= 17; i++) put('beitzah', i, weekday(Math.max(1, 20 - i)));
  for (let i = 2; i <= 9; i++) put('beitzah', i, weekday(Math.max(1, 12 - i)));
  const state = {
    v: 1, createdAt: Date.now() - 90 * day, onboarded: true,
    settings: { theme: 'light', dafYomi: true, hideMishna: false, remindOn: true, hour: 20, minute: 30, quiet: true, weekly: true, monthly: true, goalN: 1, goalUnit: 'day', goalDays: [0, 1, 2, 3, 4, 5], backupRemind: true, lastBackup: Date.now() - 2 * day, backupSnooze: 0 },
    current: { id: 'beitzah', round: 1 }, marks,
    notes: {
      beitzah: { 2: { t: 'ביצה שנולדה ביום טוב: בית שמאי אומרים תאכל, ובית הלל אומרים לא תאכל.', q: '', at: ago(29) }, 24: { t: 'אין צדין דגים מן הביברין ביום טוב, אבל צדין חיה ועוף מן הביברין.', q: 'מה נחשב "מחוסר צידה"? לראות ברש״י ובתוספות.', at: ago(1) } },
      makkot: { 2: { t: 'כיצד העדים נעשים זוממין.', q: 'למה פתחה המשנה דווקא במקרים שאין בהם "כאשר זמם"?', at: ago(60) } },
      sukkah: { 2: { t: 'סוכה שהיא גבוהה למעלה מעשרים אמה פסולה. שלושה טעמים בגמרא.', q: '', at: ago(80) } }
    },
    outbox: [], profile: { name: '', email: '' }, updateSeen: 0
  };
  localStorage.setItem('dafdaf.state.v1', JSON.stringify(state));
  localStorage.setItem('dafdaf.theme', 'light');
}
