/* OzAtlas — shared behaviour: mobile menu, active nav, footer year, figure lightbox, reveal-on-scroll.
   Works on GitHub Pages and when pages are opened locally (file://). */
(function () {
  var body = document.body;

  // Active nav item: <body data-section="home|analysis|tools|courses|news|about">
  var section = body.getAttribute('data-section');
  if (/\/courses\//.test(location.pathname)) section = 'courses';

  // Pages written by the daily syncs carry an older menu: add the sections it lacks, in the same order everywhere
  var before = document.querySelector('.nav a[data-section="tools"]'), zh = document.documentElement.lang.indexOf('zh') === 0;
  var tools = before && before.getAttribute('href');
  [['courses', 'course', '课程', 'Courses'], ['news', 'news', '新闻', 'News']].forEach(function (s) {
    if (!before) return;
    var link = document.querySelector('.nav a[data-section="' + s[0] + '"]');
    if (!link) {
      link = before.cloneNode(false);
      link.setAttribute('href', tools.replace('tools/index.html', s[1] + '/index.html'));
      link.setAttribute('data-section', s[0]);
      link.textContent = zh ? s[2] : s[3];
      before.after(link);
    }
    before = link;
  });
  document.querySelectorAll('.nav a[data-section]').forEach(function (a) {
    if (a.getAttribute('data-section') === section) a.classList.add('active');
  });

  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Footer year
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Lightbox for figures: <figure class="zoom"><img ...><figcaption>...</figcaption></figure>
  var box = document.createElement('div');
  box.className = 'lightbox';
  box.innerHTML = '<img alt=""><div class="cap"></div>';
  box.addEventListener('click', function () { box.classList.remove('open'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') box.classList.remove('open'); });
  body.appendChild(box);
  document.addEventListener('click', function (e) {
    var img = e.target.closest && e.target.closest('figure.zoom img');
    if (!img) return;
    box.querySelector('img').src = img.currentSrc || img.src;
    box.querySelector('img').alt = img.alt;
    var cap = img.closest('figure').querySelector('figcaption');
    box.querySelector('.cap').textContent = cap ? cap.textContent : '';
    box.classList.add('open');
  });

  // Reveal on scroll
  window.ozReveal = function () {
    var els = document.querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { io.observe(el); });
  };
  window.ozReveal();
})();
