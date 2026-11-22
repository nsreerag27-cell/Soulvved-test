/* =====================================================================
   MOONFALL V120 · LIGHT MODE ("Dawn") · PROTOTYPE v2
   Switches body.lv on only in Light mode (no .dark, no .genz) and adds the
   pieces the design needs. Everything it adds is hidden by CSS outside Light
   mode, so Dark and GenZ are unchanged. No libraries.
   Scroll effects only write CSS variables (one rAF per frame):
     --h  hero leaving            --tp  two worlds converge + knot
     --p  closing line fills in   --e / --e7  night panels open out
     --f  story cards fan out     marquee position
   PHOTOS: placeholders from Unsplash (free licence), loaded from their CDN.
   Replace with real photos in assets/ before going live.
   ===================================================================== */
(function () {
  'use strict';
  var B = document.body, H = document.documentElement;
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var U = function (id, w) { return 'url("https://images.unsplash.com/' + id + '?w=' + (w || 700) + '&q=75&auto=format&fit=crop")'; };
  var PH = {
    meera: U('photo-1781674432861-741d7b20709b'),
    rohan: U('photo-1757744705465-ea08b0ddc38a'),
    ananya: U('photo-1728141123512-87c415cecc9d'),
    spark: U('photo-1572417786632-50c058b7afa4', 800),
    ask: U('photo-1770387688474-9fbdc55ddbb8', 800),
    forever: U('photo-1722952934708-749c22eb2e58', 800)
  };

  function isLight() { return !B.classList.contains('dark') && !B.classList.contains('genz'); }

  /* ---- hero profile cards: photo + photo bars ---- */
  $$('#deck .n-pc').forEach(function (c) {
    var n = (c.querySelector('b') || {}).textContent || '';
    var k = /meera/i.test(n) ? 'meera' : /rohan/i.test(n) ? 'rohan' : 'ananya';
    c.style.setProperty('--ph', PH[k]);
    c.insertAdjacentHTML('afterbegin', '<i class="lv-bars" aria-hidden="true"><b></b><b></b><b></b></i>');
  });

  /* ---- two worlds: the knot, and the closing line split into words ---- */
  var tj = $('#tw .tw-j');
  if (tj) tj.insertAdjacentHTML('beforeend',
    '<svg class="lv-knot" viewBox="0 0 180 120" preserveAspectRatio="none" aria-hidden="true">' +
    '<path pathLength="1" d="M0 60 C40 30 60 92 90 60"/>' +
    '<path pathLength="1" d="M180 60 C140 90 120 28 90 60"/>' +
    '<path pathLength="1" d="M90 60 c-12 -20 14 -28 10 -7 c-3 15 -24 9 -10 7"/>' +
    '<circle cx="90" cy="60" r="4"/></svg>');
  var te = $('#tw .tw-end');
  if (te && !te.querySelector('.lv-w')) {
    var words = te.textContent.trim().split(/\s+/);
    te.setAttribute('aria-label', te.textContent.trim());
    te.innerHTML = words.map(function (w, i) { return '<span class="lv-w" aria-hidden="true" style="--k:' + i + '">' + w + '</span>'; }).join(' ');
    te.style.setProperty('--n', words.length);
  }

  /* ---- how it works: big faint step number behind the phone ---- */
  var ps = $('#pstage'), num = null;
  if (ps) { num = document.createElement('div'); num.className = 'lv-num'; num.setAttribute('aria-hidden', 'true'); num.textContent = '01'; ps.insertBefore(num, ps.firstChild); }
  var steps = $('#steps');
  if (steps && num) new MutationObserver(function () {
    var on = steps.querySelector('i.on'), i = Array.prototype.indexOf.call(steps.children, on) + 1;
    var t = '0' + Math.max(1, i);
    if (num.textContent === t) return;
    num.classList.add('sw'); setTimeout(function () { num.textContent = t; num.classList.remove('sw'); }, 300);
  }).observe(steps, { subtree: true, attributes: true, attributeFilter: ['class'] });

  /* ---- safety: small pieces of the app in each card ---- */
  var ic = {
    cal: '<svg viewBox="0 0 24 24"><path d="M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM16 2v4M8 2v4M3 10h18"/></svg>',
    chk: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    warn: '<svg viewBox="0 0 24 24"><path d="M12 3l9.5 17h-19zM12 10v4.5M12 17.5h.01"/></svg>',
    link: '<svg viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>'
  };
  var ui = [
    '<span class="pill lt"><i class="av" style="--ph:' + PH.meera.replace(/"/g, "'") + '"></i><i class="av" style="--ph:' + PH.rohan.replace(/"/g, "'") + '"></i><span>First call · Sat, 7 pm<small>Planned by both of you</small></span></span><span class="pill lt"><i class="ic">' + ic.chk + '</i>Both agreed</span>',
    '<span class="pill"><i class="ic wn">' + ic.warn + '</i><span>Sharing your number already?<small>You can wait until you\'re sure.</small></span></span>',
    '<span class="pill"><i class="ic">' + ic.link + '</i><span>instagram.com/meera.designs<small class="ok">Link checked</small></span></span>',
    '<span class="bt">Report</span><span class="bt o">Block</span>'
  ];
  $$('#sf .sf-c').forEach(function (c, i) { if (ui[i]) c.insertAdjacentHTML('afterbegin', '<div class="lv-ui" aria-hidden="true">' + ui[i] + '</div>'); });

  /* ---- story: photos, a heading, and the marquee after it ---- */
  var stp = { 0: PH.spark, 1: PH.ask, 2: PH.forever };
  $$('#st .st-c').forEach(function (c) { var a = c.querySelector('.st-art'); if (a) a.style.setProperty('--ph', stp[c.getAttribute('data-k')]); });
  var stw = $('#st .wrap');
  if (stw) stw.insertAdjacentHTML('afterbegin', '<h2 class="lv-sth rv">Your story, on your terms.</h2>');
  var st = $('#st');
  if (st) st.insertAdjacentHTML('afterend', '<div class="lv-mq" aria-hidden="true"><div class="tr">' +
    new Array(4).join('<span>Your choice</span><i></i><span class="o">Their blessing</span><i></i>') + '</div></div>');
  var mqw = $('.lv-mq');
  if (mqw) mqw.insertAdjacentHTML('beforeend', '<div class="tr b">' + new Array(4).join('<span>Two families</span><i></i><span class="o">One yes</span><i></i>') + '</div>');
  var mq = $('.lv-mq .tr'), mq2 = $('.lv-mq .tr.b');

  /* ---- hero dawn sky (Dusk): glows and clouds ---- */
  var n1 = $('#n1');
  if (n1) {
    n1.insertAdjacentHTML('afterbegin', '<div class="lv-sky" aria-hidden="true"><i class="g1"></i><i class="g2"></i><i class="hz"></i><b class="c1"></b><b class="c2"></b><b class="c3"></b></div>');
  }

  /* ---- one shared background (no seams between sections): glows + contour lines on a canvas.
         The lines drift with the scroll and bend around the pointer. Redrawn only when something moves. ---- */
  var bg = document.createElement('div'); bg.className = 'lv-bg'; bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = '<i class="a"></i><i class="b"></i><i class="c"></i><canvas></canvas>';
  B.insertBefore(bg, B.firstChild);
  var cvs = bg.querySelector('canvas'), ctx = cvs.getContext && cvs.getContext('2d');
  var W = 0, VH = 0, DPR = 1, CEN = [], PAR = .35;
  var mX = -9999, mY = -9999, sX = -9999, sY = -9999, mS = 0, sS = 0, drawQ = false, lastY = -1;
  function rnd(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function bgSize() {
    if (!ctx) return;
    DPR = Math.min(window.devicePixelRatio || 1, innerWidth < 861 ? 1 : 1.5);
    W = innerWidth; VH = innerHeight;
    cvs.width = Math.round(W * DPR); cvs.height = Math.round(VH * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    /* contour "hills" spread down a world as tall as the page moves at PAR speed */
    var worldH = document.documentElement.scrollHeight * PAR + VH + 400, n = Math.ceil(worldH / 520);
    CEN = [];
    for (var i = 0; i < n; i++) {
      var C = { x: W * (i % 2 ? .78 : .2) + (rnd(i) - .5) * W * .25, y: i * 520 + rnd(i + 9) * 160 - 120, p: rnd(i + 3) * 6, q: rnd(i + 5) * 6, rr: 300 + rnd(i + 7) * 120, rings: [] };
      var path = window.Path2D ? new Path2D() : null;
      for (var r = 26; r < C.rr; r += 24) {      /* each ring's points, around (0,0); computed once */
        var N = Math.min(240, Math.max(60, r * .7 | 0)), pts = new Float32Array((N + 1) * 2);
        for (var k = 0; k <= N; k++) {
          var t = k / N * 6.2832, w = 1 + .17 * Math.sin(3 * t + C.p + r * .013) + .08 * Math.sin(5 * t + C.q) + .03 * Math.sin(9 * t + r * .05);
          pts[k * 2] = Math.cos(t) * r * w * 1.2; pts[k * 2 + 1] = Math.sin(t) * r * w * .78;
        }
        if (path) curve(path, pts, 0, 0);
        C.rings.push(pts);
      }
      C.path = path; CEN.push(C);
    }
    queueDraw();
  }
  var BASE = 'rgba(76,60,196,.13)';
  /* draw a closed ring as one smooth curve: each point is a control point, the curve passes through the midpoints */
  function curve(g, P, ox, oy) {
    var L = P.length - 2;   /* last point repeats the first */
    var mx = (P[L - 2] + P[0]) / 2 + ox, my = (P[L - 1] + P[1]) / 2 + oy;
    g.moveTo(mx, my);
    for (var k = 0; k < L; k += 2) {
      var nx = k + 2 < L ? k + 2 : 0;
      g.quadraticCurveTo(P[k] + ox, P[k + 1] + oy, (P[k] + P[nx]) / 2 + ox, (P[k + 1] + P[nx + 1]) / 2 + oy);
    }
  }
  var TMP = new Float32Array(2 * 242);
  function draw() {
    drawQ = false;
    if (!on || !ctx) return;
    sX += (mX - sX) * .14; sY += (mY - sY) * .14; sS += (mS - sS) * .1;
    /* the bulge: each point moves away from the pointer by (its offset × a smooth bell curve),
       so the lines swell around the cursor without corners */
    var off = scrollY * PAR, R2 = 220 * 220, pull = .7 * sS, gr = null;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, VH);
    ctx.lineWidth = 1;
    if (sS > .02) {   /* lines near the pointer get darker, fading out over ~320px */
      gr = ctx.createRadialGradient(sX, sY, 0, sX, sY, 320);
      gr.addColorStop(0, 'rgba(76,60,196,' + (.13 + .32 * sS).toFixed(3) + ')'); gr.addColorStop(1, BASE);
    }
    for (var c = 0; c < CEN.length; c++) {
      var C = CEN[c], cy = C.y - off;
      if (cy < -C.rr - 40 || cy > VH + C.rr + 40) continue;
      var near = pull > .005 && Math.abs(sX - C.x) < C.rr * 1.25 + 420 && Math.abs(sY - cy) < C.rr * .8 + 420;
      if (!near && C.path) {     /* far from the pointer: draw the cached shape, just moved into place */
        ctx.setTransform(DPR, 0, 0, DPR, C.x * DPR, cy * DPR);
        ctx.strokeStyle = BASE; ctx.stroke(C.path);
        ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
        continue;
      }
      ctx.strokeStyle = gr || BASE;
      ctx.beginPath();
      for (var q = 0; q < C.rings.length; q++) {
        var P = C.rings[q], L = P.length, D = TMP.length >= L ? TMP : (TMP = new Float32Array(L));
        for (var k = 0; k < L; k += 2) {
          var x = C.x + P[k], y = cy + P[k + 1], dx = x - sX, dy = y - sY, d2 = dx * dx + dy * dy;
          if (d2 < R2 * 6) { var f = pull * Math.exp(-d2 / R2); x += dx * f; y += dy * f; }
          D[k] = x; D[k + 1] = y;
        }
        curve(ctx, D.length === L ? D : D.subarray(0, L), 0, 0);
      }
      ctx.stroke();
    }
    if (Math.abs(mX - sX) > .5 || Math.abs(mY - sY) > .5 || Math.abs(mS - sS) > .01) queueDraw();
  }
  function queueDraw() { if (!drawQ) { drawQ = true; requestAnimationFrame(draw); } }
  var idleT = 0;
  if (!reduce) {
    addEventListener('pointermove', function (e) {
      if (!on) return;
      if (sX < -999) { sX = e.clientX; sY = e.clientY; }
      mX = e.clientX; mY = e.clientY; mS = 1;
      clearTimeout(idleT); idleT = setTimeout(function () { mS = .35; queueDraw(); }, 1400);
      queueDraw();
    }, { passive: true });
    document.addEventListener('pointerleave', function () { mS = 0; queueDraw(); });
  }

  /* ---- smooth mouse-wheel scrolling in Light mode (trackpads and touch keep their own) ---- */
  var sT = null, sR = 0, myY = -1, lastT = 0;
  function sTick(now) {
    sR = 0; if (sT == null) { lastT = 0; return; }
    var dt = lastT ? Math.min(64, now - lastT) : 16.7; lastT = now;
    var d = sT - scrollY;
    if (Math.abs(d) < .6) { scrollTo({ top: sT, behavior: 'instant' }); sT = null; lastT = 0; return; }
    /* time-based easing: the same feel on 60 Hz, 120 Hz or a busy frame */
    myY = scrollY + d * (1 - Math.pow(.88, dt / 16.7));
    scrollTo({ top: myY, behavior: 'instant' }); sR = requestAnimationFrame(sTick);
  }
  /* any other scroll (a link, the scrollbar, a key) cancels the glide */
  addEventListener('scroll', function () { if (sT != null && Math.abs(scrollY - myY) > 3) sT = null; }, { passive: true });
  addEventListener('pointerdown', function () { sT = null; }, { passive: true });
  addEventListener('wheel', function (e) {
    if (!on || reduce || e.ctrlKey || e.defaultPrevented) return;
    if (e.deltaMode === 0 && (e.deltaX !== 0 || Math.abs(e.deltaY) < 50 || !Number.isInteger(e.deltaY))) { sT = null; return; }
    if (e.target.closest && e.target.closest('dialog,input,textarea,select,.mnav')) return;
    var dl = document.getElementById('dlg'); if (dl && dl.open) return;
    e.preventDefault();
    var max = document.documentElement.scrollHeight - innerHeight;
    sT = Math.max(0, Math.min(max, (sT == null ? scrollY : sT) + e.deltaY * (e.deltaMode === 1 ? 34 : e.deltaMode === 2 ? innerHeight : 1)));
    if (!sR) sR = requestAnimationFrame(sTick);
  }, { passive: false });
  /* keyboard scrolling uses the same glide as the mouse wheel */
  var held = false;
  addEventListener('keydown', function (e) {
    if (!on || reduce || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) { sT = null; return; }
    var k = e.key, t = e.target, vh = innerHeight, d = 0;
    var typing = t && t.closest && t.closest('input,textarea,select,[contenteditable=""],[contenteditable="true"],dialog,[role=radiogroup],[role=slider]');
    if (typing) { sT = null; return; }
    var ctl = t && t.closest && t.closest('button,a,[role=button],[role=switch],[role=radio],label');
    if (k === 'ArrowDown') d = 140; else if (k === 'ArrowUp') d = -140;
    else if (k === 'PageDown') d = vh * .85; else if (k === 'PageUp') d = -vh * .85;
    else if (k === ' ' || k === 'Spacebar') { if (ctl) return; d = (e.shiftKey ? -1 : 1) * vh * .85; }
    else if (k === 'Home') d = -1e7; else if (k === 'End') d = 1e7;
    else { sT = null; return; }
    var dl = document.getElementById('dlg'); if (dl && dl.open) return;
    e.preventDefault();
    var max = document.documentElement.scrollHeight - vh, base = sT == null ? scrollY : sT, next = base + d;
    /* a held key (auto-repeat) may lead the page by only a short way, so it moves steadily and stops when released */
    if (e.repeat) held = true;
    if (e.repeat && Math.abs(d) < 1e6) { var lead = Math.abs(d) * 1.6; next = Math.max(scrollY - lead, Math.min(scrollY + lead, next)); }
    sT = Math.max(0, Math.min(max, next));
    if (!sR) sR = requestAnimationFrame(sTick);
  });
  /* key released: aim at just past where the page is now, so it settles at once instead of sliding on */
  addEventListener('keyup', function (e) {
    if (!held || sT == null || ['ArrowDown', 'ArrowUp'].indexOf(e.key) < 0) { held = false; return; }
    held = false;
    var dir = sT > scrollY ? 1 : -1; sT = Math.round(scrollY + dir * Math.min(Math.abs(sT - scrollY), 90));
  });

  /* ---- footer: giant wordmark ---- */
  var ft = $('#ft');
  if (ft) ft.insertAdjacentHTML('beforeend', '<div class="lv-word" aria-hidden="true">Soulvved</div>');

  /* hero headline: one mask per line */
  var h1 = $('#n1 h1');
  if (h1 && !h1.querySelector('.lv-ln')) {
    h1.innerHTML = h1.innerHTML.split(/<br\s*\/?>/i).map(function (p) { return '<span class="lv-ln"><span>' + p + '</span></span>'; }).join('');
  }

  /* the heading added above shows up like the others */
  if ('IntersectionObserver' in window) {
    /* watch the heading's parent: a fully clipped heading never counts as visible */
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.__lvh.forEach(function (h) { h.classList.add('in'); }); io.unobserve(e.target); } }); }, { threshold: .15 });
    $$('.lv-sth, #nm h2.rv').forEach(function (h) { var p = h.parentElement; (p.__lvh = p.__lvh || []).push(h); io.observe(p); });
  }

  /* ---- mode switch ---- */
  var on = false;
  function sync() {
    var want = isLight();
    if (want === on) return;
    on = want;
    B.classList.toggle('lv', on);
    if (on) { measure(); bgSize(); tick(); } else { COV.forEach(function (p) { p.c.style.visibility = ''; }); }
  }
  new MutationObserver(sync).observe(B, { attributes: true, attributeFilter: ['class'] });

  if (!reduce) B.classList.add('lv-anim');
  function heroIn() { B.classList.add('lv-hero'); }
  if (H.classList.contains('lo')) setTimeout(heroIn, 150);
  else new MutationObserver(function (m, o) { if (H.classList.contains('lo')) { o.disconnect(); setTimeout(heroIn, 150); } })
    .observe(H, { attributes: true, attributeFilter: ['class'] });
  setTimeout(heroIn, 12000);

  /* ---- scroll-driven values ---- */
  var T = {}, last = {};
  var els = { wy: $('#wy'), n1: $('#n1'), tw: $('#tw'), te: te, hw: $('#hw'), story: $('#story'), n7: $('#n7'), st: st, mq: $('.lv-mq') };
  /* cover pairs (Lando): [stays put, slides over it] */
  var COV = [['#n1', '#wy'], ['#it', '#hw'], ['.lv-mq', '#n7'], ['#n8', '#ft']].map(function (p) { return { c: $(p[0]), v: $(p[1]), top: 0 }; }).filter(function (p) { return p.c && p.v; });
  var desk = function () { return innerWidth > 860 && !reduce; };
  function measure() {
    var y = scrollY;
    COV.forEach(function (p) { p.c.classList.remove('lv-cov'); });   /* measure from the normal flow */
    Object.keys(els).forEach(function (k) { var e = els[k]; if (!e) return; var r = e.getBoundingClientRect(); T[k] = { top: r.top + y, h: r.height }; });
    var useCov = on && desk();
    COV.forEach(function (p) {
      p.top = p.v.getBoundingClientRect().top + y;
      p.c.classList.toggle('lv-cov', useCov);
      p.v.classList.toggle('lv-over', useCov);
      p.c.style.top = useCov ? Math.round(innerHeight - p.c.offsetHeight) + 'px' : '';
      if (!useCov) { p.c.style.removeProperty('--cv'); p.c.style.visibility = ''; }
    });
    var sh = document.documentElement.scrollHeight;
    if (on && (sh !== lastSH || innerWidth !== W || innerHeight !== VH)) { lastSH = sh; bgSize(); }
  }
  var lastSH = 0;
  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  /* 0 when the element's top is at a × viewport height, 1 when it reaches b × viewport height */
  function prog(k, a, b) { var t = T[k]; if (!t) return 1; var vh = innerHeight, top = t.top - scrollY; return clamp((vh * a - top) / (vh * (a - b))); }
  function set(el, name, v) { v = Math.round(v * 1000) / 1000; var key = name + (el && el.id); if (last[key] === v) return; last[key] = v; el.style.setProperty(name, v); }
  var queued = false;
  function tick() {
    queued = false;
    if (!on) return;
    B.classList.toggle('lv-sc', scrollY > 24);
    if (reduce) { ['tw', 'st'].forEach(function (k) { els[k] && els[k].style.setProperty(k === 'tw' ? '--tp' : '--f', 1); }); if (te) te.style.setProperty('--p', 1); return; }
    var vh = innerHeight;
    var hh = clamp(scrollY / (vh * .85));
    if (els.n1) set(els.n1, '--h', hh);
    if (els.wy) set(els.wy, '--w1', hh);
    set(bg, '--sp', clamp(scrollY / Math.max(1, document.documentElement.scrollHeight - vh)));
    queueDraw();
    if (els.tw) set(els.tw, '--tp', prog('tw', .95, .3));
    if (te) set(te, '--p', prog('te', .9, .35));
    if (els.hw) { var e = 1 - prog('hw', 1, .45); set(els.hw, '--e', e); if (els.story) set(els.story, '--e', e); }
    if (els.n7) set(els.n7, '--e7', 1 - prog('n7', 1, .5));
    if (els.st) set(els.st, '--f', prog('st', .75, .15));
    if (mq && T.mq) {
      var x = (scrollY - T.mq.top + vh) * -.35;
      mq.style.transform = 'translate3d(' + Math.round(x) + 'px,0,0)';
      if (mq2) mq2.style.transform = 'translate3d(' + Math.round(-x - mq2.offsetWidth * .4) + 'px,0,0)';
    }
    if (desk()) COV.forEach(function (p) {
      var cv = p.c === els.n1 ? hh : clamp((scrollY + vh - p.top) / vh);
      set(p.c, '--cv', cv);
      var hid = cv >= .999 ? 'hidden' : '';   /* fully covered: hide it so it can't show through later light sections */
      if (p.c.style.visibility !== hid) p.c.style.visibility = hid;
    });
  }
  function onScroll() { if (!queued) { queued = true; requestAnimationFrame(tick); } }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', function () { measure(); onScroll(); });
  addEventListener('load', function () { measure(); onScroll(); });
  setTimeout(function () { measure(); onScroll(); }, 9000);
  if (window.ResizeObserver) new ResizeObserver(function () { measure(); onScroll(); }).observe(document.getElementById('nm') || B);

  sync();
})();
