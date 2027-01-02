/* Settings: goal and reminders, what to show, backup, feedback, updates, sharing and the credit. */
(function () {
  'use strict';
  const DF = window.DF;
  const { esc, icon } = DF;
  const V = DF.views;
  V.settings = () => {
    const st = DF.state.settings, native = DF.isNative();
    let h = V.head('הגדרות');
    h += '<span class="section-label">לימוד ותזכורות</span><div class="card list">' +
      V.navRow('open-sheet', 'target', 'היעד שלי', 'כל כמה זמן ללמוד, ומתי מסיימים', DF.goalText(), ' data-sheet="goal"') +
      V.navRow('open-sheet', 'bell', 'תזכורת לימוד', 'בשעה שתבחר', st.remindOn ? DF.hhmm(st.hour, st.minute) : 'כבויה', ' data-sheet="reminder"') +
      V.sw('weekly', 'סיכום שבועי', 'התראה ביום שישי ב-11:00', st.weekly, 'chart') +
      V.sw('monthly', 'סיכום חודש עברי', 'התראה בתחילת החודש הבא', st.monthly, 'calendar') +
      V.sw('quiet', 'שקט בשבת ובחג', 'בלי התראות עד צאת השבת או החג', st.quiet, 'moon') + '</div>';
    if (!native) h += '<p class="fine">באייפון ובדפדפן אין התראות בשעה קבועה. הדף הבא והיעד מופיעים במסך הבית.</p>';
    h += '<span class="section-label">תצוגה</span><div class="card list">' +
      V.sw('dafYomi', 'הדף היומי במסך הבית', 'הדף של היום, לפי הלוח העולמי', st.dafYomi, 'calendar') +
      V.sw('hideMishna', 'להסתיר שקלים, קינים ומידות', 'מסכתות שאין עליהן גמרא בבלית', st.hideMishna, 'table') + '</div>' +
      V.seg('set-theme', [['light', 'בהיר'], ['dark', 'כהה'], ['system', 'לפי הטלפון']], st.theme, 'מראה');
    h += '<span class="section-label">גיבוי</span><div class="card list">' +
      V.navRow('export-backup', 'upload', 'גיבוי לקובץ', 'כל הסימונים וההערות' + (st.lastBackup ? ' · גיבוי אחרון: ' + DF.dayLabel(st.lastBackup) : '')) +
      V.navRow('import-backup', 'download', 'שחזור מגיבוי', 'בטלפון חדש, או כדי להחזיר נתונים') +
      V.sw('backupRemind', 'תזכורת לגבות כל שבוע', 'הודעה קטנה במסך הבית', st.backupRemind, 'clock') + '</div>';
    h += '<span class="section-label">כללי</span><div class="card list">' +
      V.navRow('open-sheet', 'message', 'פנייה / הצעת ייעול', 'מה להוסיף? מה לשפר? הפנייה מגיעה ישירות למפתח', '', ' data-sheet="feedback"') +
      V.updateRow() +
      V.navRow('share-app', 'share', 'שיתוף האפליקציה', 'קישור לאתר, או הקובץ עצמו בבלוטות\' ובוואטסאפ') +
      V.navRow('open-site', 'external', 'אתר האפליקציה', 'הסבר על כל המסכים, והתקנה באייפון') + '</div>';
    h += '<div class="credit">' + DF.logo(44) + '<span class="n">דפדף · גרסה ' + esc(DF.VERSION.version) + (DF.VERSION.build && DF.VERSION.build !== 'dev' ? ' (בנייה ' + esc(DF.VERSION.build) + ')' : '') + '</span>' +
      '<span class="slogan">כל הש״ס בטבלה אחת</span><span class="by">פותח על ידי <b>Itzko</b></span><span class="by" dir="ltr">Developed by Itzko</span></div>';
    return h;
  };
  V.updateRow = () => {
    const U = DF.update;
    if (!DF.canSelfUpdate()) return '';
    if (U.info) return V.navRow('open-sheet', 'sparkle', 'יש גרסה חדשה: ' + U.info.version + ' (בנייה ' + U.info.build + ')', 'לחיצה לעדכון', '', ' data-sheet="update"');
    return V.navRow('check-update', 'refresh', U.state === 'checking' ? 'בודק…' : 'בדיקת עדכונים', 'אצלך גרסה ' + DF.VERSION.version + ' (בנייה ' + DF.VERSION.build + ')');
  };
})();
