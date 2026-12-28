(function (global) {
  'use strict';
  var Q = global.Qwen4Flow = global.Qwen4Flow || { nodes: {}, concepts: {}, diagrams: { figures: {}, flows: {}, semantics: {} } };
  if (!Q.nodes) Q.nodes = {};
  if (!Q.concepts) Q.concepts = {};
  if (!Q.diagrams) Q.diagrams = {};
  if (!Q.diagrams.figures) Q.diagrams.figures = {};
  if (!Q.diagrams.flows) Q.diagrams.flows = {};
  if (!Q.diagrams.semantics) Q.diagrams.semantics = {};
  if (typeof Q.k !== 'function') {
    Q.k = function (id, label) {
      return `<button type="button" class="k-link" data-concept="${id}">${label}</button>`;
    };
  }
})(window);
