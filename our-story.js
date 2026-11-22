/* =====================================================================
   OUR STORY · V120 PROTOTYPE
   - one background for the page: glows + contour lines that bend around the pointer
   - smooth mouse-wheel scrolling (trackpads and phones keep their own)
   - envelope opens on load (click, Enter or Space replays it)
   - reveals, line drawings, word-by-word fill, SOUL + WEDDING merge,
     falling dots in the funnel, the WhatsApp chain running sideways (desktop)
   Nothing moves with reduced motion. No libraries.
   PHOTOS in the shortlist are Unsplash placeholders, to replace before going live.
   ===================================================================== */
(function () {
  'use strict';
  var H = document.documentElement, B = document.body;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var U = function (id) { return 'url("https://images.unsplash.com/' + id + '?w=200&q=70&auto=format&fit=crop")'; };
  var PH = { meera: U('photo-1781674432861-741d7b20709b'), ananya: U('photo-1728141123512-87c415cecc9d'), diya: U('photo-1674278882093-3870ef98e826') };
  $$('.sl .ph').forEach(function (p) { p.style.setProperty('--ph', PH[p.getAttribute('data-ph')]); });

  /* every line drawing: measure each stroke as length 1, stagger them a little */
  $$('svg.ln').forEach(function (s) {
    $$('path,circle,rect', s).forEach(function (p, i) { if (!p.closest('.drops')) { p.setAttribute('pathLength', '1'); p.style.setProperty('--dl', (i * .12).toFixed(2) + 's'); } });
  });

  /* ---- reveals: elements and line drawings show once, when their block arrives ---- */
  var revealEls = $$('.rv, .sx, svg.ln');
  if (reduce || !('IntersectionObserver' in window)) revealEls.forEach(function (e) { e.classList.add('in'); });
  else {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    /* a fully clipped heading never counts as visible, so headings are watched through their parent */
    revealEls.forEach(function (e) {
      if (e.tagName === 'H2' && e.classList.contains('rv')) {
        var p = e.parentElement, o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { e.classList.add('in'); o.disconnect(); } }, { threshold: .1 });
        o.observe(p);
      } else io.observe(e);
    });
  }

  /* ---- envelope ---- */
  var env = $('#osenv');
  function openEnv() { env.classList.remove('op'); void env.offsetWidth; env.classList.add('op'); env.setAttribute('aria-label', 'Replay the invitation'); }
  if (env) {
    env.addEventListener('click', openEnv);
    if (reduce) env.classList.add('op');
    else if ('IntersectionObserver' in window) {   /* open when it is actually on screen (below the fold on phones) */
      var eo = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { eo.disconnect(); setTimeout(openEnv, 350); } }, { threshold: .6 });
      eo.observe(env);
    } else setTimeout(openEnv, 700);
  }

  /* ---- word-by-word fill ---- */
  var fills = $$('[data-fill]').map(function (el) {
    var t = el.textContent.trim(), w = t.split(/\s+/);
    el.setAttribute('aria-label', t);
    el.innerHTML = w.map(function (x, i) { return '<span class="w" aria-hidden="true" style="--k:' + i + '">' + x + '</span>'; }).join(' ');
    el.style.setProperty('--n', w.length);
    return el;
  });

  /* ---- funnel: 24 dots fall in, 10 make it through ---- */
  var drops = $('.drops');
  if (drops && !reduce) {
    var g = '', NS = 'http://www.w3.org/2000/svg';
    for (var i = 0; i < 24; i++) {
      var x = 34 + (i * 11.3) % 252, pass = i % 5 === 1 || i % 5 === 3, tx = (160 - x) * .86 + (i % 3 - 1) * 6;
      g += '<circle cx="' + x.toFixed(0) + '" cy="' + (70 + (i * 7) % 26) + '" r="3.2" class="' + (pass ? 'pass' : '') + '" style="--t:' + (-(i * .37) % 3.2).toFixed(2) + 's;--dx:' + tx.toFixed(0) + 'px;--dx2:' + (160 - x).toFixed(0) + 'px"></circle>';
    }
    drops.innerHTML = g;
  }

  /* ---- one shared background: contour lines that drift with the scroll and bend around the pointer ---- */
  var bg = $('.osbg'), cvs = bg && $('canvas', bg), ctx = cvs && cvs.getContext && cvs.getContext('2d');
  var W = 0, VH = 0, DPR = 1, CEN = [], PAR = .35, COL = '76,60,196', AL = .13;
  var mX = -9999, mY = -9999, sX = -9999, sY = -9999, mS = 0, sS = 0, drawQ = false, TMP = new Float32Array(484);
  function rnd(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function theme() { var d = H.classList.contains('dark'); COL = d ? '200,190,255' : '76,60,196'; AL = d ? .08 : .13; queueDraw(); }
  function curve(c, P) {
    var L = P.length - 2, mx = (P[L - 2] + P[0]) / 2, my = (P[L - 1] + P[1]) / 2;
    c.moveTo(mx, my);
    for (var k = 0; k < L; k += 2) { var nx = k + 2 < L ? k + 2 : 0; c.quadraticCurveTo(P[k], P[k + 1], (P[k] + P[nx]) / 2, (P[k + 1] + P[nx + 1]) / 2); }
  }
  function bgSize() {
    if (!ctx) return;
    DPR = Math.min(window.devicePixelRatio || 1, innerWidth < 861 ? 1 : 1.5);
    W = innerWidth; VH = innerHeight;
    cvs.width = Math.round(W * DPR); cvs.height = Math.round(VH * DPR);
    var n = Math.ceil((H.scrollHeight * PAR + VH + 400) / 520);
    CEN = [];
    for (var i = 0; i < n; i++) {
      var C = { x: W * (i % 2 ? .78 : .2) + (rnd(i + 40) - .5) * W * .25, y: i * 520 + rnd(i + 49) * 160 - 120, p: rnd(i + 43) * 6, q: rnd(i + 45) * 6, rr: 300 + rnd(i + 47) * 120, rings: [] };
      var path = window.Path2D ? new Path2D() : null;
      for (var r = 26; r < C.rr; r += 24) {
        var N = Math.min(240, Math.max(60, r * .7 | 0)), pts = new Float32Array((N + 1) * 2);
        for (var k = 0; k <= N; k++) {
          var t = k / N * 6.2832, w = 1 + .17 * Math.sin(3 * t + C.p + r * .013) + .08 * Math.sin(5 * t + C.q) + .03 * Math.sin(9 * t + r * .05);
          pts[k * 2] = Math.cos(t) * r * w * 1.2; pts[k * 2 + 1] = Math.sin(t) * r * w * .78;
        }
        if (path) curve(path, pts);
        C.rings.push(pts);
      }
      C.path = path; CEN.push(C);
    }
    queueDraw();
  }
  function draw() {
    drawQ = false; if (!ctx) return;
    sX += (mX - sX) * .14; sY += (mY - sY) * .14; sS += (mS - sS) * .1;
    var off = scrollY * PAR, R2 = 220 * 220, pull = .7 * sS, base = 'rgba(' + COL + ',' + AL + ')', gr = null;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, W, VH); ctx.lineWidth = 1;
    if (sS > .02) { gr = ctx.createRadialGradient(sX, sY, 0, sX, sY, 320); gr.addColorStop(0, 'rgba(' + COL + ',' + (AL + .3 * sS).toFixed(3) + ')'); gr.addColorStop(1, base); }
    for (var c = 0; c < CEN.length; c++) {
      var C = CEN[c], cy = C.y - off;
      if (cy < -C.rr - 40 || cy > VH + C.rr + 40) continue;
      var near = pull > .005 && Math.abs(sX - C.x) < C.rr * 1.25 + 420 && Math.abs(sY - cy) < C.rr * .8 + 420;
      if (!near && C.path) { ctx.setTransform(DPR, 0, 0, DPR, C.x * DPR, cy * DPR); ctx.strokeStyle = base; ctx.stroke(C.path); ctx.setTransform(DPR, 0, 0, DPR, 0, 0); continue; }
      ctx.strokeStyle = gr || base; ctx.beginPath();
      for (var q = 0; q < C.rings.length; q++) {
        var P = C.rings[q], L = P.length; if (TMP.length < L) TMP = new Float32Array(L);
        for (var k = 0; k < L; k += 2) {
          var x = C.x + P[k], y = cy + P[k + 1], dx = x - sX, dy = y - sY, d2 = dx * dx + dy * dy;
          if (d2 < R2 * 6) { var f = pull * Math.exp(-d2 / R2); x += dx * f; y += dy * f; }
          TMP[k] = x; TMP[k + 1] = y;
        }
        curve(ctx, TMP.subarray(0, L));
      }
      ctx.stroke();
    }
    if (Math.abs(mX - sX) > .5 || Math.abs(mY - sY) > .5 || Math.abs(mS - sS) > .01) queueDraw();
  }
  function queueDraw() { if (!drawQ) { drawQ = true; requestAnimationFrame(draw); } }
  var idleT = 0;
  if (!reduce) {
    addEventListener('pointermove', function (e) {
      if (sX < -999) { sX = e.clientX; sY = e.clientY; }
      mX = e.clientX; mY = e.clientY; mS = 1;
      clearTimeout(idleT); idleT = setTimeout(function () { mS = .35; queueDraw(); }, 1400);
      queueDraw();
    }, { passive: true });
    document.addEventListener('pointerleave', function () { mS = 0; queueDraw(); });
  }
  new MutationObserver(theme).observe(H, { attributes: true, attributeFilter: ['class'] });

  /* ---- smooth mouse-wheel scrolling ---- */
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
  addEventListener('wheel', function (e) {
    if (reduce || e.ctrlKey || e.defaultPrevented) return;
    if (e.deltaMode === 0 && (e.deltaX !== 0 || Math.abs(e.deltaY) < 50 || !Number.isInteger(e.deltaY))) { sT = null; return; }
    e.preventDefault();
    var max = H.scrollHeight - innerHeight;
    sT = Math.max(0, Math.min(max, (sT == null ? scrollY : sT) + e.deltaY * (e.deltaMode === 1 ? 34 : e.deltaMode === 2 ? innerHeight : 1)));
    if (!sR) sR = requestAnimationFrame(sTick);
  }, { passive: false });
  addEventListener('scroll', function () { if (sT != null && Math.abs(scrollY - myY) > 3) sT = null; }, { passive: true });
  /* keyboard scrolling uses the same glide as the mouse wheel */
  var held = false;
  addEventListener('keydown', function (e) {
    if (reduce || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) { sT = null; return; }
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
  addEventListener('pointerdown', function () { sT = null; }, { passive: true });

  /* ---- scroll-driven values ---- */
  var s3 = $('#s3'), s4 = $('#s4'), s5 = $('#s5'), track = $('#chain'), cpath = $('#chainpath'), cline = $('.s5-line');
  var desk = function () { return innerWidth >= 1024 && !reduce; };
  var M = {}, last = {};
  function top(el) { return el.getBoundingClientRect().top + scrollY; }
  function set(el, k, v) { v = Math.round(v * 1000) / 1000; var id = k + (el.id || el.className); if (last[id] === v) return; last[id] = v; el.style.setProperty(k, v); }

  /* the chain line: a tidy curve through the steps that tangles itself at the end */
  function chainPath() {
    if (!cpath || !track) return;
    var tr = track.getBoundingClientRect(), pts = $$('.chain li', track).map(function (li) { var r = li.getBoundingClientRect(); return [r.left - tr.left + r.width / 2, r.top - tr.top + r.height / 2]; });
    if (!pts.length) return;
    cline.setAttribute('viewBox', '0 0 ' + tr.width + ' ' + tr.height);
    var d = 'M' + pts[0][0] + ' ' + pts[0][1];
    for (var i = 1; i < pts.length; i++) {
      var a = pts[i - 1], b = pts[i], mx = (a[0] + b[0]) / 2, mess = i >= 5 ? (i - 4) * 14 : 0;
      d += ' C' + (mx + mess) + ' ' + (a[1] - mess) + ' ' + (mx - mess) + ' ' + (b[1] + mess) + ' ' + b[0] + ' ' + b[1];
      if (i >= 6) { var r = 10 + (i - 5) * 6; d += ' c' + r + ' ' + (-r) + ' ' + (2 * r) + ' ' + r + ' ' + 0 + ' ' + r * 1.4 + ' c' + (-r) + ' ' + (-r * .4) + ' ' + (-r * .6) + ' ' + (-r * 1.6) + ' 0 ' + (-r * 1.4); }
    }
    cpath.setAttribute('d', d); cpath.setAttribute('pathLength', '1');
  }

  function measure() {
    var d = desk();
    s3.classList.remove('cov'); s5.classList.remove('pinned');
    M.s3 = top(s3); M.s4 = top(s4);
    $$('[data-fill]').forEach(function (f, i) { M['f' + i] = top(f); });
    if (d) {
      s3.style.top = Math.round(innerHeight - s3.offsetHeight) + 'px';
      s3.classList.add('cov');
      /* pinned sideways run: section height = the sideways distance + one screen */
      var dist = Math.max(0, track.scrollWidth - innerWidth);
      M.dist = dist;
      s5.style.setProperty('--ph', Math.round(dist + innerHeight * 1.15) + 'px');
      s5.classList.add('pinned');
      M.s5 = top(s5);
    } else { s3.style.top = ''; s3.style.removeProperty('--cv'); s3.style.visibility = ''; }
    chainPath();
    var sh = H.scrollHeight; if (sh !== M.sh || innerWidth !== W || innerHeight !== VH) { M.sh = sh; bgSize(); }
    tick();
  }
  var queued = false;
  function tick() {
    queued = false;
    var vh = innerHeight, y = scrollY;
    set(bg, '--sp', clamp(y / Math.max(1, H.scrollHeight - vh)));
    queueDraw();
    if (reduce) { s3.style.setProperty('--q', 1); if (cline) cline.style.setProperty('--cp', 1); return; }
    fills.forEach(function (f, i) { var t = M['f' + i]; if (t != null) set(f, '--p', clamp((vh * .85 - (t - y)) / (vh * .55))); });
    /* SOUL + WEDDING come together as the section arrives */
    set(s3, '--q', clamp((vh * .95 - (M.s3 - y)) / (vh * .7)));
    if (desk()) {
      var cv = clamp((y + vh - M.s4) / vh);
      set(s3, '--cv', cv);
      var hid = cv >= .999 ? 'hidden' : ''; if (s3.style.visibility !== hid) s3.style.visibility = hid;
      var p = clamp((y - M.s5) / Math.max(1, (s5.offsetHeight - vh)));
      set(s5, '--tx', Math.round(p * M.dist));
      set(cline, '--cp', clamp(p * 1.15));
    } else if (cline) cline.style.setProperty('--cp', 1);
  }
  function onScroll() { if (!queued) { queued = true; requestAnimationFrame(tick); } }
  addEventListener('scroll', onScroll, { passive: true });
  var rT = 0;
  addEventListener('resize', function () { clearTimeout(rT); rT = setTimeout(measure, 120); });
  addEventListener('load', measure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  theme(); measure();
})();
