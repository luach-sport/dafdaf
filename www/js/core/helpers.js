/* Small helpers: escaping, ids, timing and numbers. */
(function () {
  'use strict';
  const DF = window.DF;

  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  DF.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ESC[c]);
  DF.clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  DF.uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  DF.debounce = (fn, ms) => { let t; return function () { const a = arguments; clearTimeout(t); t = setTimeout(() => fn.apply(null, a), ms); }; };
  DF.sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  DF.isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(s || '').trim());
  DF.isObj = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
  DF.str = (v, n) => String(v == null ? '' : v).slice(0, n);
  DF.clip = (s, n) => String(s || '').replace(/\s+/g, ' ').trim().slice(0, n);
  DF.sum = (arr, f) => arr.reduce((t, x) => t + (f ? f(x) : x), 0);
  DF.fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, ',');
  DF.plural = (n, one, many) => (n === 1 ? one : DF.fmt(n) + ' ' + many);
  DF.pct = (a, b) => { const p = b ? (100 * a) / b : 0; return (p > 0 && p < 10 && a < b ? (Math.floor(p * 10) / 10 || 0.1) : Math.floor(p)) + '%'; };
  DF.hhmm = (h, m) => String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
})();
