/* =========================================================
   OzAtlas renderer — builds cards, lists, filters and related links
   from window.OZ (assets/js/content.js).
   A page asks for a block with:  <div data-render="NAME" data-id="..."></div>
   <body data-root="../">  = relative path from the page to the site root.
   ========================================================= */
(function () {
  var OZ = window.OZ || { analyses: [], tools: [], topics: {}, regions: {}, platforms: {} };
  OZ.research = OZ.research || []; OZ.themes = OZ.themes || {}; OZ.studyAreas = OZ.studyAreas || {}; OZ.profile = OZ.profile || {};
  var lang = (document.documentElement.lang || 'en').toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en';
  var root = document.body.getAttribute('data-root') || '';
  var pre = lang === 'zh' ? 'zh/' : '';

  var UI = {
    en: { tool: 'Tool', noResults: 'Nothing here yet.', all: 'All', topic: 'Topic', region: 'Region', platform: 'Platform',
          results: function (n) { return n + (n === 1 ? ' result' : ' results'); }, details: 'Details', download: 'Download',
          email: 'Email', synced: { research: 'See the project list', courses: 'No courses have been published yet.' },
          library: { category: 'Category', full: 'Full episodes', short: 'Shorts', ep: function (n) { return 'Episode ' + n; }, page: 'Course page, handout and exercises', watch: 'Watch on YouTube', play: 'Play', from: 'Available from ', none: 'No video yet' },
          version: 'v', featured: 'Featured', soon: 'The first analyses are on the way — meanwhile, try the tools below.',
          supportNote: 'Free software · support is optional', supportBtn: 'Support on Ko-fi',
          thanks: 'Thanks for downloading — your download has started. The tool is free; if it helps you, you can buy me a coffee.',
          theme: 'Theme', type: 'Type', area: 'Study area', firstAuthor: 'First author', paperBtn: 'Paper', codeBtn: 'Code', archiveBtn: 'Archive (DOI)',
          types: { paper: 'Journal article', software: 'Research software', code: 'Code' } },
    zh: { tool: '工具', noResults: '暂无内容。', all: '全部', topic: '主题', region: '地区', platform: '平台',
          results: function (n) { return '共 ' + n + ' 项'; }, details: '详情', download: '下载',
          email: '邮箱', synced: { research: '查看项目列表', courses: '还没有已发布的课程。' },
          library: { category: '分类', full: '完整视频', short: 'Shorts 短视频', ep: function (n) { return '第 ' + n + ' 集'; }, page: '课程页、讲义和练习', watch: '在 YouTube 观看', play: '播放', from: '上线时间：', none: '还没有视频' },
          version: 'v', featured: '精选', soon: '第一批分析正在准备中——可以先看看下面的工具。',
          supportNote: '免费软件 · 自愿支持', supportBtn: '在 Ko-fi 支持',
          thanks: '感谢下载，下载已经开始。软件免费；如果它帮到你，可以请我喝杯咖啡。',
          theme: '方向', type: '类型', area: '研究区', firstAuthor: '第一作者', paperBtn: '论文', codeBtn: '代码', archiveBtn: '存档（DOI）',
          types: { paper: '期刊论文', software: '研究软件', code: '代码' } }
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
  function toolCardFull(t) {
    var icon = t.iconImg
      ? '<img class="tool-icon img" src="' + root + 'tools/' + t.id + '/' + t.iconImg + '" alt="">'
      : '<div class="tool-icon">' + esc(t.icon || t.id.slice(0, 2).toUpperCase()) + '</div>';
    var hl = t.highlights ? (t.highlights[lang] || t.highlights.en || []) : [];
    return '<div class="card tool-card-full reveal">' +
      '<div class="tool-card-head">' + icon + '<div><h3><a href="' + toolUrl(t.id) + '">' + esc(L(t.name)) + '</a></h3>' +
        '<div class="tags">' + (t.platforms || []).map(function (p) { return '<span class="tag violet">' + esc(L(OZ.platforms[p]) || p) + '</span>'; }).join('') + '</div></div></div>' +
      '<p>' + esc(L(t.summary)) + '</p>' +
      (hl.length ? '<ul class="highlights">' + hl.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul>' : '') +
      '<div class="tool-card-foot"><span class="meta">' + UI.version + esc(t.version || '') + ' · ' + fmtDate(t.date) + '</span>' +
        '<span class="actions" style="margin:0"><a class="btn btn-ghost btn-sm" href="' + toolUrl(t.id) + '">' + UI.details + ' →</a>' +
        (t.download ? '<a class="btn btn-primary btn-sm" href="' + t.download + '">' + UI.download + ' ↓</a>' : '') + '</span></div>' +
      (t.download && OZ.profile.kofi ? supportNote(true) : '') + '</div>';
  }
  /* optional Ko-fi line; on tool pages it is always shown, on tool cards it appears after a download click */
  function supportNote(afterClick) {
    return '<div class="support-note' + (afterClick ? ' thanks' : '') + '"' + (afterClick ? ' hidden' : '') + '><span class="msg">' +
      esc(afterClick ? UI.thanks : UI.supportNote) + '</span><a class="btn btn-ghost btn-sm kofi" href="' + OZ.profile.kofi + '" rel="noopener">☕ ' +
      esc(UI.supportBtn) + ' ↗</a></div>';
  }
  function grid(html) { return html ? '<div class="grid">' + html + '</div>' : '<div class="empty">' + UI.noResults + '</div>'; }
  function hideOptional(el) { var box = el.closest('[data-optional]'); if (box) box.style.display = 'none'; }


  /* ---------- research outputs (papers, software, code) ---------- */
  var TYPE_CLASS = { paper: '', software: 'violet', code: 'amber' };
  function year(r) { return (r.date || '').slice(0, 4); }
  function primaryLink(r) { return r.doi ? 'https://doi.org/' + r.doi : (r.code || '#'); }
  function rTitle(r) { return lang === 'zh' && r.titleZh ? r.titleZh : r.title; }
  function typeTag(r) { return '<span class="tag ' + TYPE_CLASS[r.type] + '">' + esc(UI.types[r.type] || r.type) + '</span>'; }
  function themeTag(r, link) {
    var label = esc(L(OZ.themes[r.theme]) || r.theme);
    return link ? '<a class="tag plain" href="' + listUrl('#theme=' + r.theme) + '">' + label + '</a>' : '<span class="tag plain">' + label + '</span>';
  }
  function areaTag(r) {
    var a = OZ.studyAreas[r.area]; if (!a) return '';
    return '<a class="tag amber" href="' + listUrl('#area=' + r.area) + '">' + esc(L(a)) + '</a>';
  }
  function authorsHtml(a) { return esc(a || '').replace('Fei Liu', '<b>Fei Liu</b>'); }
  function venueHtml(r) { return '<i>' + esc(r.venue || '') + '</i>' + (r.cite ? ' ' + esc(r.cite) : ''); }
  function linkButtons(r) {
    var b = [];
    if (r.doi) b.push('<a class="btn btn-ghost btn-sm" href="https://doi.org/' + r.doi + '">' + (r.type === 'paper' ? UI.paperBtn : UI.archiveBtn) + ' ↗</a>');
    if (r.code) b.push('<a class="btn btn-ghost btn-sm" href="' + r.code + '">' + UI.codeBtn + ' ↗</a>');
    if (r.doi) b.push('<span class="doi">doi:' + esc(r.doi) + '</span>');
    return '<div class="pub-links">' + b.join('') + '</div>';
  }
  function researchCard(r, big) {
    return '<a class="card research-card reveal' + (big ? ' card-featured' : '') + '" href="' + listUrl('#r-' + r.id) + '">' +
      '<div class="tags">' + typeTag(r) + themeTag(r) + (r.first && r.type === 'paper' ? '<span class="tag plain">' + UI.firstAuthor + '</span>' : '') + '</div>' +
      '<h3>' + esc(rTitle(r)) + '</h3>' +
      '<p' + (big ? ' class="finding"' : '') + '>' + esc(L(r.summary)) + '</p>' +
      '<div class="meta"><span>' + venueHtml(r) + '</span><span>' + year(r) + '</span></div></a>';
  }
  function pubItem(r) {
    return '<article class="pub reveal" id="r-' + r.id + '">' +
      '<div class="pub-side"><span class="pub-year">' + year(r) + '</span>' + typeTag(r) + areaTag(r) + '</div>' +
      '<div class="pub-main">' +
        '<h3><a href="' + primaryLink(r) + '">' + esc(rTitle(r)) + '</a></h3>' +
        (lang === 'zh' && r.titleZh ? '<p class="pub-orig">' + esc(r.title) + '</p>' : '') +
        '<p class="pub-authors">' + authorsHtml(r.authors) + '</p>' +
        '<p class="pub-venue">' + venueHtml(r) + '</p>' +
        '<p class="pub-sum">' + esc(L(r.summary)) + '</p>' +
        '<div class="tags pub-methods">' + (r.methods || []).map(function (m) { return '<span class="tag plain">' + esc(m) + '</span>'; }).join('') + '</div>' +
        linkButtons(r) +
      '</div></article>';
  }
  function byResearch(a, b) { var o = { paper: 0, software: 1, code: 2 }; return (o[a.type] - o[b.type]) || byDate(a, b); }

  /* ---------- content written by the daily sync (AI Workflow) ----------
     The sync owns research/, courses/ and assets/js/aiwf.js. These blocks only read its list pages,
     so new projects, papers and courses appear without editing this site. */
  var syncedLists = {};
  function folderNo(c) { var m = c.url.pathname.split('/').slice(-2)[0].match(/^\d+/); return m ? +m[0] : Infinity; }
  function synced(kind) {
    if (syncedLists[kind]) return syncedLists[kind];
    var base = new URL(root + pre + kind + '/index.html', location.href);
    return syncedLists[kind] = fetch(base).then(function (r) {
      if (r.status === 404) return '';
      if (!r.ok) throw new Error(r.status);
      return r.text();
    }).then(function (html) {
      var doc = new DOMParser().parseFromString(html, 'text/html');
      return [].slice.call(doc.querySelectorAll('main a.card')).map(function (a) {
        var text = function (q) { var n = a.querySelector(q); return n ? n.textContent.trim() : ''; };
        return { url: new URL(a.getAttribute('href'), base), tag: text('.tag'), title: text('h3'), summary: text('p'), meta: text('.meta') };
      }).filter(function (c) { return c.url.origin === base.origin && c.title; })
        /* numbered project folders (05-c-factor): the highest number is the newest */
        .sort(function (x, y) { var p = folderNo(x), q = folderNo(y); return p === q ? 0 : q > p ? 1 : -1; });
    });
  }
  function syncedCard(c) {
    return '<a class="card reveal" href="' + esc(c.url.href) + '">' + (c.tag ? '<div class="tags"><span class="tag">' + esc(c.tag) + '</span></div>' : '') +
      '<h3>' + esc(c.title) + '</h3><p>' + esc(c.summary) + '</p><div class="meta"><span>' + esc(c.meta) + '</span></div></a>';
  }

  function localDay(t) { var d = new Date(t), p = function (n) { return (n < 10 ? '0' : '') + n; }; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); }
  /* One course = one screen. The episodes are listed below it; a click shows that episode on the same screen. */
  function isOpen(v) { return !(new Date(v.from) > new Date()); }
  function epNo(v) { return +(v.key.match(/\d+$/) || [0])[0]; }
  function epTitle(v) { return v.title.split(' | ')[0]; }
  function courseBlock(c, i) {
    var T = UI.library, url = root + pre + 'courses/' + encodeURIComponent(c.slug) + '/index.html';
    var kinds = ['full', 'short'].filter(function (k) { return c.videos.some(function (v) { return v.kind === k; }); });
    return '<article class="course reveal" data-course="' + i + '"><div class="course-top"><div class="course-screen"></div>' +
      '<div class="course-info"><h3><a href="' + url + '">' + esc(c.title) + '</a></h3><p>' + esc(c.summary) + '</p>' +
      '<div class="course-now" aria-live="polite"></div>' +
      '<div class="course-foot"><a class="btn btn-ghost btn-sm" href="' + url + '">' + T.page + ' →</a><span>' + esc(fmtDate(c.date)) + '</span></div></div></div>' +
      (kinds.length > 1 ? '<div class="course-kinds" role="group">' + kinds.map(function (k) {
        return '<button type="button" data-kind="' + k + '">' + T[k] + '<span class="n">' + c.videos.filter(function (v) { return v.kind === k; }).length + '</span></button>';
      }).join('') + '</div>' : '') +
      kinds.map(function (k) {
        return '<ol class="course-eps" data-kind="' + k + '">' + c.videos.map(function (v, n) {
          if (v.kind !== k) return '';
          return '<li><button type="button" data-n="' + n + '"' + (isOpen(v) ? '' : ' disabled') + '><span class="no">' + (epNo(v) || '▸') + '</span><span class="name">' + esc(epTitle(v)) +
            (isOpen(v) ? '' : '<small>' + T.from + esc(fmtDate(localDay(v.from))) + '</small>') + '</span></button></li>';
        }).join('') + '</ol>';
      }).join('') + '</article>';
  }
  function showVideo(box, c, n, play) {
    var T = UI.library, v = c.videos[n], screen = box.querySelector('.course-screen');
    box.querySelectorAll('.course-eps button').forEach(function (b) { b.getAttribute('data-n') === String(n) ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); });
    if (!v) {  // no episode is public yet
      var next = c.videos.slice().sort(function (x, y) { return new Date(x.from) - new Date(y.from); })[0];
      screen.innerHTML = '<div class="video-wait">' + (next ? T.from + esc(fmtDate(localDay(next.from))) : T.none) + '</div>';
      return;
    }
    var id = encodeURIComponent(v.id), short = v.kind === 'short', title = epTitle(v), img = 'https://i.ytimg.com/vi/' + id + '/';
    screen.classList.toggle('is-short', short);
    if (play) {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
      f.title = title; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      screen.replaceChildren(f);
    } else {
      screen.innerHTML = '<button type="button" class="video-play" aria-label="' + esc(T.play + ': ' + title) + '"><img src="' + img + (short ? 'oardefault' : 'hq720') +
        '.jpg" alt="" onerror="this.onerror=null;this.src=\'' + img + 'hqdefault.jpg\'"><span class="video-icon" aria-hidden="true"></span></button>';
    }
    box.querySelector('.course-now').innerHTML = '<span>' + (short ? 'Shorts · ' : '') + (epNo(v) ? T.ep(epNo(v)) : '') + '</span><b>' + esc(title) + '</b>' +
      '<a href="https://www.youtube.com/' + (short ? 'shorts/' : 'watch?v=') + id + '" target="_blank" rel="noopener">' + T.watch + ' ↗</a>';
  }

  var R = {

    /* Research and course pages: everything the sync has published, right after the introduction */
    synced: function (el) {
      var kind = el.getAttribute('data-from');
      synced(kind).then(function (list) {
        el.innerHTML = list.length ? grid(list.map(syncedCard).join('')) : '<div class="empty">' + UI.synced[kind] + '</div>';
        if (window.ozReveal) window.ozReveal();
        var t = document.querySelector('.pub.target'); if (t) t.scrollIntoView({ block: 'center' });
      }).catch(function () {
        el.innerHTML = '<div class="empty"><a href="' + root + pre + kind + '/index.html">' + UI.synced[kind] + '</a></div>';
      });
    },
    /* Course page: categories are tabs, every course has one screen with its episodes below. AI Course writes the data into
       courses/index.html at every update; the category of a course is the project it was made in, so new courses sort themselves. */
    'course-library': function (el) {
      var T = UI.library, base = new URL(root + pre + 'courses/index.html', location.href);
      fetch(base).then(function (r) { if (r.status === 404) return ''; if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (html) {
        var data = new DOMParser().parseFromString(html, 'text/html').querySelector('#course-data');
        var list = data ? JSON.parse(data.textContent) : [], cats = [];
        if (!list.length) return R.synced(el);
        list.forEach(function (c) {
          var g = cats.filter(function (x) { return x.id === c.category; })[0];
          if (!g) cats.push(g = { id: c.category, name: c.category_name, n: 0 });
          g.n++;
        });
        el.innerHTML = '<div class="course-tabs" role="group" aria-label="' + T.category + '">' +
            (cats.length > 1 ? [{ id: '', name: UI.all, n: list.length }] : []).concat(cats).map(function (g) {
              return '<button type="button" data-cat="' + esc(g.id) + '">' + esc(g.name) + '<span class="n">' + g.n + '</span></button>';
            }).join('') + '</div>' + list.map(courseBlock).join('');
        var boxes = [].slice.call(el.querySelectorAll('.course')), current = [];
        function show(i, n, play) {
          if (play) current.forEach(function (m, j) { if (j !== i && boxes[j].querySelector('iframe')) showVideo(boxes[j], list[j], m); });  // one video at a time
          current[i] = n;
          showVideo(boxes[i], list[i], n, play);
        }
        function kind(i, k) {
          boxes[i].querySelectorAll('.course-kinds button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-kind') === k)); });
          boxes[i].querySelectorAll('.course-eps').forEach(function (o) { o.hidden = o.getAttribute('data-kind') !== k; });
        }
        function pick(id) {
          if (!cats.some(function (g) { return g.id === id; })) id = cats.length > 1 ? '' : cats[0].id;
          el.querySelectorAll('.course-tabs button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-cat') === id)); });
          boxes.forEach(function (b, i) {
            b.hidden = !!id && list[i].category !== id;
            if (b.hidden && b.querySelector('iframe')) show(i, current[i]);  // a hidden video must not go on talking
          });
        }
        list.forEach(function (c, i) {
          var first = c.videos.findIndex(function (v) { return v.kind === 'full' && isOpen(v); });
          if (first < 0) first = c.videos.findIndex(isOpen);
          show(i, first);
          kind(i, c.videos[first] ? c.videos[first].kind : c.videos.some(function (v) { return v.kind === 'full'; }) ? 'full' : 'short');
        });
        pick(location.hash.replace('#cat-', ''));
        el.addEventListener('click', function (e) {
          var b = e.target.closest('button'), box = e.target.closest('.course'), i = boxes.indexOf(box);
          if (!b) return;
          if (b.hasAttribute('data-cat')) {
            pick(b.getAttribute('data-cat'));
            history.replaceState(null, '', b.getAttribute('data-cat') ? '#cat-' + b.getAttribute('data-cat') : location.pathname);
          } else if (b.hasAttribute('data-kind')) kind(i, b.getAttribute('data-kind'));
          else {
            show(i, b.hasAttribute('data-n') ? +b.getAttribute('data-n') : current[i], true);
            var r = box.querySelector('.course-screen').getBoundingClientRect();
            if (r.top < 70 || r.bottom > innerHeight) box.querySelector('.course-screen').scrollIntoView({ block: 'center' });
          }
        });
        if (window.ozReveal) window.ozReveal();
      }).catch(function () { R.synced(el); });
    },
    /* Home: one item of each kind first (research, software, course), then more research and software */
    'latest-synced': function (el) {
      var n = +(el.getAttribute('data-limit') || 3);
      var none = function () { return []; };
      Promise.all([synced('research').catch(none), synced('courses').catch(none)]).then(function (got) {
        var research = got[0].map(syncedCard), courses = got[1].map(syncedCard), tools = OZ.tools.slice().sort(byDate).map(toolCard), out = [];
        for (var i = 0; out.length < n && i < n; i++) [research, tools, courses].forEach(function (k) { if (k[i]) out.push(k[i]); });
        if (!out.length) return hideOptional(el);
        el.innerHTML = grid(out.slice(0, n).join(''));
        if (window.ozReveal) window.ozReveal();
      });
    },

    /* Home: the newest days of the News section. AI News writes the data into news/index.html every day, newest first. */
    'news-latest': function (el) {
      var base = new URL(root + pre + 'news/index.html', location.href);
      fetch(base, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (html) { // never an old copy: two editions a day
        var data = new DOMParser().parseFromString(html, 'text/html').querySelector('#news-data');
        var list = (data ? JSON.parse(data.textContent) : []).slice(0, +(el.getAttribute('data-limit') || 3));
        if (!list.length) return hideOptional(el);
        var top = document.querySelector('.hero a.btn[href$="news/index.html"]'), first = new URL(list[0].url || 'index.html', base); // the button on the first screen leads to the newest edition
        if (top && first.origin === base.origin) {
          top.href = first.href;
          top.textContent = (pre ? '最新新闻 · ' : 'Latest news · ') + fmtDate(list[0].date) + (list[0].edition ? ' ' + list[0].edition : '') + ' →';
        }
        el.innerHTML = '<div class="grid news-home">' + list.map(function (d, i) {
          var url = new URL(d.url || 'index.html', base), away = url.origin !== base.origin;
          if (!/^https?:|^file:/.test(url.protocol)) return '';
          var img = d.video ? 'https://i.ytimg.com/vi/' + encodeURIComponent(d.video) + '/' : '';
          return '<a class="card reveal' + (i ? '' : ' card-featured') + '" href="' + esc(url.href) + '"' + (away ? ' target="_blank" rel="noopener"' : '') + '>' +
            (img ? '<div class="thumb"><img src="' + img + 'hq720.jpg" alt="" loading="lazy" onerror="this.onerror=null;this.src=\'' + img + 'hqdefault.jpg\'"></div>' : '') +
            '<div class="news-text"><div class="meta"><span>' + esc(fmtDate(d.date) + (d.edition ? ' · ' + d.edition : '')) + '</span>' + (away ? '<span>YouTube ↗</span>' : '') + '</div><h3>' + esc(d.title) + '</h3><ul>' +
            d.events.slice(1, i ? 3 : 8).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div></a>';
        }).join('') + '</div>';
        if (window.ozReveal) window.ozReveal();
      }).catch(function () { hideOptional(el); });
    },

    /* Home: featured research cards */
    'research-featured': function (el) {
      var list = OZ.research.filter(function (r) { return r.featured; }).sort(byResearch).slice(0, +(el.getAttribute('data-limit') || 4));
      if (!list.length) return hideOptional(el);
      el.innerHTML = '<div class="grid grid-4">' + list.map(function (r, i) { return researchCard(r, i === 0); }).join('') + '</div>';
    },
    /* Home: research theme chips with counts */
    'research-themes': function (el) {
      el.innerHTML = '<div class="theme-grid">' + Object.keys(OZ.themes).map(function (k) {
        var items = OZ.research.filter(function (r) { return r.theme === k; });
        var n = { paper: 0, software: 0, code: 0 }; items.forEach(function (r) { n[r.type]++; });
        var counts = ['paper', 'software', 'code'].filter(function (t) { return n[t]; })
          .map(function (t) { return n[t] + ' ' + esc(UI.types[t]); }).join(' · ');
        return '<a class="theme-card reveal" href="' + listUrl('#theme=' + k) + '"><h3>' + esc(L(OZ.themes[k])) + '</h3>' +
          '<p>' + esc(L(OZ.themes[k].desc)) + '</p><span class="n">' + counts + '</span></a>';
      }).join('') + '</div>';
    },
    /* Home: most recent outputs as a compact list */
    'research-recent': function (el) {
      var list = OZ.research.slice().sort(byDate).slice(0, +(el.getAttribute('data-limit') || 5));
      if (!list.length) return hideOptional(el);
      el.innerHTML = '<div class="pub-list">' + list.map(pubItem).join('') + '</div>';
    },
    /* Research page: everything, grouped by theme, filter by theme and type */
    research: function (el) {
      var used = {}, usedArea = {}; OZ.research.forEach(function (r) { used[r.type] = 1; if (r.area) usedArea[r.area] = 1; });
      var areaKeys = Object.keys(OZ.studyAreas).filter(function (k) { return usedArea[k]; });
      el.innerHTML = '<div class="filters"><label for="f-theme">' + UI.theme + '</label><select id="f-theme"><option value="">' + UI.all + '</option>' +
        Object.keys(OZ.themes).map(function (k) { return '<option value="' + k + '">' + esc(L(OZ.themes[k])) + '</option>'; }).join('') + '</select>' +
        '<label for="f-type">' + UI.type + '</label><select id="f-type"><option value="">' + UI.all + '</option>' +
        ['paper', 'software', 'code'].filter(function (t) { return used[t]; }).map(function (t) { return '<option value="' + t + '">' + esc(UI.types[t]) + '</option>'; }).join('') + '</select>' +
        (areaKeys.length ? '<label for="f-area">' + UI.area + '</label><select id="f-area"><option value="">' + UI.all + '</option>' +
          areaKeys.map(function (k) { return '<option value="' + k + '">' + esc(L(OZ.studyAreas[k])) + '</option>'; }).join('') + '</select>' : '') +
        '<span class="count"></span></div><div class="list"></div>';
      var fth = el.querySelector('#f-theme'), fty = el.querySelector('#f-type'), far = el.querySelector('#f-area') || { value: '', addEventListener: function () {} };
      function readHash() {
        var h = {}; location.hash.replace(/^#/, '').split('&').forEach(function (kv) { var p = kv.split('='); if (p[0]) h[p[0]] = decodeURIComponent(p[1] || ''); });
        fth.value = OZ.themes[h.theme] ? h.theme : ''; fty.value = UI.types[h.type] ? h.type : ''; far.value = OZ.studyAreas[h.area] ? h.area : '';
      }
      function draw() {
        var list = OZ.research.filter(function (r) { return (!fth.value || r.theme === fth.value) && (!fty.value || r.type === fty.value) && (!far.value || r.area === far.value); });
        el.querySelector('.count').textContent = UI.results(list.length);
        var html = Object.keys(OZ.themes).map(function (k) {
          var items = list.filter(function (r) { return r.theme === k; }).sort(byResearch);
          if (!items.length) return '';
          return '<section class="theme-block" id="theme-' + k + '"><h2>' + esc(L(OZ.themes[k])) + '<span class="n">' + items.length + '</span></h2>' +
            '<p class="theme-desc">' + esc(L(OZ.themes[k].desc)) + '</p><div class="pub-list">' + items.map(pubItem).join('') + '</div></section>';
        }).join('');
        el.querySelector('.list').innerHTML = html || '<div class="empty">' + UI.noResults + '</div>';
        if (window.ozReveal) window.ozReveal();
      }
      function update() {
        var parts = []; if (fth.value) parts.push('theme=' + fth.value); if (fty.value) parts.push('type=' + fty.value); if (far.value) parts.push('area=' + far.value);
        try { history.replaceState(null, '', parts.length ? '#' + parts.join('&') : location.pathname); } catch (e) { /* file:// in some browsers */ }
        draw();
      }
      function jump() {
        var m = location.hash.match(/^#r-([\w-]+)$/); if (!m) return;
        var t = document.getElementById('r-' + m[1]); if (!t) return;
        t.classList.add('in', 'target'); t.scrollIntoView({ block: 'center' });
      }
      fth.addEventListener('change', update); fty.addEventListener('change', update); far.addEventListener('change', update);
      window.addEventListener('hashchange', function () { readHash(); draw(); jump(); });
      readHash(); draw(); jump();
    },
    /* ORCID / GitHub / LinkedIn buttons */
    'profile-links': function (el) {
      var p = OZ.profile, out = [];
      if (p.email) out.push('<a class="btn btn-ghost btn-sm" href="mailto:' + esc(p.email) + '">' + UI.email + ' · ' + esc(p.email) + '</a>');
      if (p.orcid) out.push('<a class="btn btn-ghost btn-sm" href="' + p.orcid + '">ORCID ↗</a>');
      if (p.datacite) out.push('<a class="btn btn-ghost btn-sm" href="' + p.datacite + '">DataCite ↗</a>');
      if (p.linkedin) out.push('<a class="btn btn-ghost btn-sm" href="' + p.linkedin + '">LinkedIn ↗</a>');
      if (p.github) out.push('<a class="btn btn-ghost btn-sm" href="' + p.github + '">GitHub ↗</a>');
      el.innerHTML = out.join('');
    },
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
      var v = { analyses: OZ.analyses.length, tools: OZ.tools.length, regions: Object.keys(regions).length, topics: Object.keys(OZ.topics).length,
                papers: OZ.research.filter(function (r) { return r.type === 'paper'; }).length,
                firstAuthor: OZ.research.filter(function (r) { return r.type === 'paper' && r.first; }).length,
                software: OZ.research.filter(function (r) { return r.type === 'software'; }).length,
                repos: OZ.research.filter(function (r) { return r.code; }).length,
                themes: Object.keys(OZ.themes).length,
                code: OZ.research.filter(function (r) { return r.type === 'code'; }).length,
                platforms: (function () { var u = {}; OZ.tools.forEach(function (t) { (t.platforms || []).forEach(function (p) { u[p] = 1; }); }); return Object.keys(u).length; })() };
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
        el.querySelector('.list').innerHTML = grid(list.map(toolCardFull).join(''));
        if (window.ozReveal) window.ozReveal();
      }
      fp.addEventListener('change', draw); draw();
      /* Download on a card: the file downloads as usual and the card shows a thank-you line with the Ko-fi button */
      el.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('a[href*="/releases/download/"]'); if (!a) return;
        var note = a.closest('.tool-card-full') && a.closest('.tool-card-full').querySelector('.support-note');
        if (note) note.hidden = false;
      });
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
      /* optional Ko-fi link under the download buttons; after a download click it turns into a thank-you line.
         The download itself is never delayed or blocked. */
      var kofi = OZ.profile.kofi; if (!kofi) return;
      var tmp = document.createElement('div'); tmp.innerHTML = supportNote(false);
      var box = tmp.firstChild; el.appendChild(box);
      el.querySelectorAll('a[href*="/releases/download/"]').forEach(function (a) {
        a.addEventListener('click', function () { box.classList.add('thanks'); box.querySelector('.msg').textContent = UI.thanks; });
      });
    },
    /* About page: Ko-fi button */
    support: function (el) {
      var kofi = OZ.profile.kofi; if (!kofi) return hideOptional(el);
      el.innerHTML = '<a class="btn btn-primary btn-sm" href="' + kofi + '" rel="noopener">☕ ' + esc(UI.supportBtn) + ' ↗</a>';
    }
  };

  /* aiwf.js adds published courses under the tools list; they have their own page now */
  var extra = document.querySelector('body[data-section="tools"] #courses'); if (extra) extra.remove();

  /* Email in the footer, next to GitHub */
  var foot = document.querySelector('.site-footer nav');
  if (foot && OZ.profile.email) foot.insertAdjacentHTML('beforeend', '<a href="mailto:' + esc(OZ.profile.email) + '">' + UI.email + '</a>');

  document.querySelectorAll('[data-render]').forEach(function (el) {
    var fn = R[el.getAttribute('data-render')];
    if (fn) fn(el);
  });
})();
