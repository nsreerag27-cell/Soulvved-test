/* =====================================================================
   V117 · GENZ MODE MOTION ENGINE (vanilla JS, no libraries)
   The V115 motion language, in GenZ clothes. Runs only while GenZ is on
   (body.genz → body.gx). Switching back undoes everything it changed.
   Left alone: the hero chat, the chai rant booth, the sticky notes, the
   music player, the loader, the toggles and the waitlist.
   Loaded before light.js on purpose, so that when the mode changes this
   file restores its text swaps before Light mode starts its own work.
   ===================================================================== */
(function () {
  'use strict';
  var B = document.body, H = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var mm = function (q) { return !!(window.matchMedia && matchMedia(q).matches); };
  var reduce = mm('(prefers-reduced-motion: reduce)');
  var fine = mm('(pointer: fine)');
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var p3io = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var on = false, chapters = [];
  function want() { return B.classList.contains('genz'); }
  function desk() { return innerWidth > 860; }
  function el(tag, attrs, html) { var e = document.createElement(tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; }

  /* ---------------- static pieces (hidden by CSS outside GenZ) ---------------- */
  var dot = el('div', { id: 'gx-dot', 'aria-hidden': 'true' }), ring = el('div', { id: 'gx-ring', 'aria-hidden': 'true' }, '<span></span>');
  var wipe = el('div', { id: 'gx-wipe', 'aria-hidden': 'true' }), wipe2 = el('div', { id: 'gx-wipe2', 'aria-hidden': 'true' }), wt = el('div', { id: 'gx-wt', 'aria-hidden': 'true' });
  var menu = el('div', { class: 'gx-menu-p', id: 'gxmenu', role: 'dialog', 'aria-label': 'Menu', hidden: '' });
  var prog = el('div', { class: 'gx-prog', 'aria-hidden': 'true' }, '<i></i>');
  [prog, wipe, wipe2, wt, menu, ring, dot].forEach(function (x) { B.appendChild(x); });
  var nav = $('nav'), nr = nav && $('.nr', nav), logo = nav && $('.lgk', nav);
  var burger = el('button', { class: 'gx-burger', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'gxmenu' }, '<span class="gxt">Menu</span><span class="bars"><i></i><i></i></span>');
  if (nr) nr.appendChild(burger);
  var mq = el('div', { class: 'gx-mq', 'aria-hidden': 'true' });
  var words = ['You pick', 'The fam blesses', 'Families meet', 'No surprise rishta ambush'];
  var grp = '<div class="mq-g">' + words.concat(words).map(function (w) { return '<span>' + w + '</span>'; }).join('') + '</div>';
  mq.innerHTML = '<div class="mq">' + grp + grp + '</div>';
  var gsf = $('#gsf'); if (gsf) gsf.after(mq);

  /* ---------------- GenZ words in shared places (nav, footer, waitlist) ---------------- */
  var SWAP = [
    ['nav .btn.sm', 'Get in early'],
    ['#mnav .btn[data-join]', 'Get in early'],
    ['.ft .ft-btn', 'Get in early'],
    ['.ft h2', 'Find your person.<br>Bring the whole fam.'],
    ['#fm h3', 'Get in early']
  ];
  var swapT = 0;
  function swapIn() {
    clearTimeout(swapT);
    /* a tick later, so Light mode has finished undoing its own text effects */
    swapT = setTimeout(function () {
      if (!on) return;
      SWAP.forEach(function (p) { $$(p[0]).forEach(function (e) { if (e.__gxo == null) { e.__gxo = e.innerHTML; e.innerHTML = p[1]; } }); });
      var fh = $('.ft h2'); if (fh) { fh.classList.add('gj'); letters(fh); reveal(fh); }
    }, 0);
  }
  function swapOut() {
    clearTimeout(swapT);
    SWAP.forEach(function (p) { $$(p[0]).forEach(function (e) { if (e.__gxo != null) { e.innerHTML = e.__gxo; e.__gxo = null; } }); });
    var fh = $('.ft h2'); if (fh) { fh.classList.remove('gj', 'gx-rv', 'gx-in', 'gx-done'); if (fh.__gxa) { fh.removeAttribute('aria-label'); fh.__gxa = 0; } }
  }

  /* ---------------- letters (same .wd/.ch split as the GenZ headings) ---------------- */
  function letters(h) {
    if ($('.ch', h)) return;
    if (!h.getAttribute('aria-label')) { var tmp = document.createElement('div'); tmp.innerHTML = h.innerHTML.replace(/<br\s*\/?>/gi, ' '); h.setAttribute('aria-label', tmp.textContent.replace(/\s+/g, ' ').trim()); h.__gxa = 1; }
    (function walk(n) {
      Array.prototype.slice.call(n.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var f = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (w) {
            if (!w) return;
            if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(' ')); return; }
            var wd = el('span', { class: 'wd', 'aria-hidden': 'true' });
            Array.prototype.forEach.call(w, function (ch) { var s = document.createElement('span'); s.className = 'ch'; s.textContent = ch; wd.appendChild(s); });
            f.appendChild(wd);
          });
          c.replaceWith(f);
        } else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c);
      });
    })(h);
  }
  function index(h) { $$('.ch', h).forEach(function (c, i) { c.style.setProperty('--ci', Math.min(i, 40)); }); }

  /* ---------------- reveals ---------------- */
  var io = null;
  function reveal(h) {
    if (!B.classList.contains('gx-anim') || !io) return;
    index(h); h.classList.add('gx-rv'); h.classList.remove('gx-in', 'gx-done'); io.observe(h);
  }
  function observe() {
    if (io) io.disconnect();
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var t = e.target; t.classList.add('gx-in'); io.unobserve(t);
        if (t.classList.contains('gx-rv')) setTimeout(function () { t.classList.add('gx-done'); }, 1500);
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    $$('#gm .gx-s h2.gj, #g5h, #g6h').forEach(reveal);
    var hh = $('#gh-t'); if (hh) reveal(hh);
  }

  /* ---------------- chapters ---------------- */
  function getChapters() {
    return $$('#gm > section[data-gdot]').filter(function (s) { return !s.hidden && s.getClientRects().length; });
  }
  var NOEYE = { g1: 1, gstory: 1, g5: 1 }, NOCLIP = { g1: 1, gstory: 1, g5: 1 };
  var gdHTML = null;
  function buildChrome() {
    $$('.gx-gen').forEach(function (x) { x.remove(); });
    chapters = getChapters();
    chapters.forEach(function (s, i) {
      var n = pad(i + 1), label = s.dataset.gdot;
      s.dataset.gxn = n;
      if (!NOEYE[s.id]) {
        var w = $(':scope > .gx-w', s) || s;
        var nx = chapters[i + 1];
        if (nx) {
          var a = el('a', { class: 'gx-next gx-gen', href: '#' + nx.id, 'data-gxgo': nx.id, 'data-gxcur': 'Next' },
            '<span><small>Next up</small>' + nx.dataset.gdot + '</span><i aria-hidden="true">→</i>');
          if (s.id === 'ghw') { var end = $('.ghw-end', s); if (end) end.appendChild(a); }
          else w.appendChild(a);
        }
      }
    });
    /* side index: one square per chapter */
    var gd = $('#gd');
    if (gd) {
      if (gdHTML == null) gdHTML = gd.innerHTML;
      gd.innerHTML = chapters.map(function (s, i) { return '<a href="#' + s.id + '" aria-label="' + s.dataset.gdot + '"' + (i ? '' : ' class="on"') + '></a>'; }).join('');
    }
    /* menu */
    menu.innerHTML = '<div class="gx-mg"><div class="gx-mn" role="navigation" aria-label="Sections">' + chapters.map(function (s, i) {
      return '<a class="gx-ml gx-mi" href="#' + s.id + '" data-gxgo="' + s.id + '"><span class="t">' + s.dataset.gdot + '</span></a>';
    }).join('') + '</div><div class="gx-ms"><div class="gx-mi"><h4>Pages</h4>' +
      $$('#mnav a[data-pg]').map(function (a) { return '<a href="' + a.getAttribute('href') + '">' + a.textContent + '</a>'; }).join('') +
      '</div><div class="gx-mi"><button class="gbtn" type="button" id="gxmjoin">Get in early</button></div></div></div>';
    $('#gxmjoin', menu).onclick = function () { closeMenu(function () { var j = $('nav [data-join]'); if (j) j.click(); }); };
    $$('[data-gxgo]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); var id = a.dataset.gxgo; if (menuOpen) closeMenu(function () { go(id); }); else go(id); }; });
    /* cursor labels */
    $$('[data-join]').forEach(function (b) { b.setAttribute('data-gxcur', 'Join'); });
    $$('#gm .glink[href^="#"]').forEach(function (b) { b.setAttribute('data-gxcur', 'How'); b.setAttribute('data-gxgo', b.getAttribute('href').slice(1)); b.onclick = function (e) { e.preventDefault(); go(b.dataset.gxgo); }; });
    var rs = $('#gm .gwy-card .gbtn'); if (rs) rs.setAttribute('data-gxcur', 'Read');
    var sp = $('#gspill'); if (sp) sp.setAttribute('data-gxcur', 'Spill');
    observe();
    layoutGallery();
  }

  /* ---------------- intent picker (looks only, like Normal mode) ---------------- */
  (function () {
    var bs = $$('#git .git-c'); if (!bs.length) return;
    function pick(b) { bs.forEach(function (x) { x.setAttribute('aria-checked', x === b ? 'true' : 'false'); x.tabIndex = x === b ? 0 : -1; }); }
    bs.forEach(function (b, k) {
      b.tabIndex = b.getAttribute('aria-checked') === 'true' ? 0 : -1;
      b.addEventListener('click', function () { pick(b); });
      b.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0; if (!d) return; e.preventDefault(); var n = bs[(k + d + bs.length) % bs.length]; n.focus(); pick(n); });
    });
  })();

  /* ---------------- "Spill the tea" opens the chai glass (its own tap target) ---------------- */
  (function () {
    var b = $('#gspill'); if (!b) return;
    b.addEventListener('click', function () {
      var sec = $('#g5'), hit = sec && $('.chai-hit', sec), ed = sec && $('.chai-ed', sec);
      if (hit && !hit.hidden && hit.getClientRects().length) hit.click();
      else if (ed) ed.focus();
      else if (sec) sec.scrollIntoView({ block: 'center' });
    });
  })();

  /* ---------------- smooth wheel scroll (lerp .1) ---------------- */
  var sTarget = scrollY, sCur = scrollY, smoothing = false, locked = false, setY = -1;
  function maxY() { return H.scrollHeight - innerHeight; }
  addEventListener('wheel', function (e) {
    if (!on || reduce || !fine || e.ctrlKey) return;
    if (locked) { e.preventDefault(); return; }
    if (e.target.closest && e.target.closest('dialog, textarea, [contenteditable], .gx-menu-p, .nts-view, .rthx-w, .mnav, #mnav')) return;
    var d = $('#dlg'); if (d && d.open) return;
    e.preventDefault();
    if (!smoothing) sTarget = sCur = scrollY;
    sTarget = clamp(sTarget + e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1), 0, maxY());
    smoothing = true;
  }, { passive: false });
  function jumpTo(y) { smoothing = false; sTarget = sCur = y; scrollTo({ top: y, behavior: 'instant' }); }
  /* other GenZ code (logo, story dots, anchors) glides through here */
  window.__gxTo = function (y) { if (!on) return; if (reduce) { jumpTo(y); return; } if (!smoothing) sCur = scrollY; sTarget = clamp(y, 0, maxY()); smoothing = true; };
  ['keydown', 'pointerdown', 'touchstart'].forEach(function (t) { addEventListener(t, function (e) { if (t === 'keydown' && ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].indexOf(e.key) < 0) return; if (t === 'pointerdown' && e.pointerType === 'mouse' && e.button !== 1) return; smoothing = false; }, { passive: true }); });

  /* ---------------- pinned "how it works" gallery ---------------- */
  function layoutGallery() {
    var s = $('#ghw'), tr = s && $('.ghw-tr', s);
    var pin = on && !reduce && desk() && !!tr;
    B.classList.toggle('gx-pin', pin);
    if (!s) return;
    if (!pin) { s.style.height = ''; if (tr) tr.style.transform = ''; return; }
    tr.style.transform = '';
    var dist = Math.max(0, tr.scrollWidth - innerWidth);
    s.__dist = dist;
    s.style.height = Math.round(innerHeight + dist * 1.3) + 'px';
  }

  /* ---------------- the frame loop ---------------- */
  var lastY = scrollY, vel = 0, sk = 0, mxp = 0, mqw = 0, g1 = $('#g1'), ghw = $('#ghw');
  function frame() {
    if (!on) return;
    var y = scrollY, vh = innerHeight;
    if (smoothing) {
      if (setY >= 0 && Math.abs(y - setY) > 3) { smoothing = false; }   /* something else scrolled the page: let it win */
      else { sCur += (sTarget - sCur) * .1; if (Math.abs(sTarget - sCur) < .5) { sCur = sTarget; smoothing = false; } scrollTo({ top: sCur, behavior: 'instant' }); y = sCur; setY = scrollY; }
    } else setY = -1;
    var v = y - lastY; lastY = y; if (Math.abs(v) > 300) v = 0; /* a jump, not a scroll */ vel += (v - vel) * .3;
    var anim = B.classList.contains('gx-anim');
    if (anim) {
      var t = clamp(vel * .18, -7, 7); sk += (t - sk) * .12; H.style.setProperty('--gsk', Math.abs(sk) < .01 ? '0deg' : sk.toFixed(2) + 'deg');
      if (g1) { var hp = clamp(y / Math.max(1, g1.offsetHeight), 0, 1); g1.style.scale = hp > 0 ? (1 - .1 * hp).toFixed(4) : ''; }
      var m = $('.mq', mq); if (m) { if (!mqw) mqw = m.firstElementChild.offsetWidth; mxp -= .9 + Math.min(Math.abs(vel), 60) * .35; if (mqw && mxp <= -mqw) mxp += mqw; m.style.transform = 'translate3d(' + mxp.toFixed(1) + 'px,0,0)'; }
    }
    var th = 'dark', cur = 0, cth = 'dark';
    chapters.forEach(function (s, i) {
      var r = s.getBoundingClientRect();
      if (r.top <= vh * .55) cur = i;
      if (r.top <= my && r.bottom > my) cth = s.dataset.gxt || 'dark';
      if (!anim || r.top > vh || r.bottom < 0) return;
      if (NOCLIP[s.id]) return;
      var q = clamp((vh * .98 - r.top) / (vh * .78), 0, 1);
      var cp = q >= 1 ? '' : 'inset(' + (90 * (1 - q)).toFixed(1) + 'px ' + (4 * (1 - q)).toFixed(2) + 'vw 0px ' + (4 * (1 - q)).toFixed(2) + 'vw round ' + (56 * (1 - q)).toFixed(1) + 'px)';
      if (s.style.clipPath !== cp) s.style.clipPath = cp;
    });
    if (ghw && B.classList.contains('gx-pin')) {
      var tr = $('.ghw-tr', ghw), rr = ghw.getBoundingClientRect(), d = ghw.__dist || 0;
      var gp = d ? clamp(-rr.top / (d * 1.3), 0, 1) : 0;
      tr.style.transform = 'translate3d(' + (-gp * d).toFixed(1) + 'px,0,0)';
    }
    var ft = $('.ft'); if (ft && ft.getBoundingClientRect().top <= my) cth = 'paper';
    if (B.dataset.gxc !== cth) B.dataset.gxc = cth;
    var pi = $('i', prog); if (pi) pi.style.transform = 'scaleX(' + (y / Math.max(1, maxY())).toFixed(4) + ')';
    var gd = $('#gd'); if (gd) { var cid = '#' + (chapters[cur] && chapters[cur].id); for (var k = 0; k < gd.children.length; k++) { var x = gd.children[k], w2 = x.getAttribute('href') === cid; if (x.classList.contains('on') !== w2) x.classList.toggle('on', w2); } }
    if (curOn) { cdx += (mx - cdx) * .45; cdy += (my - cdy) * .45; crx += (mx - crx) * .16; cry += (my - cry) * .16; dot.style.transform = 'translate(' + cdx + 'px,' + cdy + 'px)'; ring.style.transform = 'translate(' + crx + 'px,' + cry + 'px)'; }
    requestAnimationFrame(frame);
  }
  addEventListener('resize', function () { clearTimeout(frame.rt); frame.rt = setTimeout(function () { if (!on) return; mqw = 0; B.classList.toggle('gx-cur', curOn && desk()); var c = getChapters(); if (c.length !== chapters.length || c.some(function (s, i) { return s !== chapters[i]; })) rebuild(); else layoutGallery(); }, 250); });
  document.addEventListener('gx:rebuild', function () { if (on) rebuild(); });
  function rebuild() { restoreChapters(); buildChrome(); }

  /* ---------------- wipes between chapters ---------------- */
  var busy = false, variant = 0;
  function tween(dur, fn, ease, done) { var t0 = performance.now(); (function st(now) { var k = clamp((now - t0) / dur, 0, 1); fn((ease || p3io)(k)); if (k < 1) requestAnimationFrame(st); else if (done) done(); })(t0); }
  function skewClip(l, r) { wipe.style.clipPath = 'polygon(' + l + '% 0,' + r + '% 0,' + (r - 30) + '% 100%,' + (l - 30) + '% 100%)'; }
  function absTop(e) { return e.getBoundingClientRect().top + scrollY; }
  function go(id) {
    var target = document.getElementById(id); if (!target || busy) return;
    if (reduce) { jumpTo(absTop(target)); return; }
    busy = true; locked = true;
    var v = variant; variant = 1 - variant;
    wt.innerHTML = '<span>' + (target.dataset.gdot || '') + '</span>';
    wt.classList.toggle('v2', v === 1);
    var showT = function () { wt.animate([{ opacity: 0, transform: 'translateY(24px) rotate(-2deg)' }, { opacity: 1, transform: 'rotate(-2deg)' }], { duration: 400, easing: 'cubic-bezier(.25,.46,.45,.94)', fill: 'forwards' }); };
    var hideT = function (cb) { wt.animate([{ opacity: 1, transform: 'rotate(-2deg)' }, { opacity: 0, transform: 'translateY(-24px) rotate(-2deg)' }], { duration: 300, delay: 250, easing: 'cubic-bezier(.55,.085,.68,.53)', fill: 'forwards' }).onfinish = cb; };
    var finish = function () { skewClip(-30, -30); wipe2.style.clipPath = 'inset(100% 0 0 0)'; busy = false; locked = false; };
    var land = function () { jumpTo(absTop(target)); };
    if (v === 0) {
      tween(600, function (k) { skewClip(-30, -30 + 160 * k); }, null, function () {
        showT(); setTimeout(function () { land(); hideT(function () { tween(600, function (k) { skewClip(-30 + 160 * k, 130); }, null, finish); }); }, 300);
      });
    } else {
      tween(600, function (k) { wipe2.style.clipPath = 'inset(' + (100 - 100 * k) + '% 0 0 0)'; }, null, function () {
        showT(); setTimeout(function () { land(); hideT(function () { tween(600, function (k) { wipe2.style.clipPath = 'inset(0 0 ' + (100 * k) + '% 0)'; }, null, finish); }); }, 300);
      });
    }
  }

  /* ---------------- menu ---------------- */
  var menuOpen = false, menuBusy = false;
  function setBurger(t) { var s = $('.gxt', burger); if (s) s.textContent = t; }
  function openMenu() {
    if (menuOpen || menuBusy) return; menuOpen = true; menuBusy = true; locked = true;
    burger.classList.add('open'); burger.setAttribute('aria-expanded', 'true'); setBurger('Close'); B.classList.add('gx-menu');
    menu.hidden = false; H.style.overflow = 'hidden';
    var a = menu.animate([{ transform: 'translateY(-100%)' }, { transform: 'none' }], { duration: reduce ? 0 : 800, easing: 'cubic-bezier(.645,.045,.355,1)' });
    $$('.gx-mi', menu).forEach(function (x, i) { x.animate([{ opacity: 0, transform: 'translateY(60px)' }, { opacity: 1, transform: 'none' }], { duration: reduce ? 0 : 800, delay: reduce ? 0 : 400 + i * 60, easing: 'cubic-bezier(.215,.61,.355,1)', fill: 'both' }); });
    a.onfinish = function () { menuBusy = false; var f = $('.gx-ml', menu); if (f) f.focus(); };
  }
  function closeMenu(cb) {
    if (!menuOpen) { if (cb) cb(); return; }
    menuOpen = false; menuBusy = true;
    burger.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); setBurger('Menu'); B.classList.remove('gx-menu');
    var a = menu.animate([{ transform: 'none' }, { transform: 'translateY(-100%)' }], { duration: reduce ? 0 : 700, easing: 'cubic-bezier(.645,.045,.355,1)', fill: 'forwards' });
    a.onfinish = function () { menu.hidden = true; a.cancel(); H.style.overflow = ''; locked = false; menuBusy = false; burger.focus(); if (cb) cb(); };
  }
  burger.addEventListener('click', function () { menuOpen ? closeMenu() : openMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menuOpen) closeMenu(); });

  /* ---------------- cursor + magnetic buttons ---------------- */
  var curOn = false, mx = -200, my = -200, cdx = -200, cdy = -200, crx = -200, cry = -200;
  addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') { mx = e.clientX; my = e.clientY; } }, { passive: true });
  document.addEventListener('pointerover', function (e) {
    if (!curOn || !e.target.closest) return;
    var t = e.target.closest('[data-gxcur]'), l = e.target.closest('a,button,[role=radio],label,.st,.nt');
    ring.classList.toggle('big', !!t); ring.classList.toggle('link', !t && !!l);
    if (t) ring.firstChild.textContent = t.getAttribute('data-gxcur');
  });
  document.addEventListener('pointermove', function (e) {
    if (!curOn) return; var b = e.target.closest && e.target.closest('#gm .gbtn, .ft .ft-btn, .gx-ms .gbtn');
    $$('.gx-mag').forEach(function (x) { if (x !== b) { x.classList.remove('gx-mag'); x.style.translate = ''; } });
    if (!b) return; var r = b.getBoundingClientRect();
    b.classList.add('gx-mag');
    b.style.translate = ((e.clientX - (r.left + r.width / 2)) * .22).toFixed(1) + 'px ' + ((e.clientY - (r.top + r.height / 2)) * .22).toFixed(1) + 'px';
  }, { passive: true });

  /* ---------------- hero entrance (after the existing loader) ---------------- */
  function heroIn() {
    if (!on || B.classList.contains('gx-hero-in')) return;
    B.classList.add('gx-hero-in');
    if (reduce) return;
    $$('#g1 .gh-stats b').forEach(function (b) {
      var end = parseInt(b.textContent, 10); if (!(end > 0)) return; b.__gxv = end;
      tween(1800, function (k) { b.textContent = Math.round(end * k); }, function (t) { return 1 - Math.pow(1 - t, 2); }, function () { b.textContent = end; });
    });
  }
  function whenLoaded() { if (H.classList.contains('lo')) setTimeout(heroIn, 80); }
  new MutationObserver(whenLoaded).observe(H, { attributes: true, attributeFilter: ['class'] });

  /* ---------------- switch on / off with GenZ ---------------- */
  function restoreChapters() {
    $$('.gx-gen').forEach(function (x) { x.remove(); });
    $$('#gm > section').forEach(function (s) { s.style.clipPath = ''; delete s.dataset.gxn; });
    var gd = $('#gd'); if (gd && gdHTML != null) gd.innerHTML = gdHTML;
  }
  var failT = 0;
  function enable() {
    on = true; B.classList.add('gx'); B.classList.toggle('gx-anim', !reduce); curOn = fine && !reduce; B.classList.toggle('gx-cur', curOn && desk());
    buildChrome(); swapIn(); whenLoaded();
    clearTimeout(failT); failT = setTimeout(heroIn, 7000); /* failsafe: the hero never stays hidden */
    sTarget = sCur = lastY = scrollY; smoothing = false; requestAnimationFrame(frame);
  }
  function disable() {
    on = false; if (menuOpen) { menuOpen = false; menu.hidden = true; H.style.overflow = ''; burger.classList.remove('open'); setBurger('Menu'); B.classList.remove('gx-menu'); }
    locked = false; smoothing = false; curOn = false; busy = false;
    ['gx', 'gx-anim', 'gx-pin', 'gx-cur', 'gx-hero-in', 'gx-menu'].forEach(function (c) { B.classList.remove(c); });
    delete B.dataset.gxc; H.style.removeProperty('--gsk');
    swapOut(); restoreChapters();
    if (io) io.disconnect();
    $$('.gx-rv').forEach(function (h) { h.classList.remove('gx-rv', 'gx-in', 'gx-done'); });
    $$('[data-gxup]').forEach(function (x) { x.removeAttribute('data-gxup'); x.classList.remove('gx-in'); x.style.removeProperty('--gi'); });
    $$('[data-gxcur]').forEach(function (x) { x.removeAttribute('data-gxcur'); });
    $$('.gx-mag').forEach(function (x) { x.classList.remove('gx-mag'); x.style.translate = ''; });
    if (g1) g1.style.scale = '';
    if (ghw) { ghw.style.height = ''; var tr = $('.ghw-tr', ghw); if (tr) tr.style.transform = ''; }
    $$('#g1 .gh-stats b').forEach(function (b) { if (b.__gxv != null) b.textContent = b.__gxv; });
  }
  function sync() { var w = want(); if (w && !on) enable(); else if (!w && on) disable(); }
  new MutationObserver(sync).observe(B, { attributes: true, attributeFilter: ['class'] });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (on) { mqw = 0; layoutGallery(); } });
  sync();
})();
