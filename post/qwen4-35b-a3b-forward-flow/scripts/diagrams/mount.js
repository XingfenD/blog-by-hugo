(function (Q) {
  'use strict';
  Q.mountDiagrams = function () {
    document.querySelectorAll('[data-diagram]').forEach(function (mount) {
      const html = Q.diagrams.figures[mount.dataset.diagram];
      if (typeof html !== 'string') return;
      const tpl = document.createElement('template');
      tpl.innerHTML = html;
      mount.replaceWith(tpl.content);
    });
  };
})(window.Qwen4Flow);
