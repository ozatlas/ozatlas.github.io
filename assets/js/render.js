/* =========================================================
   OzAtlas renderer — builds cards, lists, filters and related links
   from window.OZ (assets/js/content.js).
   A page asks for a block with:  <div data-render="NAME" data-id="..."></div>
   <body data-root="../">  = relative path from the page to the site root.
   ========================================================= */
(function () {
  var OZ = window.OZ || { analyses: [], tools: [], topics: {}, regions: {}, platforms: {} };
  var lang = (document.documentElement.lang || 'en').toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en';
  var root = document.body.getAttribute('data-root') || '';
  var pre = lang === 'zh' ? 'zh/' : '';

  var UI = {
    en: { tool: 'Tool', noResults: 'Nothing here yet.', all: 'All', topic: 'Topic', region: 'Region', platform: 'Platform',
          results: function (n) { return n + (n === 1 ? ' result' : ' results'); }, details: 'Details', download: 'Download',
          version: 'v', featured: 'Featured', soon: 'The first analyses are on the way — meanwhile, try the tools below.' },
    zh: { tool: '工具', noResults: '暂无内容。', all: '全部', topic: '主题', region: '地区', platform: '平台',
          results: function (n) { return '共 ' + n + ' 项'; }, details: '详情', download: '下载',
          version: 'v', featured: '精选', soon: '第一批分析正在准备中——可以先看看下面的工具。' }
  }[lang];

  function L(o) { return o ? (o[lang] || o.en || '') : ''; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function byDate(a, b) { return (b.date || '').localeCompare(a.date || ''); }
  function analysisUrl(id) { return root + pre + 'analysis/' + id + '/index.html'; }
  function toolUrl(id) { return root + pre + 'tools/' + id + '/index.html'; }
  function listUrl(hash) { return root + pre + 'analysis/index.html' + (hash || ''); }
  function cover(a) { return root + 'analysis/' + a.id + '/' + (a.cover || 'cover.svg'); }
  function fmtDate(d) {
    if (!d) return '';
    var p = d.split('-');
    if (lang === 'zh') return p[0] + ' 年 ' + (+p[1]) + ' 月 ' + (+p[2]) + ' 日';
    var m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][(+p[1]) - 1];
    return (+p[2]) + ' ' + m + ' ' + p[0];
  }
  function topicTag(t, link) {
    var label = esc(L(OZ.topics[t]) || t);
    return link ? '<a class="tag" href="' + listUrl('#topic=' + t) + '">' + label + '</a>' : '<span class="tag">' + label + '</span>';
  }
  function regionTag(r, link) {
    var label = esc(L(OZ.regions[r]) || r);
    return link ? '<a class="tag amber" href="' + listUrl('#region=' + r) + '">' + label + '</a>' : '<span class="tag amber">' + label + '</span>';
  }
  function findTool(id) { return OZ.tools.filter(function (t) { return t.id === id; })[0]; }
  function findAnalysis(id) { return OZ.analyses.filter(function (a) { return a.id === id; })[0]; }

  function analysisCard(a, featured) {
    var hasTool = a.tools && a.tools.length ? '<span class="tag violet has-tool">⚙ ' + UI.tool + '</span>' : '';
    return '<a class="card reveal' + (featured ? ' card-featured' : '') + '" href="' + analysisUrl(a.id) + '">' +
      '<div class="thumb"><img src="' + cover(a) + '" alt="" loading="lazy"></div>' + hasTool +
      '<div class="tags">' + (a.topics || []).map(function (t) { return topicTag(t); }).join('') +
      (a.regions || []).map(function (r) { return regionTag(r); }).join('') + '</div>' +
      '<h3>' + esc(L(a.title)) + '</h3>' +
      '<p' + (featured ? ' class="finding"' : '') + '>' + esc(L(a.finding)) + '</p>' +
      '<div class="meta"><span>' + fmtDate(a.date) + '</span></div></a>';
  }
  function toolCard(t) {
    var icon = t.iconImg
      ? '<img class="tool-icon img" src="' + root + 'tools/' + t.id + '/' + t.iconImg + '" alt="">'
      : '<div class="tool-icon">' + esc(t.icon || t.id.slice(0, 2).toUpperCase()) + '</div>';
    return '<a class="card reveal" href="' + toolUrl(t.id) + '">' + icon +
      '<h3>' + esc(L(t.name)) + '</h3><p>' + esc(L(t.summary)) + '</p>' +
      '<div class="tags">' + (t.platforms || []).map(function (p) { return '<span class="tag violet">' + esc(L(OZ.platforms[p]) || p) + '</span>'; }).join('') + '</div>' +
      '<div class="meta"><span>' + UI.version + esc(t.version || '') + '</span><span>' + fmtDate(t.date) + '</span></div></a>';
  }
  function grid(html) { return html ? '<div class="grid">' + html + '</div>' : '<div class="empty">' + UI.noResults + '</div>'; }
  function hideOptional(el) { var box = el.closest('[data-optional]'); if (box) box.style.display = 'none'; }

  var R = {
    featured: function (el) {
      var list = OZ.analyses.filter(function (a) { return a.featured; }).sort(byDate);
      if (!list.length) list = OZ.analyses.slice().sort(byDate);
      list = list.slice(0, 3);
      if (!list.length) { el.innerHTML = '<div class="empty">' + UI.soon + '</div>'; return; }
      el.innerHTML = grid(list.map(function (a, i) { return analysisCard(a, i === 0); }).join(''));
    },
    latest: function (el) {
      var n = +(el.getAttribute('data-limit') || 3);
      var list = OZ.analyses.slice().sort(byDate);
      if (el.hasAttribute('data-exclude-featured')) list = list.filter(function (a) { return !a.featured; });
      list = list.slice(0, n);
      if (!list.length && el.closest('[data-optional]')) return hideOptional(el);
      el.innerHTML = grid(list.map(function (a) { return analysisCard(a); }).join(''));
    },
    'tools-home': function (el) {
      var n = +(el.getAttribute('data-limit') || 3);
      el.innerHTML = grid(OZ.tools.slice().sort(byDate).slice(0, n).map(toolCard).join(''));
    },
    stats: function (el) {
      var regions = {};
      OZ.analyses.forEach(function (a) { (a.regions || []).forEach(function (r) { regions[r] = 1; }); });
      var v = { analyses: OZ.analyses.length, tools: OZ.tools.length, regions: Object.keys(regions).length, topics: Object.keys(OZ.topics).length };
      el.querySelectorAll('[data-stat]').forEach(function (s) { s.textContent = v[s.getAttribute('data-stat')]; });
    },
    topics: function (el) {
      el.innerHTML = '<div class="chips">' + Object.keys(OZ.topics).map(function (t) {
        var n = OZ.analyses.filter(function (a) { return (a.topics || []).indexOf(t) > -1; }).length;
        return '<a class="chip" href="' + listUrl('#topic=' + t) + '">' + esc(L(OZ.topics[t])) + '<span class="n">' + n + '</span></a>';
      }).join('') + '</div>';
    },
    'analysis-list': function (el) {
      function options(dict) {
        return '<option value="">' + UI.all + '</option>' + Object.keys(dict)
          .map(function (k) { return '<option value="' + k + '">' + esc(L(dict[k])) + '</option>'; }).join('');
      }
      el.innerHTML = '<div class="filters"><label for="f-topic">' + UI.topic + '</label><select id="f-topic">' + options(OZ.topics) + '</select>' +
        '<label for="f-region">' + UI.region + '</label><select id="f-region">' + options(OZ.regions) + '</select>' +
        '<span class="count"></span></div><div class="list"></div>';
      var ft = el.querySelector('#f-topic'), fr = el.querySelector('#f-region');
      function readHash() {
        var h = {}; location.hash.replace(/^#/, '').split('&').forEach(function (kv) { var p = kv.split('='); if (p[0]) h[p[0]] = decodeURIComponent(p[1] || ''); });
        ft.value = OZ.topics[h.topic] ? h.topic : ''; fr.value = OZ.regions[h.region] ? h.region : '';
      }
      function draw() {
        var list = OZ.analyses.filter(function (a) {
          return (!ft.value || (a.topics || []).indexOf(ft.value) > -1) && (!fr.value || (a.regions || []).indexOf(fr.value) > -1);
        }).sort(byDate);
        el.querySelector('.count').textContent = UI.results(list.length);
        el.querySelector('.list').innerHTML = grid(list.map(function (a) { return analysisCard(a); }).join(''));
        if (window.ozReveal) window.ozReveal();
      }
      function update() {
        var parts = []; if (ft.value) parts.push('topic=' + ft.value); if (fr.value) parts.push('region=' + fr.value);
        try { history.replaceState(null, '', parts.length ? '#' + parts.join('&') : location.pathname); } catch (e) { /* file:// in some browsers */ }
        draw();
      }
      ft.addEventListener('change', update); fr.addEventListener('change', update);
      window.addEventListener('hashchange', function () { readHash(); draw(); });
      readHash(); draw();
    },
    'tools-list': function (el) {
      var used = {}; OZ.tools.forEach(function (t) { (t.platforms || []).forEach(function (p) { used[p] = 1; }); });
      el.innerHTML = '<div class="filters"><label for="f-plat">' + UI.platform + '</label><select id="f-plat"><option value="">' + UI.all + '</option>' +
        Object.keys(OZ.platforms).filter(function (p) { return used[p]; }).map(function (p) { return '<option value="' + p + '">' + esc(L(OZ.platforms[p])) + '</option>'; }).join('') +
        '</select><span class="count"></span></div><div class="list"></div>';
      var fp = el.querySelector('#f-plat');
      function draw() {
        var list = OZ.tools.filter(function (t) { return !fp.value || (t.platforms || []).indexOf(fp.value) > -1; }).sort(byDate);
        el.querySelector('.count').textContent = UI.results(list.length);
        el.querySelector('.list').innerHTML = grid(list.map(toolCard).join(''));
        if (window.ozReveal) window.ozReveal();
      }
      fp.addEventListener('change', draw); draw();
    },
    // On an analysis page: topic + region tags
    tags: function (el) {
      var a = findAnalysis(el.getAttribute('data-id')); if (!a) return;
      el.innerHTML = (a.topics || []).map(function (t) { return topicTag(t, true); }).join('') + (a.regions || []).map(function (r) { return regionTag(r, true); }).join('');
    },
    // On an analysis page: tools linked to it
    'related-tools': function (el) {
      var a = findAnalysis(el.getAttribute('data-id'));
      var list = a && a.tools ? a.tools.map(findTool).filter(Boolean) : [];
      if (!list.length) return hideOptional(el);
      el.innerHTML = grid(list.map(toolCard).join(''));
    },
    // On an analysis page: other analyses sharing a topic
    'related-analyses': function (el) {
      var a = findAnalysis(el.getAttribute('data-id')); if (!a) return hideOptional(el);
      var list = OZ.analyses.filter(function (b) {
        return b.id !== a.id && (b.topics || []).some(function (t) { return (a.topics || []).indexOf(t) > -1; });
      }).sort(byDate).slice(0, 3);
      if (!list.length) return hideOptional(el);
      el.innerHTML = grid(list.map(function (b) { return analysisCard(b); }).join(''));
    },
    // On a tool page: analyses that use this tool
    'tool-analyses': function (el) {
      var id = el.getAttribute('data-id');
      var list = OZ.analyses.filter(function (a) { return (a.tools || []).indexOf(id) > -1; }).sort(byDate);
      if (!list.length) return hideOptional(el);
      el.innerHTML = grid(list.map(function (a) { return analysisCard(a); }).join(''));
    },
    // On a tool page: download box values
    'tool-meta': function (el) {
      var t = findTool(el.getAttribute('data-id')); if (!t) return;
      el.querySelectorAll('[data-field]').forEach(function (f) {
        var k = f.getAttribute('data-field');
        if (k === 'version') f.textContent = t.version || '';
        else if (k === 'date') f.textContent = fmtDate(t.date);
        else if (k === 'platforms') f.textContent = (t.platforms || []).map(function (p) { return L(OZ.platforms[p]) || p; }).join(' · ');
        else if (k === 'download') f.setAttribute('href', t.download || '#');
      });
    }
  };

  document.querySelectorAll('[data-render]').forEach(function (el) {
    var fn = R[el.getAttribute('data-render')];
    if (fn) fn(el);
  });
})();
