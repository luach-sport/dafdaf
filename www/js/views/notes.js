/* All the notes and points to study, with search. */
(function () {
  'use strict';
  const DF = window.DF;
  const { esc, icon } = DF;
  const V = DF.views;
  V.notesList = () => {
    const ui = DF.ui, list = DF.allNotes(ui.noteKind, ui.q);
    if (!list.length) {
      const any = Object.keys(DF.state.notes).length;
      return '<div class="card empty"><span class="tile big">' + icon('edit', 'lg') + '</span><b>' + (any ? 'לא נמצאו הערות' : 'עוד אין הערות') + '</b><span>' + (any ? 'אפשר לחפש מילה אחרת או מסכת אחרת.' : 'פותחים דף, וכותבים בו הערות או נקודות לעיון. הן יופיעו גם כאן.') + '</span></div>';
    }
    return '<div class="card list">' + list.map((n) => '<button type="button" class="row note" data-action="open-daf" data-id="' + n.id + '" data-d="' + n.daf + '"><span class="grow"><span class="t b">' + esc(DF.dafName(n.id, n.daf)) + '</span>' +
      (n.t.trim() && ui.noteKind !== 'q' ? '<span class="tx">' + esc(DF.clip(n.t, 220)) + '</span>' : '') +
      (n.q.trim() && ui.noteKind !== 't' ? '<span class="tx q"><em>לעיון</em> ' + esc(DF.clip(n.q, 220)) + '</span>' : '') + '</span><span class="chev">' + icon('chevL', 'sm') + '</span></button>').join('') + '</div>';
  };
  V.notes = () => V.head('הערות') +
    '<div class="input-wrap"><span class="lead">' + icon('search', 'sm') + '</span><input class="input" type="search" id="note-q" data-live="q" value="' + esc(DF.ui.q) + '" placeholder="חיפוש מילה או מסכת" aria-label="חיפוש בהערות"></div>' +
    V.seg('note-kind', [['all', 'הכל'], ['t', 'הערות'], ['q', 'נקודות לעיון']], DF.ui.noteKind, 'סוג') + '<div id="notes-list">' + V.notesList() + '</div>';
})();
