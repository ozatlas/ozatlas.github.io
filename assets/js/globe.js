/* =========================================================
   OzAtlas home-page globe — study areas on a slowly swaying 3D globe.
   <div class="globe" data-globe></div>  (inside the home hero panel)
   Study areas and counts come from window.OZ (studyAreas + research[].area).
   Land outline: Natural Earth 1:110m via world-atlas (public domain), loaded from jsDelivr.
   Study-area outlines below are SIMPLIFIED (schematic), not survey boundaries.
   If the libraries cannot load, the globe block is hidden and the rest of the panel stays.
   ========================================================= */
(function () {
  var host = document.querySelector('[data-globe]');
  if (!host) return;
  var OZ = window.OZ || {}, AREAS = OZ.studyAreas || {}, RESEARCH = OZ.research || [];
  var lang = (document.documentElement.lang || 'en').toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en';
  var root = document.body.getAttribute('data-root') || '';
  var pre = lang === 'zh' ? 'zh/' : '';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CDN = 'https://cdn.jsdelivr.net/npm/';

  var T = {
    en: { types: { paper: ['journal article', 'journal articles'], software: ['research software', 'research software'], code: ['code repository', 'code repositories'] },
          hint: 'Drag to turn · click a highlighted area', aria: 'Globe showing the study areas', schematic: 'Outlines simplified',
          from: 'Sydney', label: { qtp: 'Qinghai–Tibet Plateau', nsw: 'NSW', qld: 'Queensland', chengdu: 'Chengdu' } },
    zh: { types: { paper: ['篇期刊论文', '篇期刊论文'], software: ['项研究软件', '项研究软件'], code: ['个代码库', '个代码库'] },
          hint: '拖动旋转 · 点击高亮区域查看研究', aria: '显示研究区的地球', schematic: '区域轮廓为示意',
          from: '悉尼', label: { qtp: '青藏高原', nsw: '新南威尔士', qld: '昆士兰', chengdu: '成都' } }
  }[lang];

  /* simplified outlines, [lon, lat] */
  var SHAPES = {
    qtp: [[73.5, 38.5], [75, 39.5], [78, 36.2], [80, 36.3], [84, 36.3], [88, 37], [90.5, 38.5], [93.5, 38.8], [96.5, 39.2], [99, 38.6],
          [101.5, 37.8], [103, 36.7], [104.5, 35], [103.5, 33], [102.8, 31], [102, 28.5], [100.8, 26.5], [99, 26.3], [97.5, 27.6], [95, 28.8],
          [92, 27.8], [88.5, 27.5], [85, 28.2], [82, 29.6], [80, 30.3], [79, 32], [77, 34.5], [74, 35.8]],
    nsw: [[141, -29], [148.9, -29], [150, -28.6], [151.5, -28.9], [152.5, -28.3], [153.55, -28.17], [153.6, -28.8], [153.1, -30.3], [152.5, -32.4],
          [151.3, -33.6], [150.8, -34.6], [150.1, -36.3], [149.98, -37.5], [148.2, -36.8], [147, -36.1], [144.9, -36], [143.3, -35.3], [142, -34.4], [141, -34.1]],
    qld: [[138, -16.4], [139.2, -17.3], [140, -17.7], [140.8, -17.4], [141.5, -15], [141.6, -13.5], [142, -12], [142.5, -10.7], [142.8, -11], [143.5, -12.8],
          [143.8, -14], [144.6, -14.3], [145.3, -14.9], [145.4, -16], [146, -17.5], [146.8, -19.2], [148.7, -20.3], [149.5, -21.5], [150.8, -22.5],
          [151.8, -24], [153.2, -25], [153.4, -27.3], [153.55, -28.17], [152.5, -28.3], [151.5, -28.9], [150, -28.6], [148.9, -29], [141, -29], [141, -26], [138, -26]]
  };
  var CIRCLES = { chengdu: 1 };   // city-scale areas: a small circle (degrees) around FOCUS
  var FOCUS = { qtp: [96.5, 34.3], nsw: [151.21, -33.87], qld: [145, -22.5], chengdu: [104.07, 30.67] };   // Three-River Source, Sydney, central QLD, Chengdu
  var COLOR = { qtp: '#38d0ff', nsw: '#8b7cff', qld: '#ffc940', chengdu: '#ff8fa3' };
  var CENTER = [122, 2], SWAY = 16;   // view centred between the plateau and eastern Australia

  function load(src) {
    return new Promise(function (ok, fail) {
      var s = document.createElement('script'); s.src = src; s.async = true; s.onload = ok; s.onerror = fail; document.head.appendChild(s);
    });
  }
  function giveUp() { host.hidden = true; var lg = document.querySelector('[data-globe-legend]'); if (lg) lg.hidden = true; }

  var keys = Object.keys(SHAPES).concat(Object.keys(CIRCLES)).filter(function (k) { return AREAS[k]; });
  function items(k) { return RESEARCH.filter(function (r) { return r.area === k; }); }
  function countText(k) {
    var n = { paper: 0, software: 0, code: 0 };
    items(k).forEach(function (r) { if (n[r.type] != null) n[r.type]++; });
    return ['paper', 'software', 'code'].filter(function (t) { return n[t]; }).map(function (t) {
      return n[t] + ' ' + T.types[t][n[t] === 1 ? 0 : 1];
    }).join(' · ');
  }
  function areaUrl(k) { return root + pre + 'analysis/index.html#area=' + k; }
  function name(k) { return AREAS[k] ? (AREAS[k][lang] || AREAS[k].en) : k; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* legend: real links, so the areas are reachable without the globe (keyboard, screen readers, no JS libraries) */
  var legend = document.querySelector('[data-globe-legend]');
  if (legend) {
    legend.innerHTML = keys.map(function (k) {
      return '<a href="' + areaUrl(k) + '" data-area="' + k + '"><i style="background:' + COLOR[k] + '"></i>' + esc(name(k)) +
        '<span class="n">' + items(k).length + '</span></a>';
    }).join('');
  }

  load(CDN + 'd3-array@3/dist/d3-array.min.js')
    .then(function () { return load(CDN + 'd3-geo@3/dist/d3-geo.min.js'); })
    .then(function () { return load(CDN + 'topojson-client@3/dist/topojson-client.min.js'); })
    .then(function () { return fetch(CDN + 'world-atlas@2/land-110m.json'); })
    .then(function (r) { if (!r.ok) throw new Error('land'); return r.json(); })
    .then(draw)
    .catch(giveUp);

  function draw(world) {
    var d3 = window.d3, land = window.topojson.feature(world, world.objects.land);
    var W = 500, R = 236, NS = 'http://www.w3.org/2000/svg';
    var proj = d3.geoOrthographic().scale(R).translate([W / 2, W / 2]).clipAngle(90).precision(0.5);
    var path = d3.geoPath(proj), grat = d3.geoGraticule10();

    function poly(k) {
      if (CIRCLES[k]) return { type: 'Feature', geometry: d3.geoCircle().center(FOCUS[k]).radius(CIRCLES[k]).precision(10)() };
      var ring = SHAPES[k].concat([SHAPES[k][0]]);
      var f = { type: 'Feature', geometry: { type: 'Polygon', coordinates: [ring] } };
      if (d3.geoArea(f) > 2 * Math.PI) f.geometry.coordinates = [ring.slice().reverse()];   // d3 needs clockwise rings
      return f;
    }
    var feats = {}; keys.forEach(function (k) { feats[k] = poly(k); });
    var arc = { type: 'LineString', coordinates: [FOCUS.qtp, FOCUS.nsw] };

    function el(tag, attrs, parent) {
      var e = document.createElementNS(NS, tag);
      for (var a in attrs) e.setAttribute(a, attrs[a]);
      if (parent) parent.appendChild(e); return e;
    }
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + W, role: 'img', 'aria-label': T.aria + ': ' + keys.map(name).join(', ') });
    var defs = el('defs', {}, svg);
    var g1 = el('radialGradient', { id: 'gl-ocean', cx: '38%', cy: '32%', r: '75%' }, defs);
    el('stop', { offset: '0', 'stop-color': '#16233a' }, g1); el('stop', { offset: '1', 'stop-color': '#070b14' }, g1);
    var g2 = el('radialGradient', { id: 'gl-halo', cx: '50%', cy: '50%', r: '50%' }, defs);
    el('stop', { offset: '.86', 'stop-color': 'rgba(56,208,255,0)' }, g2); el('stop', { offset: '.93', 'stop-color': 'rgba(56,208,255,.16)' }, g2);
    el('stop', { offset: '1', 'stop-color': 'rgba(56,208,255,0)' }, g2);

    el('circle', { cx: W / 2, cy: W / 2, r: R + 18, fill: 'url(#gl-halo)' }, svg);
    el('circle', { cx: W / 2, cy: W / 2, r: R, fill: 'url(#gl-ocean)', stroke: 'rgba(56,208,255,.35)', 'stroke-width': 1 }, svg);
    var pGrat = el('path', { class: 'gl-grat' }, svg);
    var pLand = el('path', { class: 'gl-land' }, svg);
    var pAreas = {}, gAreas = el('g', {}, svg);
    keys.forEach(function (k) {
      var a = el('a', { href: areaUrl(k), class: 'gl-area', 'data-area': k }, gAreas);
      el('title', {}, a).textContent = name(k) + ' — ' + countText(k);
      pAreas[k] = el('path', { fill: COLOR[k], stroke: COLOR[k] }, a);
    });
    var pArc = el('path', { class: 'gl-arc' }, svg);
    var dots = {}, labels = {};
    keys.forEach(function (k) {
      var g = el('g', { class: 'gl-dot' }, svg);
      el('circle', { r: 9, fill: COLOR[k], class: 'pulse' }, g);
      el('circle', { r: 3.2, fill: '#fff' }, g);
      dots[k] = g;
      labels[k] = el('text', { class: 'gl-label', 'text-anchor': 'start' }, svg);
      labels[k].textContent = T.label[k] || name(k);
    });
    host.appendChild(svg);
    var tip = document.createElement('div'); tip.className = 'globe-tip'; tip.hidden = true; host.appendChild(tip);
    var hint = document.createElement('div'); hint.className = 'globe-hint'; hint.textContent = T.hint + ' · ' + T.schematic; host.appendChild(hint);
    host.classList.add('ready');

    /* rotation: gentle sway around CENTER, plus whatever the visitor drags */
    var off = [0, 0], t0 = performance.now(), swayT = 0, dragging = null, lastMove = 0, visible = true, raf = 0;
    var labelW = {}, LABEL_POS = { qtp: [0, -16], nsw: [14, 4], qld: [10, -10], chengdu: [12, 12] }, ANCHOR = { qtp: 'middle', nsw: 'start', qld: 'start', chengdu: 'start' };

    function render() {
      var lon = CENTER[0] + off[0] + (reduce ? 0 : SWAY * Math.sin(swayT / 18000 * Math.PI * 2));
      var lat = Math.max(-60, Math.min(60, CENTER[1] + off[1]));
      proj.rotate([-lon, -lat]);
      var c = [lon, lat];
      pGrat.setAttribute('d', path(grat) || '');
      pLand.setAttribute('d', path(land) || '');
      pArc.setAttribute('d', path(arc) || '');
      keys.forEach(function (k) {
        pAreas[k].setAttribute('d', path(feats[k]) || '');
        var ok = d3.geoDistance(FOCUS[k], c) < Math.PI / 2 - 0.12, p = proj(FOCUS[k]);
        dots[k].style.display = labels[k].style.display = ok ? '' : 'none';
        if (ok) {
          dots[k].setAttribute('transform', 'translate(' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + ')');
          // keep each label inside the globe's box: work out its left edge, clamp it, then draw from there
          var tw = labelW[k] || (labelW[k] = labels[k].getComputedTextLength() || 0), x = p[0] + LABEL_POS[k][0];
          var left = ANCHOR[k] === 'middle' ? x - tw / 2 : ANCHOR[k] === 'end' ? x - tw : x;
          left = Math.max(6, Math.min(W - 6 - tw, left));
          labels[k].setAttribute('x', left.toFixed(1)); labels[k].setAttribute('y', (p[1] + LABEL_POS[k][1]).toFixed(1));
        }
      });
    }
    function tick(now) {
      raf = 0;
      if (!dragging) {
        swayT += Math.min(50, now - t0);
        if (now - lastMove > 4000) { off[0] *= 0.985; off[1] *= 0.985; }   // drift back to the home view after a drag
      }
      t0 = now; render();
      if (visible && !reduce) raf = requestAnimationFrame(tick);
    }
    render();
    if (!reduce) raf = requestAnimationFrame(tick);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        visible = es[0].isIntersecting;
        if (visible && !raf && !reduce) { t0 = performance.now(); raf = requestAnimationFrame(tick); }
      }).observe(host);
    }

    /* drag to turn (mouse, pen, touch); a short click still follows the area link */
    var moved = false;
    svg.addEventListener('pointerdown', function (e) {
      dragging = { x: e.clientX, y: e.clientY, o: off.slice() }; moved = false;
    });
    window.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var k = 180 / (Math.PI * R) * (W / svg.getBoundingClientRect().width);
      var dx = e.clientX - dragging.x, dy = e.clientY - dragging.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
      off[0] = dragging.o[0] - dx * k; off[1] = dragging.o[1] + dy * k;
      lastMove = performance.now();
      if (reduce) render();
    });
    function endDrag() { if (dragging) { dragging = null; lastMove = performance.now(); } }
    window.addEventListener('pointerup', endDrag); window.addEventListener('pointercancel', endDrag);   // pointercancel: a vertical swipe on a phone scrolls the page
    svg.addEventListener('click', function (e) { if (moved) { e.preventDefault(); moved = false; } }, true);

    /* hover: tooltip + highlight, shared with the legend */
    function show(k, x, y) {
      host.querySelectorAll('.gl-area').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-area') === k); });
      if (legend) legend.querySelectorAll('a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-area') === k); });
      if (k == null) { tip.hidden = true; return; }
      var note = AREAS[k].note ? (AREAS[k].note[lang] || AREAS[k].note.en) : '';
      tip.innerHTML = '<b>' + esc(name(k)) + '</b><span>' + esc(countText(k)) + '</span>' + (note ? '<em>' + esc(note) + '</em>' : '');
      tip.hidden = false;
      if (x != null) {
        var r = host.getBoundingClientRect();
        tip.style.left = Math.min(r.width - 10, Math.max(10, x - r.left)) + 'px';
        tip.style.top = (y - r.top) + 'px';
      }
    }
    gAreas.addEventListener('pointermove', function (e) {
      var a = e.target.closest('.gl-area'); if (a && !dragging) show(a.getAttribute('data-area'), e.clientX, e.clientY);
    });
    gAreas.addEventListener('pointerleave', function () { show(null); });
    if (legend) legend.querySelectorAll('a').forEach(function (a) {
      var k = a.getAttribute('data-area');
      function on() {
        var s = svg.getBoundingClientRect(), p = proj(FOCUS[k]), f = s.width / W;
        show(k, s.left + p[0] * f, s.top + p[1] * f - 14);
      }
      a.addEventListener('mouseenter', on); a.addEventListener('focus', on);
      a.addEventListener('mouseleave', function () { show(null); }); a.addEventListener('blur', function () { show(null); });
    });
  }
})();
