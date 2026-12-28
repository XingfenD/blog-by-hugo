(function (Q) {
  'use strict';
  Q.mountDiagrams();
  document.getElementById('gdn-overview').innerHTML = Q.gdnOverview();
  document.getElementById('qsa-overview').innerHTML = Q.qsaOverview();
  Q.initGdnSequence();
  Q.initPopupStack();
  Q.initLayerGrid();
  Q.initEvolutionTimeline();
  Q.initTimelineLinks();
})(window.Qwen4Flow);
