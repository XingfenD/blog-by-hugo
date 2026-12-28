(function (Q) {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';

  function el(tag, attrs) {
    var node = document.createElementNS(SVG_NS, tag);
    for (var k in attrs) {
      if (Object.prototype.hasOwnProperty.call(attrs, k)) {
        node.setAttribute(k, attrs[k]);
      }
    }
    return node;
  }

  function roundedBusPath(points, r) {
    var d = 'M ' + points[0][0].toFixed(1) + ' ' + points[0][1].toFixed(1);
    for (var i = 1; i < points.length - 1; i++) {
      var p0 = points[i - 1];
      var p1 = points[i];
      var p2 = points[i + 1];
      var dx1 = p1[0] - p0[0];
      var dy1 = p1[1] - p0[1];
      var len1 = Math.hypot(dx1, dy1);
      var dx2 = p2[0] - p1[0];
      var dy2 = p2[1] - p1[1];
      var len2 = Math.hypot(dx2, dy2);
      var rad = Math.min(r, len1 / 2, len2 / 2);
      if (rad < 0.5) {
        d += ' L ' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1);
        continue;
      }
      var ax = p1[0] - (dx1 / len1) * rad;
      var ay = p1[1] - (dy1 / len1) * rad;
      var bx = p1[0] + (dx2 / len2) * rad;
      var by = p1[1] + (dy2 / len2) * rad;
      d += ' L ' + ax.toFixed(1) + ' ' + ay.toFixed(1);
      d += ' Q ' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) + ' ' + bx.toFixed(1) + ' ' + by.toFixed(1);
    }
    var last = points[points.length - 1];
    d += ' L ' + last[0].toFixed(1) + ' ' + last[1].toFixed(1);
    return d;
  }

  function formatGap(ms) {
    var days = Math.round(ms / 86400000);
    if (days >= 45) {
      return '约 ' + Math.round(days / 30) + ' 个月后';
    }
    return '约 ' + days + ' 天后';
  }

  Q.initTimelineLinks = function () {
    var wrap = document.querySelector('.tl-wrap');
    var list = wrap ? wrap.querySelector('.tl-list') : null;
    var svg = document.getElementById('tlArrows');
    if (!wrap || !list || !svg) return;

    var activeTarget = null;
    var currentMode = list.getAttribute('data-mode') || 'created';

    function updateDirectionLabels() {
      var allItems = Array.prototype.slice.call(list.querySelectorAll('li.tl-item'));
      var indexMap = Object.create(null);
      allItems.forEach(function (li, idx) {
        if (li.id) indexMap[li.id] = idx;
      });
      allItems.forEach(function (li, idx) {
        var btn = li.querySelector('.tl-target[data-target]');
        if (!btn) return;
        var tid = btn.getAttribute('data-target');
        var tIdx = indexMap[tid];
        if (typeof tIdx !== 'number') return;
        var label = btn.getAttribute('data-label') || btn.textContent.replace(/^[↑↓]\s*/, '');
        btn.setAttribute('data-label', label);
        var arrow = tIdx < idx ? '↑ ' : '↓ ';
        btn.textContent = arrow + label;
      });
    }

    function applyMode(mode) {
      currentMode = 'created';
      list.setAttribute('data-mode', currentMode);

      var items = Array.prototype.slice.call(list.querySelectorAll('li.tl-item'));
      var oldGaps = list.querySelectorAll('li.tl-gap');
      oldGaps.forEach(function (g) { g.parentNode.removeChild(g); });

      var sortAttr = currentMode === 'created' ? 'data-sort-created' : 'data-sort-merged';
      var dateAttr = currentMode === 'created' ? 'data-date-created' : 'data-date-merged';

      items.sort(function (a, b) {
        var ta = Date.parse(a.getAttribute(sortAttr) || '') || 0;
        var tb = Date.parse(b.getAttribute(sortAttr) || '') || 0;
        if (ta !== tb) return ta - tb;
        var oa = parseInt(a.getAttribute('data-order') || '0', 10);
        var ob = parseInt(b.getAttribute('data-order') || '0', 10);
        return oa - ob;
      });

      var frag = document.createDocumentFragment();
      var prevTime = null;
      items.forEach(function (item) {
        var t = Date.parse(item.getAttribute(sortAttr) || '');
        if (prevTime !== null && !isNaN(t) && (t - prevTime) >= 35 * 86400000) {
          var gap = document.createElement('li');
          gap.className = 'tl-gap';
          var span = document.createElement('span');
          span.textContent = formatGap(t - prevTime);
          gap.appendChild(span);
          frag.appendChild(gap);
        }
        var dVal = item.getAttribute(dateAttr);
        if (dVal && item.classList.contains('is-vllm')) {
          var dEl = item.querySelector('.tl-date');
          if (dEl) dEl.textContent = dVal;
        }
        frag.appendChild(item);
        if (!isNaN(t)) prevTime = t;
      });
      list.appendChild(frag);

      updateDirectionLabels();
      draw();
    }

    function draw() {
      var wrapRect = wrap.getBoundingClientRect();
      var width = wrap.clientWidth;
      var height = wrap.scrollHeight;
      if (width <= 0 || height <= 0 || getComputedStyle(svg).display === 'none') {
        svg.innerHTML = '';
        return;
      }

      svg.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
      svg.setAttribute('width', width);
      svg.setAttribute('height', height);

      while (svg.firstChild) svg.removeChild(svg.firstChild);

      var defs = el('defs', {});
      var marker = el('marker', {
        id: 'tlArrowHead',
        viewBox: '0 0 8 8',
        refX: '6.8',
        refY: '4',
        markerWidth: '6.5',
        markerHeight: '6.5',
        orient: 'auto'
      });
      marker.appendChild(el('path', {
        d: 'M 0 1 L 7 4 L 0 7 Z',
        fill: 'currentColor'
      }));
      defs.appendChild(marker);
      svg.appendChild(defs);

      var items = wrap.querySelectorAll('li.tl-item.is-vllm[data-target]');
      var groups = Object.create(null);
      var order = [];

      items.forEach(function (item) {
        var tid = item.getAttribute('data-target');
        if (!tid) return;
        if (!groups[tid]) {
          groups[tid] = [];
          order.push(tid);
        }
        groups[tid].push(item);
      });

      order.forEach(function (tid) {
        var targetItem = document.getElementById(tid);
        if (!targetItem) return;
        var targetNode = targetItem.querySelector('.tl-node');
        if (!targetNode) return;

        var tnRect = targetNode.getBoundingClientRect();
        var targetCenterX = tnRect.left - wrapRect.left + tnRect.width / 2;
        var targetCenterY = tnRect.top - wrapRect.top + tnRect.height / 2;
        var targetLeftEdge = tnRect.left - wrapRect.left - 3;
        var busX = targetCenterX - 20;

        var g = el('g', {
          'class': 'tl-arrow-group' + (activeTarget === tid ? ' is-active' : ''),
          'data-target': tid
        });

        var sources = groups[tid];
        var ys = [targetCenterY];

        sources.forEach(function (srcItem) {
          var badge = srcItem.querySelector('.tl-target');
          var anchor = badge || srcItem.querySelector('.tl-date') || srcItem;
          var aRect = anchor.getBoundingClientRect();
          var startX = aRect.right - wrapRect.left + 4;
          var startY = aRect.top - wrapRect.top + aRect.height / 2;
          ys.push(startY);

          if (startX < busX - 2) {
            var dBranch = roundedBusPath([
              [startX, startY],
              [busX, startY]
            ], 4);
            g.appendChild(el('path', {
              d: dBranch,
              'class': 'tl-arrow-line'
            }));
          }
          g.appendChild(el('circle', {
            cx: startX.toFixed(1),
            cy: startY.toFixed(1),
            r: '2.1',
            'class': 'tl-arrow-dot'
          }));
        });

        var minY = Math.min.apply(null, ys);
        var maxY = Math.max.apply(null, ys);

        if (maxY - minY > 1) {
          g.appendChild(el('path', {
            d: 'M ' + busX.toFixed(1) + ' ' + minY.toFixed(1) + ' L ' + busX.toFixed(1) + ' ' + maxY.toFixed(1),
            'class': 'tl-arrow-line'
          }));
        }

        var dHead = 'M ' + busX.toFixed(1) + ' ' + targetCenterY.toFixed(1) +
                    ' L ' + targetLeftEdge.toFixed(1) + ' ' + targetCenterY.toFixed(1);
        g.appendChild(el('path', {
          d: dHead,
          'class': 'tl-arrow-line is-head',
          'marker-end': 'url(#tlArrowHead)'
        }));

        svg.appendChild(g);
      });
    }

    function setActive(tid) {
      activeTarget = tid;
      var groups = svg.querySelectorAll('.tl-arrow-group');
      groups.forEach(function (g) {
        g.classList.toggle('is-active', g.getAttribute('data-target') === tid);
      });
    }

    wrap.querySelectorAll('.tl-target[data-target]').forEach(function (btn) {
      var tid = btn.getAttribute('data-target');
      btn.addEventListener('mouseenter', function () { setActive(tid); });
      btn.addEventListener('mouseleave', function () { setActive(null); });
      btn.addEventListener('focus', function () { setActive(tid); });
      btn.addEventListener('blur', function () { setActive(null); });
      btn.addEventListener('click', function () {
        var target = document.getElementById(tid);
        if (!target) return;
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        var card = target.querySelector('.tl-card');
        if (card) {
          card.classList.remove('is-flash');
          void card.offsetWidth;
          card.classList.add('is-flash');
        }
      });
    });

    var tabs = document.querySelectorAll('.tl-mode-tab[data-tl-mode]');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var mode = tab.getAttribute('data-tl-mode');
        tabs.forEach(function (t) {
          var isSel = t === tab;
          t.classList.toggle('is-active', isSel);
          t.setAttribute('aria-selected', isSel ? 'true' : 'false');
        });
        applyMode(mode);
      });
    });

    // Save initial deterministic order for tie-breaking
    list.querySelectorAll('li.tl-item').forEach(function (li, idx) {
      if (!li.hasAttribute('data-order')) li.setAttribute('data-order', String(idx));
    });

    updateDirectionLabels();
    draw();
    window.addEventListener('resize', draw);
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(draw);
      ro.observe(wrap);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(draw);
    }
  };
})(window.Qwen4Flow);
