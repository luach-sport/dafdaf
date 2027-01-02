/* Phone notifications (Android): the daily learning reminder, the weekly summary (Friday 11:00) and the summary of
   a Hebrew month (the first morning after it that isn't Shabbat or Yom Tov). Every date is scheduled on its own, so
   Shabbat and Yom Tov can be skipped; everything is scheduled again after each change and each time the app opens. */
(function () {
  'use strict';
  const DF = window.DF;
  const DAILY = 1000, WEEKLY = 2000, MONTHLY = 3000, AHEAD = 60;
  let asked = false;

  const at = (n, h, m) => { const d = new Date(DF.fromDayNum(n)); d.setHours(h, m, 0, 0); return d.getTime(); };

  // The list of notifications from `now` on: [{ id, title, body, ts }]. Also used by the tests.
  DF.plannedReminders = (now) => {
    const st = DF.state.settings, today = DF.dayNum(now), out = [];
    const push = (id, title, body, ts) => { if (ts > now + 5000 && !(st.quiet && DF.isQuiet(ts))) out.push({ id, title, body, ts }); };
    if (st.remindOn) {
      const x = DF.nextDaf(), left = DF.goalLeft();
      const what = x && x.daf ? 'הדף הבא שלך: ' + DF.dafName(x.id, x.daf) : 'פותחים גמרא ומסמנים את הדף';
      for (let i = 0; i < AHEAD; i++) {
        const n = today + i;
        if (st.goalUnit === 'day' ? !st.goalDays.includes(n % 7) : false) continue;
        const sameWeek = DF.weekStart(n) === DF.weekStart(today);
        if (!left && (st.goalUnit === 'week' ? sameWeek : i === 0)) continue;
        push(DAILY + i, 'הגיע הזמן ללמוד', i === 0 ? what : 'הדף של היום מחכה לך', at(n, st.hour, st.minute));
      }
    }
    if (st.weekly) {
      for (let w = 0, n = today + ((5 - (today % 7) + 7) % 7); w < 6; w++, n += 7) {
        const p = DF.learnedBetween(DF.weekStart(n), DF.weekStart(n) + 7);
        push(WEEKLY + w, 'סיכום שבועי', w === 0 && p.total ? 'השבוע למדת ' + DF.plural(p.total, 'דף אחד', 'דפים') + ' ב' + DF.plural(p.days, 'יום אחד', 'ימים') : 'הסיכום של השבוע מחכה לך', at(n, 11, 0));
      }
    }
    if (st.monthly) {
      let h = DF.hebOf(today);
      for (let k = 0; k < 2; k++) {
        const end = h.start + h.len, p = DF.learnedBetween(h.start, end);
        let n = end; while (DF.isRest(n)) n++;
        push(MONTHLY + k, 'סיכום חודש ' + h.month, k === 0 && p.total ? 'למדת ' + DF.plural(p.total, 'דף אחד', 'דפים') + ' ב' + DF.plural(p.days, 'יום אחד', 'ימים') : 'הסיכום של החודש מחכה לך', at(n, 11, 0));
        h = DF.hebOf(end);
      }
    }
    return out;
  };

  async function schedule() {
    if (!DF.isNative() || !DF.state || !DF.state.onboarded) return;
    const pending = await DF.call('LocalNotifications', 'getPending');
    const old = ((pending && pending.notifications) || []).map((n) => ({ id: n.id }));
    if (old.length) await DF.call('LocalNotifications', 'cancel', { notifications: old });
    const list = DF.plannedReminders(Date.now());
    if (!list.length) return;
    if (!asked) {
      asked = true;
      const perm = await DF.call('LocalNotifications', 'requestPermissions');
      if (perm && perm.display && perm.display !== 'granted') { if (DF.state.settings.remindOn) DF.toast('כדי לקבל תזכורות צריך לאשר התראות בהגדרות הטלפון', 4000); return; }
    }
    await DF.call('LocalNotifications', 'schedule', { notifications: list.map((n) => ({ id: n.id, title: n.title, body: n.body, smallIcon: 'ic_stat_dafdaf', iconColor: '#123E94', schedule: { at: new Date(n.ts), allowWhileIdle: true } })) });
  }
  DF.scheduleReminders = DF.debounce(() => { schedule().catch((e) => console.warn('reminders', e && e.message)); }, 1500);
  DF.onChange(() => DF.scheduleReminders());
  // A tapped summary opens the summary; a learning reminder opens home.
  DF.onReminderTap = (id) => {
    const ui = DF.ui;
    DF.closeSheet(); ui.stack = [];
    if (id >= WEEKLY) { ui.tab = 'stats'; ui.period = id >= MONTHLY ? 'month' : 'week'; ui.back = id >= MONTHLY ? 1 : 0; } else ui.tab = 'home';
    DF.render();
  };
})();
