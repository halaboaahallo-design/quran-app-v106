/* ============================================================
   قصص الأنبياء المصوّرة — فهرس + قارئ
   البيانات في stories/<id>.json، وقائمة القصص في stories/index.json،
   فإضافة قصة = إضافة ملف JSON وسطر في الفهرس، بلا لمس هذا الملف.
   ============================================================ */
(function () {
  var AR = function (n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var BASE = 'stories/';
  var app = document.getElementById('app');
  var IDX = null, CACHE = {}, CUR = null;

  var ECHO = null;
  function setHash(v) {
    var prev = location.hash;
    try {
      if (String(v).indexOf('stories') === 0) history.pushState({ r: 1 }, '', '#' + v);
      else history.replaceState(history.state, '', '#' + v);
    } catch (e) { location.hash = v; return; }
    /* pushState/replaceState don't fire hashchange, so the shell (home cover,
       bottom bar) never hears the route change and stays on top of the page.
       Announce it the same way a real hash change would. */
    if (location.hash !== prev) {
      ECHO = location.hash;
      try { window.dispatchEvent(new HashChangeEvent('hashchange')); }
      catch (e) { window.dispatchEvent(new Event('hashchange')); }
    }
  }

  function getIndex() {
    if (IDX) return Promise.resolve(IDX);
    return fetch(BASE + 'index.json').then(function (r) { return r.json(); }).then(function (j) { IDX = j; return j; });
  }
  function getStory(id) {
    if (CACHE[id]) return Promise.resolve(CACHE[id]);
    return fetch(BASE + id + '.json').then(function (r) { return r.json(); }).then(function (j) { CACHE[id] = j; return j; });
  }

  function img(src, alt, cls) {
    return '<img ' + (cls ? 'class="' + cls + '" ' : '') + 'loading="lazy" decoding="async" src="' + esc(src) + '" alt="' + esc(alt || '') + '" onload="this.classList.add(\'ld\')" onerror="this.classList.add(\'ld\')">';
  }

  /* ---------------- الفهرس ---------------- */
  function storiesHome() {
    setHash('stories');
    app.innerHTML = '<div class="st-hero"><h1>قصص الأنبياء</h1><p>قصص من القرآن بلغة سهلة، مع آياتها ومراجعها.</p></div><div class="st-grid" id="stg"><div class="st-hero"><p>جارٍ التحميل…</p></div></div>';
    window.scrollTo(0, 0);
    getIndex().then(function (ix) {
      var g = document.getElementById('stg');
      if (!g) return;
      if ((ix.stories || []).length === 1) g.classList.add('one');
      g.innerHTML = (ix.stories || []).map(function (s) {
        if (s.soon) return '<button class="st-card st-sooncard" onclick="return false">' +
          '<span class="st-ct">' + img(s.cover, s.title) +
          '<span class="st-soon">النص في الطريق</span></span>' +
          '<b>' + esc(s.short || s.title) + '</b>' +
          '<small>' + esc(s.sub || '') + '</small>' +
          '<em>' + AR(s.scenes || 0) + ' مشاهد</em></button>';
        var op = (s.ready === false) ? 'return false' : 'stOpen(\'' + esc(s.id) + '\')';
        return '<button class="st-card" onclick="' + op + '">' +
          '<span class="st-ct">' + (s.ready === false ?
            '<span class="st-pend">اللوحات في الطريق</span>' : img(s.cover, s.title)) + '</span>' +
          '<b>' + esc(s.short || s.title) + '</b>' +
          '<small>' + esc(s.sub || '') + '</small>' +
          '<em>' + AR(s.scenes || 0) + ' مشاهد</em></button>';
      }).join('') || '<div class="st-hero"><p>لا توجد قصص بعد.</p></div>';
    }).catch(function () {
      var g = document.getElementById('stg');
      if (g) g.innerHTML = '<div class="st-hero"><p>تعذّر تحميل الفهرس.</p></div>';
    });
  }

  /* ---------------- القارئ ---------------- */
  function bar(st, page, total) {
    var n = (st.scenes || []).length;
    var off = st.sky ? 1 : 0;
    var pnum = (page === 'treasure') ? n + 1 + off : (page === 'notes') ? n + 2 + off : (page === 'sky') ? n + 1 : page;
    var pct = Math.round((pnum / total) * 100);
    var lab = (page === 'treasure') ? 'كنز القصة' : (page === 'notes') ? 'ملاحظاتي'
      : (page === 'sky') ? 'آيات في السماء'
      : (page === 0) ? 'الغلاف' : (AR(page) + ' من ' + AR(n));
    return '<div class="st-bar"><button class="st-back" onclick="stBack()" aria-label="رجوع">' +
      '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>' +
      '<div class="st-pw"><i style="width:' + pct + '%"></i></div>' +
      '<span class="st-num">' + lab + '</span></div>' +
      (st.demo ? '<div class="st-demo">نموذج: النص المعتمد لم يصل بعد — الفقرات والتعليقات مواضع مؤقتة.</div>' : '');
  }

  function cover(st) {
    var n = (st.scenes || []).length;
    return bar(st, 0, n + 2 + (st.sky ? 1 : 0)) +
      '<div class="st-cover">' + img(st.cover, st.title) +
      (st.coverText === false ? '' :
      '<div class="st-cv"><h1>' + esc(st.title) + '</h1>' +
      (st.sub ? '<p>' + esc(st.sub) + '</p>' : '') +
      (st.ref ? '<span>' + esc(st.ref) + '</span>' : '') + '</div>') + '</div>' +
      '<button class="st-cta" onclick="stPage(1)">ابدأ القصة</button>' +
      (st.intro ? '<p class="st-p" style="margin-top:12px">' + esc(st.intro) + '</p>' : '') +
      '<div class="st-meta"><span>' + AR(n) + ' مشاهد</span><span>كنز القصة</span><span>ملاحظاتي</span></div>';
  }

  function scene(st, i) {
    var n = st.scenes.length, s = st.scenes[i - 1];
    var ayat = (s.ayat || []).map(function (a) {
      return '<div class="st-ayah"><p class="st-a">' + esc(a.t) + '</p>' +
        '<div class="st-ar"><span>' + esc(a.sura) + ' · الآية ' + AR(a.aya) + '</span></div>' +
        (a.note ? '<p class="st-note">' + esc(a.note) + '</p>' : '') + '</div>';
    }).join('');
    var paras = (s.paras || []).map(function (p) { return '<p class="st-p">' + esc(p) + '</p>'; }).join('');
    var nx = i < n ? '<button class="primary" onclick="stPage(' + (i + 1) + ')">التالي</button>'
      : st.sky ? '<button class="primary" onclick="stPage(\'sky\')">آيات في السماء</button>'
      : '<button class="primary" onclick="stPage(\'treasure\')">كنز القصة</button>';
    var pv = i > 1 ? '<button onclick="stPage(' + (i - 1) + ')">السابق</button>'
      : '<button onclick="stPage(0)">الغلاف</button>';
    return bar(st, i, n + 2 + (st.sky ? 1 : 0)) +
      '<article class="st-scene">' +
      (s.img ? '<figure class="st-plate">' + img(s.img, s.title) + '</figure>' : '') +
      (s.title ? '<h2 class="st-h">' + esc(s.title) + '</h2>' : '') +
      paras + ayat +
      '</article>' +
      '<div class="st-nav">' + nx + pv + '</div>';
  }

  function sky(st) {
    var n = st.scenes.length, k = st.sky || {};
    var ayat = (k.ayat || []).map(function (a) {
      return '<div class="st-ayah"><p class="st-a">' + esc(a.t) + '</p>' +
        '<div class="st-ar"><span>' + esc(a.sura) + ' · الآية ' + AR(a.aya) + '</span></div></div>';
    }).join('');
    return bar(st, 'sky', n + 2 + 1) +
      '<figure class="st-plate">' + img(k.img, k.title || '') + '</figure>' +
      (k.title ? '<h2 class="st-h">' + esc(k.title) + '</h2>' : '') +
      (k.intro ? '<p class="st-p">' + esc(k.intro) + '</p>' : '') + ayat +
      '<div class="st-nav"><button class="primary" onclick="stPage(\'treasure\')">كنز القصة</button>' +
      '<button onclick="stPage(' + n + ')">آخر مشهد</button></div>';
  }

  function treasure(st) {
    var t = st.treasure || {};
    var lessons = (t.lessons || []).map(function (l, k) {
      var txt = (typeof l === 'string') ? esc(l) : ('<strong>' + esc(l.h) + '</strong>' + (l.t ? ' — ' + esc(l.t) : ''));
      return '<li><b>' + AR(k + 1) + '</b><span>' + txt + '</span></li>';
    }).join('');
    var qs = (t.questions || []).map(function (q, qi) {
      var opts = (q.options || []).map(function (o, oi) {
        return '<button class="st-opt" data-q="' + qi + '" data-o="' + oi + '" onclick="stAns(this,' + (q.a != null ? q.a : 0) + ')">' + esc(o) + '</button>';
      });
      var shown = opts.join('');
      return '<div class="st-q"><h4>' + AR(qi + 1) + '. ' + esc(q.q) + '</h4>' + shown +
        '<p class="st-fb" style="opacity:0">أحسنت.</p></div>';
    }).join('');
    return bar(st, 'treasure', st.scenes.length + 2 + (st.sky ? 1 : 0)) +
      '<h2 class="st-tt">كنز القصة<small>ثلاثة دروس وثلاثة أسئلة</small></h2>' +
      '<ol class="st-lessons">' + lessons + '</ol>' + qs +
      '<div class="st-nav"><button class="primary" onclick="stPage(\'notes\')">إلى الملاحظات</button>' +
      (st.sky ? '<button onclick="stPage(\'sky\')">آيات في السماء</button>'
        : '<button onclick="stPage(' + st.scenes.length + ')">آخر مشهد</button>') + '</div>';
  }

  function notes(st) {
    var items = (st.notes || []).map(function (n) {
      return '<li><span>' + (n.h ? '<strong>' + esc(n.h) + '</strong>' : '') + esc(n.t) + '</span></li>';
    }).join('');
    var dl = (st.download && st.download.href)
      ? '<a class="st-cta ghost" style="text-align:center;text-decoration:none" href="' + esc(st.download.href) + '" download>' + esc(st.download.label || 'حمل القصة') + '</a>' : '';
    return bar(st, 'notes', st.scenes.length + 2 + (st.sky ? 1 : 0)) +
      '<h2 class="st-tt">ملاحظات<small>ما بُني عليه النص وما تُرك</small></h2>' +
      '<ul class="st-lessons st-nt">' + items + '</ul>' + dl +
      '<div class="st-nav"><button class="primary" onclick="show(\'home\')">إلى الرئيسية</button>' +
      '<button onclick="stPage(\'treasure\')">كنز القصة</button></div>';
  }

  function paint() {
    if (!CUR) return;
    var st = CUR.st, p = CUR.page;
    var html;
    if (p === 'treasure') html = treasure(st);
    else if (p === 'sky') html = sky(st);
    else if (p === 'notes') html = notes(st);
    else if (p === 0) html = cover(st);
    else html = scene(st, p);
    app.innerHTML = html;
    // preload the next plate so "التالي" does not flash an empty frame
    if (typeof p === 'number' && p >= 1 && st.scenes[p]) {
      var im = new Image(); im.src = st.scenes[p].img;
    }
    window.scrollTo(0, 0);
  }

  function open(id, page) {
    getStory(id).then(function (st) {
      CUR = { id: id, st: st, page: page };
      setHash('stories/' + id + (page === 0 ? '' : '/' + page));
      paint();
    }).catch(function () { app.innerHTML = '<div class="st-hero"><p>تعذّر تحميل القصة.</p></div>'; });
  }

  window.stOpen = function (id) { open(id, 0); };
  window.stPage = function (p) {
    if (!CUR) return;
    CUR.page = p;
    setHash('stories/' + CUR.id + (p === 0 ? '' : '/' + p));
    paint();
  };
  window.stBack = function () {
    if (!CUR) { storiesHome(); return; }
    var p = CUR.page, n = CUR.st.scenes.length;
    if (p === 'notes') return window.stPage('treasure');
    if (p === 'treasure') return window.stPage(CUR.st.sky ? 'sky' : n);
    if (p > 1) return window.stPage(p - 1);
    if (p === 1) return window.stPage(0);
    CUR = null; storiesHome();
  };
  window.stAns = function (btn, correct) {
    var box = btn.closest('.st-q');
    if (box.dataset.done) return;
    box.dataset.done = '1';
    var opts = box.querySelectorAll('.st-opt');
    for (var i = 0; i < opts.length; i++) {
      opts[i].disabled = true;
      if (+opts[i].dataset.o === correct) opts[i].classList.add('ok');
    }
    if (+btn.dataset.o !== correct) btn.classList.add('no');
    var fb = box.querySelector('.st-fb');
    if (fb) { fb.style.opacity = '.9'; fb.textContent = (+btn.dataset.o === correct) ? 'أحسنت، إجابة صحيحة.' : 'الإجابة الصحيحة معلَّمة بالذهبي.'; }
  };

  /* ---------------- الوصل بالتطبيق ---------------- */
  var _show = window.show;
  window.show = function (t, a) {
    if (t === 'stories') { CUR = null; storiesHome(); return; }
    /* leaving stories for home: put the hash back so the shell restores the cover */
    if (t === 'home' && (location.hash || '').indexOf('#stories') === 0) setHash('home');
    return _show.apply(this, arguments);
  };

  // مدخل في الرئيسية: بطاقة في شبكة home57، وشريط في نسخة app.js القديمة
  function insertCard() {
    var g = document.getElementById('h57grid');
    if (!g || g.querySelector('#h57stories')) return;
    var c = document.createElement('div');
    c.className = 'g'; c.id = 'h57stories';
    c.innerHTML = '<h3><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.6C10 5.1 7.2 4.5 4.5 5v13c2.7-.5 5.5.1 7.5 1.6 2-1.5 4.8-2.1 7.5-1.6V5c-2.7-.5-5.5.1-7.5 1.6z"/><path d="M12 6.6v13"/></svg><span>قصص الأنبياء</span></h3><div class="m">قصص مصوّرة من القرآن للأطفال</div><div class="n" id="h57stn">—</div>';
    c.style.cursor = 'pointer';
    c.onclick = function () { window.show('stories'); };
    g.insertBefore(c, g.firstChild);
    getIndex().then(function (ix) {
      var n = (ix.stories || []).length, e = document.getElementById('h57stn');
      if (e) e.textContent = AR(n) + ' قصة';
    }).catch(function () { });
  }
  function insertBand() {
    if (document.querySelector('.band[data-st]')) return;
    var anchor = app.querySelector('.band.b1');
    if (!anchor) return;
    var b = document.createElement('div');
    b.className = 'band'; b.setAttribute('data-st', '1');
    b.onclick = function () { window.show('stories'); };
    b.innerHTML = '<div class="bic"><svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="#e4b84d" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.6C10 5.1 7.2 4.5 4.5 5v13c2.7-.5 5.5.1 7.5 1.6 2-1.5 4.8-2.1 7.5-1.6V5c-2.7-.5-5.5.1-7.5 1.6z"/><path d="M12 6.6v13"/></svg></div><div class="btx"><b>قصص الأنبياء</b><small>قصص مصوّرة من القرآن للأطفال</small></div><span class="ch">◀</span>';
    anchor.parentNode.insertBefore(b, anchor.nextSibling);
  }
  function bindNav() {
    var nb = document.querySelector('nav button[data-t="stories"]');
    if (!nb || nb.dataset.stb) return;
    var cl = nb.cloneNode(true);
    cl.dataset.stb = '1';
    cl.onclick = function () {
      var all = document.querySelectorAll('nav button');
      for (var i = 0; i < all.length; i++) all[i].classList.remove('on');
      cl.classList.add('on');
      window.show('stories');
    };
    nb.parentNode.replaceChild(cl, nb);
  }
  function poke() { try { insertCard(); insertBand(); bindNav(); } catch (e) { } }
  if (app) {
    new MutationObserver(poke).observe(document.body, { childList: true, subtree: true });
    setTimeout(poke, 700); setTimeout(poke, 1600); setTimeout(poke, 3000); setTimeout(poke, 5000);
  }

  function route() {
    var h = (location.hash || '').slice(1).split('/');
    document.documentElement.classList.toggle('ston', h[0] === 'stories');
    if (ECHO === location.hash) { ECHO = null; return; }   /* our own change, already rendered */
    if (h[0] !== 'stories') return;
    if (!h[1]) { CUR = null; storiesHome(); return; }
    var p = h[2] === 'treasure' ? 'treasure' : h[2] === 'notes' ? 'notes' : h[2] === 'sky' ? 'sky' : (h[2] ? +h[2] : 0);
    open(h[1], p);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(route, 300); });
  else setTimeout(route, 300);
  window.addEventListener('hashchange', function () { setTimeout(route, 80); });
})();
