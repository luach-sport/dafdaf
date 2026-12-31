/* App identity, version and where feedback messages go. */
(function () {
  'use strict';
  const DF = (window.DF = window.DF || {});

  DF.VERSION = window.DAFDAF_VERSION || { version: '1.0', build: 'dev' };
  DF.APP_ID = 'com.luachsport.dafdaf';
  DF.REPO = 'luach-sport/dafdaf';
  DF.SITE_URL = 'https://luach-sport.github.io/dafdaf/';
  // Feedback goes to the developer's own Google Apps Script (shared with MyCar and the other apps), which
  // e-mails only the developer and says which app the message came from. No e-mail address ships in the app.
  DF.FEEDBACK_URL = 'https://script.google.com/macros/s/AKfycbwuxeoRQSIFoCfTrJqJ_QUeF1JANm0H4PY5Mc00Ns8hBm9K8lvJ2S5hBYQOVtA3lZX1lw/exec';
  DF.FEEDBACK_KEY = 'mc_9-ATPT_LPmYj188PGtCksaLh';
  DF.FEEDBACK_APP = 'dafdaf';
})();
