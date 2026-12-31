/* Drawing the current screen: a tab (home, shas, notes, stats, settings) or a masechta on top of them. */
(function () {
  'use strict';
  const DF = window.DF;
  const ui = DF.ui;

  const scrollKey = () => { const v = DF.view(); return v ? v.name + (v.id || '') : 'tab-' + ui.tab; };

  function screenHtml() {
    const V = DF.views, v = DF.view();
    if (v && v.name === 'masechet') return V.masechet(v.id);
    if (ui.tab === 'shas') return V.shas();
    if (ui.tab === 'notes') return V.notes();
    if (ui.tab === 'stats') return V.stats();
    if (ui.tab === 'settings') return V.settings();
    return V.home();
  }

  // keepScroll: true = stay where you are, 'restore' = back to where this screen was left, else top.
  DF.render = (keepScroll) => {
    const main = DF.$('#screen');
    const v = DF.view();
    const prevKey = main.dataset.key;
    if (prevKey) ui.scroll[prevKey] = window.scrollY;
    document.body.classList.toggle('no-tabs', !!v);
    main.classList.toggle('pushed', !!v);
    main.innerHTML = screenHtml();
    const key = scrollKey();
    main.dataset.key = key;
    document.querySelectorAll('#tabs button[data-tab]').forEach((b) => {
      if (b.getAttribute('data-tab') === ui.tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    if (keepScroll === true && prevKey === key) window.scrollTo(0, ui.scroll[key] || 0);
    else if (keepScroll === 'restore') window.scrollTo(0, ui.scroll[key] || 0);
    else window.scrollTo(0, 0);
  };

  DF.rerenderAll = () => { if (ui.sheet) DF.renderSheet(); DF.render(true); };
  DF.pushView = (v) => { ui.scroll[scrollKey()] = window.scrollY; ui.stack.push(v); DF.render(); };
  DF.popView = () => { ui.stack.pop(); DF.render('restore'); };
  DF.part = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
})();
