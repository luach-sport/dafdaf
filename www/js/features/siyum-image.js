/* The siyum picture to share: drawn on the phone, 1080x1350. */
(function () {
  'use strict';
  const DF = window.DF;
  async function draw(x) {
    const m = DF.mas(x.id), c = document.createElement('canvas'), g = c.getContext('2d');
    c.width = 1080; c.height = 1350;
    try { await Promise.all([document.fonts.load('900 100px "Frank Ruhl Libre"', 'א'), document.fonts.load('700 100px "Frank Ruhl Libre"', 'א'), document.fonts.load('600 40px "IBM Plex Sans Hebrew"', 'א')]); } catch (e) { /* system font */ }
    g.fillStyle = '#123E94'; g.fillRect(0, 0, 1080, 1350);
    // Every daf of the masechta as a gold square.
    const box = 760, bh = 420, per = Math.ceil(Math.sqrt((m.n * box) / bh)), st = Math.min(box / per, bh / Math.ceil(m.n / per), 74), w = Math.min(per, m.n) * st, x0 = 540 + w / 2, rows = Math.ceil(m.n / per), y0 = 150 + (bh - rows * st) / 2;
    g.fillStyle = '#F0B429';
    for (let i = 0; i < m.n; i++) g.fillRect(x0 - ((i % per) + 1) * st + st * 0.1, y0 + Math.floor(i / per) * st, st * 0.8, st * 0.8);
    g.textAlign = 'center'; g.direction = 'rtl';
    const text = (s, y, font, col) => { g.font = font; g.fillStyle = col; g.fillText(s, 540, y, 960); };
    text('הדרן עלך', 720, '700 84px "Frank Ruhl Libre", serif', '#FFFFFF');
    text('מסכת ' + m.name, 880, '900 150px "Frank Ruhl Libre", serif', '#F0B429');
    text(m.n + ' דפים' + (x.round > 1 ? ' · סיום פעם ' + x.round : ''), 980, '600 46px "IBM Plex Sans Hebrew", sans-serif', '#FFFFFF');
    text(DF.hebDate(Date.now()), 1050, '400 42px "IBM Plex Sans Hebrew", sans-serif', '#DCE8FA');
    text('דפדף · כל הש״ס בטבלה אחת', 1265, '600 36px "IBM Plex Sans Hebrew", sans-serif', '#BBD3F5');
    return new Promise((r) => c.toBlob(r, 'image/png'));
  }
  DF.drawSiyum = draw;
  DF.shareSiyum = async (x) => {
    const blob = await draw(x), title = 'סיום מסכת ' + DF.mas(x.id).name;
    if (!DF.isNative()) { await DF.webShare({ files: [new File([blob], 'siyum.png', { type: 'image/png' })], title }); return; }
    const w = await DF.call('Filesystem', 'writeFile', { path: 'siyum.png', data: await DF.blobToBase64(blob), directory: 'CACHE' });
    if (!w || !w.uri) { DF.toast('לא הצלחתי להכין את התמונה'); return; }
    try { await DF.callRaw('Share', 'share', { title, files: [w.uri], dialogTitle: title }); } catch (e) { /* closed */ }
  };
})();
