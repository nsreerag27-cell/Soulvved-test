/* =====================================================================
   V115 · LIGHT MODE MOTION ENGINE (vanilla JS, no libraries)
   Runs only while the page is in Light mode (body.lx). Switching to Dark or
   GenZ undoes everything it changed. The loader, toggles, waitlist, rant booth
   and 3D phone keep their own code; this file only adds design and motion.
   Timings and easings follow the reference: lerp .1 smooth scroll, power3 /
   power2 eases, 0.6s wipes, 0.8s menu, 1.1s hero lines, scrubbed section opens.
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
  var EASE = { p3io: function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; } };
  var THEMES = { n1: 'paper', wy: 'paper2', tw: 'paper', it: 'paper2', hw: 'paper', nhw: 'paper', n5: 'paper2', m5: 'paper2', sf: 'dark', st: 'paper', ie: 'paper2', n7: 'paper', n8: 'paper2' };
  var on = false, chapters = [];

  function isLight() { return !B.classList.contains('dark') && !B.classList.contains('genz'); }
  function desk() { return innerWidth > 860; }

  /* ---------------- static pieces (hidden by CSS outside Light mode) ---------------- */
  function el(tag, attrs, html) { var e = document.createElement(tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; }
  var dot = el('div', { id: 'lx-dot', 'aria-hidden': 'true' }), ring = el('div', { id: 'lx-ring', 'aria-hidden': 'true' }, '<span></span>');
  var wipe = el('div', { id: 'lx-wipe', 'aria-hidden': 'true' }), wipe2 = el('div', { id: 'lx-wipe2', 'aria-hidden': 'true' }), wt = el('div', { id: 'lx-wt', 'aria-hidden': 'true' });
  var vt = el('button', { id: 'lx-vt', type: 'button', 'aria-label': 'Switch the story cards between story and grid view' }, '<small>View</small><span class="lxr">Story</span>');
  var menu = el('div', { class: 'lx-menu-p', id: 'lxmenu', role: 'dialog', 'aria-label': 'Menu', hidden: '' });
  [wipe, wipe2, wt, vt, menu, ring, dot].forEach(function (x) { B.appendChild(x); });
  var nav = $('nav'), nr = nav && $('.nr', nav), logo = nav && $('.lgk', nav);
  var count = el('span', { class: 'lx-count', 'aria-hidden': 'true' }, '<b>01</b> / 01');
  if (logo) logo.after(count);
  var burger = el('button', { class: 'lx-burger', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'lxmenu' }, '<span class="lxr">Menu</span><span class="bars"><i></i><i></i></span>');
  if (nr) nr.appendChild(burger);
  var mq = el('div', { class: 'lx-mq', 'aria-hidden': 'true' });
  var words = ['Your choice', 'Their blessing', 'Families meet'], grp = '<div class="mq-g">' + words.concat(words).map(function (w) { return '<span>' + w + '</span>'; }).join('') + '</div>';
  mq.innerHTML = '<div class="mq">' + grp + grp + '</div>';
  var sf = $('#sf'); if (sf) sf.after(mq);

  /* ---------------- text roll (Light mode only; restored after) ---------------- */
  function rollText(node) {
    if (node.querySelector && node.querySelector(':scope > .roll')) return;
    var t = null; for (var i = 0; i < node.childNodes.length; i++) { var c = node.childNodes[i]; if (c.nodeType === 3 && c.nodeValue.trim()) { t = c; break; } }
    if (!t) return;
    var txt = t.nodeValue.trim(), r = el('span', { class: 'roll' });
    r.innerHTML = '<span class="r1"></span><span class="r2" aria-hidden="true"></span>';
    r.firstChild.textContent = txt; r.lastChild.textContent = txt;
    node.__lxr = { t: t, r: r }; t.replaceWith(r);
  }
  function unroll(node) { if (node.__lxr && node.__lxr.r.parentNode) node.__lxr.r.replaceWith(node.__lxr.t); node.__lxr = null; }
  function setRoll(node, txt) { var r = $('.lxr', node); if (r) r.textContent = txt; }
  function rollTargets() { return $$('#nm .btn:not(#cta):not(#m5cta), #nm .n-ghost, .ft .ft-btn, nav .btn.sm, .lx-ml .t, .lx-ms a'); }

  /* ---------------- word split for big headings ---------------- */
  function splitWords(h) {
    if (h.__lxo != null) return;
    h.__lxo = h.innerHTML;
    if (!h.getAttribute('aria-label')) { h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim()); h.__lxa = 1; }
    (function walk(n) {
      $$(':scope > *', n).forEach(walk);
      Array.prototype.slice.call(n.childNodes).forEach(function (c) {
        if (c.nodeType !== 3 || !c.nodeValue.trim()) return;
        var f = document.createDocumentFragment();
        c.nodeValue.split(/(\s+)/).forEach(function (w) {
          if (!w) return;
          if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(' ')); return; }
          var o = el('span', { class: 'w', 'aria-hidden': 'true' }); var i = document.createElement('span'); i.textContent = w; o.appendChild(i); f.appendChild(o);
        });
        c.replaceWith(f);
      });
    })(h);
  }
  function unsplit(h) { if (h.__lxo == null) return; h.innerHTML = h.__lxo; h.__lxo = null; if (h.__lxa) { h.removeAttribute('aria-label'); h.__lxa = 0; } h.classList.remove('lx-in'); }

  /* ---------------- hero lines ---------------- */
  var h1 = $('#n1 h1');
  function heroLines() {
    if (!h1 || h1.__lxo != null) return;
    h1.__lxo = h1.innerHTML;
    var parts = h1.innerHTML.split(/<br\s*\/?>/i);
    h1.innerHTML = parts.map(function (p) { return '<span class="lx-line"><span>' + p.trim() + '</span></span>'; }).join('');
  }
  function unHero() { if (h1 && h1.__lxo != null) { h1.innerHTML = h1.__lxo; h1.__lxo = null; } }

  /* ---------------- chapters: the visible sections, in order ---------------- */
  function getChapters() {
    return $$('#nm > section[data-dot]').filter(function (s) { return !s.hidden && s.getClientRects().length && getComputedStyle(s).display !== 'none'; });
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function wrapOf(s) { return $(':scope > .wrap', s) || s; }

  function buildChrome() {
    $$('.lx-gen').forEach(function (x) { x.remove(); });
    $$('.lx-hid').forEach(function (x) { x.classList.remove('lx-hid'); x.style.display = ''; });
    chapters = getChapters();
    var total = pad(chapters.length);
    count.innerHTML = '<b>01</b> / ' + total;
    chapters.forEach(function (s, i) {
      var n = pad(i + 1), label = s.dataset.dot;
      s.dataset.lxt = THEMES[s.id] || 'paper';
      s.dataset.lxn = n;
      /* giant outlined number behind the content */
      var g = el('span', { class: 'lx-ghost lx-gen', 'aria-hidden': 'true' }, n);
      (s.id === 'st' ? wrapOf(s) : s).prepend(g);
      /* eyebrow: number + section name (the hero keeps its pill) */
      if (s.id !== 'n1') {
        var eye = el('span', { class: 'lx-eye lx-gen' }, n + ' — ' + label);
        var tag = $('.n-sec-h > .tag, .m-h > .tag, :scope .wrap > .tag', s) || (s.id === 'n8' ? $('.tag', s) : null);
        if (tag) { tag.before(eye); tag.classList.add('lx-hid'); tag.style.display = 'none'; }
        else if (s.id === 'n7') { var hd = $('.hd', s); if (hd) hd.prepend(eye); }
        else if (s.id === 'wy') { wrapOf(s).prepend(eye); }
        else { var hh = $('.n-sec-h', s); (hh || wrapOf(s)).prepend(eye); }
      }
      /* next-chapter bar */
      var nx = chapters[i + 1];
      if (nx) {
        var a = el('a', { class: 'lx-next lx-gen', href: '#' + nx.id, 'data-lxgo': nx.id, 'data-lxcur': 'Next' },
          '<span><small>Next chapter</small>' + pad(i + 2) + ' ' + nx.dataset.dot + '</span><i aria-hidden="true">→</i>');
        if (s.id === 'hw' && $('#story')) $('#story').appendChild(a);
        else if (s.id === 'st') { var gn = $('#st .lx-gnext'); wrapOf(s).appendChild(a); if (gn) gn.appendChild(a.cloneNode(true)); }
        else wrapOf(s).appendChild(a);
      }
    });
    /* hero scroll cue */
    var n1 = $('#n1'); if (n1) n1.appendChild(el('div', { class: 'lx-cue lx-gen', 'aria-hidden': 'true' }, '<i></i>Scroll to explore'));
    /* story gallery panels (desktop pinned view) */
    var st = $('#st'), g2 = st && $('.st-g', st);
    if (g2) {
      var stn = st.dataset.lxn || '';
      g2.prepend(el('div', { class: 'lx-intro lx-gen' }, '<span class="lx-eye" style="display:flex">' + stn + ' — ' + (st.dataset.dot || '') + '</span><b>' + (st.dataset.dot || '') + '</b><small>Scroll →</small>'));
      var nx2 = el('div', { class: 'lx-gnext lx-gen' });
      var ob = $('.n-ctr .btn', st);
      if (ob) { var cb = el('button', { class: 'btn', type: 'button', 'data-lxcur': 'Join' }, ob.textContent); cb.onclick = function () { ob.click(); }; nx2.appendChild(cb); }
      var nb = $('.wrap > .lx-next', st); if (nb) { var cl = nb.cloneNode(true); cl.style.marginTop = '0'; nx2.appendChild(cl); }
      g2.appendChild(nx2);
    }
    /* menu */
    menu.innerHTML = '<div class="lx-mg"><div class="lx-mn" role="navigation" aria-label="Sections">' + chapters.map(function (s, i) {
      return '<a class="lx-ml lx-mi" href="#' + s.id + '" data-lxgo="' + s.id + '"><span class="n">' + pad(i + 1) + '</span><span class="t">' + s.dataset.dot + '</span></a>';
    }).join('') + '</div><div class="lx-ms"><div class="lx-mi"><h4>Pages</h4>' +
      $$('#mnav a[data-pg]').map(function (a) { return '<a href="' + a.getAttribute('href') + '">' + a.textContent + '</a>'; }).join('') +
      '</div><div class="lx-mi"><button class="btn" type="button" id="lxmjoin">' + ($('nav .btn.sm') ? $('nav .btn.sm').textContent : 'Be an early member') + '</button></div></div></div>';
    $('#lxmjoin', menu).onclick = function () { closeMenu(function () { var j = $('nav [data-join]'); if (j) j.click(); }); };
    rollTargets().forEach(rollText);
    $$('[data-lxgo]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); var id = a.dataset.lxgo; if (menuOpen) closeMenu(function () { go(id); }); else go(id); }; });
    /* cursor labels */
    $$('[data-join]').forEach(function (b) { b.setAttribute('data-lxcur', 'Join'); });
    $$('#n1 .n-ghost').forEach(function (b) { b.setAttribute('data-lxcur', 'How'); });
    $$('.wy-btn').forEach(function (b) { b.setAttribute('data-lxcur', 'Read'); });
    $$('#wyenv').forEach(function (b) { b.setAttribute('data-lxcur', 'Open'); });
    observe();
    layoutGallery();
  }

  /* ---------------- reveals (words, clip) ---------------- */
  var io = null;
  function observe() {
    if (io) io.disconnect();
    io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('lx-in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -12% 0px' });
    $$('#nm h2:not(.wy-h), .ft h2').forEach(function (h) { if (!B.classList.contains('lx-anim')) return; splitWords(h); io.observe(h); });
    $$('#st .st-art, #n5 .n-role, #ie .ie-c').forEach(function (x) { x.setAttribute('data-lxclip', ''); io.observe(x); });
  }

  /* ---------------- smooth wheel scroll (lerp .1) ---------------- */
  var sTarget = scrollY, sCur = scrollY, smoothing = false, locked = false;
  function maxY() { return H.scrollHeight - innerHeight; }
  addEventListener('wheel', function (e) {
    if (!on || reduce || !fine || e.ctrlKey) return;
    if (locked) { e.preventDefault(); return; }
    if (e.target.closest && e.target.closest('dialog, textarea, .lx-menu-p, [data-lenis-prevent], .mnav')) return;
    e.preventDefault();
    if (!smoothing) sTarget = sCur = scrollY;
    sTarget = clamp(sTarget + e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1), 0, maxY());
    smoothing = true;
  }, { passive: false });
  function jumpTo(y) { smoothing = false; sTarget = sCur = y; scrollTo({ top: y, behavior: 'instant' }); }

  /* ---------------- section-to-section, hero, ghosts, gallery, theme ---------------- */
  var lastY = scrollY, vel = 0, sk = 0, mxp = 0, mqw = 0;
  function layoutGallery() {
    var st = $('#st'), track = st && $('.st-g', st);
    var pin = on && !reduce && desk() && !B.classList.contains('lx-grid') && !!track;
    B.classList.toggle('lx-pin', pin);
    if (!st) return;
    if (!pin) { st.style.height = ''; if (track) track.style.transform = ''; return; }
    track.style.transform = '';
    var dist = Math.max(0, track.scrollWidth - innerWidth);
    st.__dist = dist;
    st.style.height = Math.round(innerHeight + dist * 1.5) + 'px';
  }
  function frame() {
    if (!on) return;
    var y = scrollY, vh = innerHeight;
    if (smoothing) { sCur += (sTarget - sCur) * .1; if (Math.abs(sTarget - sCur) < .5) { sCur = sTarget; smoothing = false; } scrollTo({ top: sCur, behavior: 'instant' }); y = sCur; }
    var v = y - lastY; lastY = y; vel += (v - vel) * .3;
    if (B.classList.contains('lx-anim')) {
      /* velocity skew on headings */
      var t = clamp(vel * .18, -7, 7); sk += (t - sk) * .12; H.style.setProperty('--lsk', Math.abs(sk) < .01 ? '0deg' : sk.toFixed(2) + 'deg');
      /* hero recedes (scale .9, from the bottom) */
      var n1 = $('#n1'); if (n1) { var hp = clamp(y / Math.max(1, n1.offsetHeight), 0, 1); n1.style.scale = (1 - .1 * hp).toFixed(4); }
      /* each section opens from a rounded inset as it scrolls in */
      chapters.forEach(function (s) {
        var r = s.getBoundingClientRect();
        $$(':scope > .lx-ghost, :scope > .wrap > .lx-ghost', s).forEach(function (g) {
          if (s.id === 'st' && B.classList.contains('lx-pin')) return;
          var p = clamp((vh - r.top) / (vh + r.height), 0, 1); g.style.transform = 'translateY(' + (80 - 200 * p).toFixed(1) + 'px)';
        });
        if (s.id === 'n1' || (s.id === 'st' && B.classList.contains('lx-pin'))) { s.style.clipPath = ''; return; }
        if (r.top > vh || r.bottom < 0) return;
        var q = clamp((vh * .98 - r.top) / (vh * .78), 0, 1);
        s.style.clipPath = q >= 1 ? '' : 'inset(' + (90 * (1 - q)).toFixed(1) + 'px ' + (4 * (1 - q)).toFixed(2) + 'vw 0px ' + (4 * (1 - q)).toFixed(2) + 'vw round ' + (56 * (1 - q)).toFixed(1) + 'px)';
      });
      /* marquee reacts to scroll speed */
      var m = $('.mq', mq); if (m) { if (!mqw) mqw = m.firstElementChild.offsetWidth; mxp -= .9 + Math.min(Math.abs(vel), 60) * .35; if (mqw && mxp <= -mqw) mxp += mqw; m.style.transform = 'translate3d(' + mxp.toFixed(1) + 'px,0,0)'; }
    }
    /* pinned sideways gallery */
    var st = $('#st');
    if (st && B.classList.contains('lx-pin')) {
      var tr = $('.st-g', st), rr = st.getBoundingClientRect(), d = st.__dist || 0;
      var gp = d ? clamp(-rr.top / (d * 1.5), 0, 1) : 0;
      tr.style.transform = 'translate3d(' + (-gp * d).toFixed(1) + 'px,0,0)';
      var gg = $('.wrap > .lx-ghost', st); if (gg) gg.style.transform = 'translate(' + (-320 * gp).toFixed(1) + 'px,-50%)';
    }
    if (st) vt.classList.toggle('show', desk() && (function () { var r = st.getBoundingClientRect(); return r.top < vh * .6 && r.bottom > vh * .4; })());
    /* header colour + chapter counter follow the section under them */
    var th = 'light', cur = 0;
    chapters.forEach(function (s, i) { var r = s.getBoundingClientRect(); if (r.top <= 60 && r.bottom > 60) th = s.dataset.lxt === 'dark' ? 'dark' : 'light'; if (r.top <= vh * .55) cur = i; });
    var ft = $('.ft'); if (ft && ft.getBoundingClientRect().top <= 60) th = 'dark';
    if (B.dataset.lxt !== th) B.dataset.lxt = th;
    var cb = $('b', count), cn = pad(cur + 1); if (cb && cb.textContent !== cn) cb.textContent = cn;
    /* side index follows the same chapter as the counter (the 3D phone story belongs to How it works) */
    var cid = '#' + (chapters[cur] && chapters[cur].id); var nds = H.__lxnd || (H.__lxnd = document.getElementById('nd')); if (nds) for (var k = 0; k < nds.children.length; k++) { var x = nds.children[k], want = x.getAttribute('href') === cid; if (x.classList.contains('on') !== want) x.classList.toggle('on', want); }
    /* cursor */
    if (curOn) { cdx += (mx - cdx) * .45; cdy += (my - cdy) * .45; crx += (mx - crx) * .16; cry += (my - cry) * .16; dot.style.transform = 'translate(' + cdx + 'px,' + cdy + 'px)'; ring.style.transform = 'translate(' + crx + 'px,' + cry + 'px)'; }
    requestAnimationFrame(frame);
  }
  addEventListener('resize', function () { clearTimeout(frame.rt); frame.rt = setTimeout(function () { if (!on) return; mqw = 0; var c = getChapters(); if (c.length !== chapters.length || c.some(function (s, i) { return s !== chapters[i]; })) { restoreChapters(); buildChrome(); } else layoutGallery(); }, 250); });

  /* ---------------- wipes between chapters ---------------- */
  var busy = false, variant = 0;
  function tween(dur, fn, ease, done) { var t0 = performance.now(); (function st(now) { var k = clamp((now - t0) / dur, 0, 1); fn((ease || EASE.p3io)(k)); if (k < 1) requestAnimationFrame(st); else if (done) done(); })(t0); }
  function skewClip(l, r) { wipe.style.clipPath = 'polygon(' + l + '% 0,' + r + '% 0,' + (r - 30) + '% 100%,' + (l - 30) + '% 100%)'; }
  function absTop(e) { return e.getBoundingClientRect().top + scrollY; }
  function go(id) {
    var target = document.getElementById(id); if (!target || busy) return;
    if (reduce) { jumpTo(absTop(target)); return; }
    busy = true; locked = true;
    var v = variant; variant = 1 - variant;
    var i = chapters.indexOf(target); wt.textContent = (i >= 0 ? pad(i + 1) + ' ' : '') + (target.dataset.dot || '');
    var showT = function () { wt.animate([{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }], { duration: 400, easing: 'cubic-bezier(.25,.46,.45,.94)', fill: 'forwards' }); };
    var hideT = function (cb) { wt.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-24px)' }], { duration: 300, delay: 250, easing: 'cubic-bezier(.55,.085,.68,.53)', fill: 'forwards' }).onfinish = cb; };
    var finish = function () { skewClip(-30, -30); wipe2.style.clipPath = 'inset(100% 0 0 0)'; busy = false; locked = false; };
    if (v === 0) {
      tween(600, function (k) { skewClip(-30, -30 + 160 * k); }, null, function () {
        showT(); setTimeout(function () { jumpTo(absTop(target)); hideT(function () { tween(600, function (k) { skewClip(-30 + 160 * k, 130); }, null, finish); }); }, 300);
      });
    } else {
      tween(600, function (k) { wipe2.style.clipPath = 'inset(' + (100 - 100 * k) + '% 0 0 0)'; }, null, function () {
        showT(); setTimeout(function () { jumpTo(absTop(target)); hideT(function () { tween(600, function (k) { wipe2.style.clipPath = 'inset(0 0 ' + (100 * k) + '% 0)'; }, null, finish); }); }, 300);
      });
    }
  }

  /* ---------------- menu ---------------- */
  var menuOpen = false, menuBusy = false;
  function openMenu() {
    if (menuOpen || menuBusy) return; menuOpen = true; menuBusy = true; locked = true;
    burger.classList.add('open'); burger.setAttribute('aria-expanded', 'true'); setRoll(burger, 'Close'); B.classList.add('lx-menu');
    menu.hidden = false; H.style.overflow = 'hidden';
    var a = menu.animate([{ transform: 'translateY(-100%)' }, { transform: 'none' }], { duration: reduce ? 0 : 800, easing: 'cubic-bezier(.645,.045,.355,1)' });
    $$('.lx-mi', menu).forEach(function (x, i) { x.animate([{ opacity: 0, transform: 'translateY(60px)' }, { opacity: 1, transform: 'none' }], { duration: reduce ? 0 : 800, delay: reduce ? 0 : 400 + i * 70, easing: 'cubic-bezier(.215,.61,.355,1)', fill: 'both' }); });
    a.onfinish = function () { menuBusy = false; var f = $('.lx-ml', menu); if (f) f.focus(); };
  }
  function closeMenu(cb) {
    if (!menuOpen) { if (cb) cb(); return; }
    menuOpen = false; menuBusy = true;
    burger.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); setRoll(burger, 'Menu'); B.classList.remove('lx-menu');
    var a = menu.animate([{ transform: 'none' }, { transform: 'translateY(-100%)' }], { duration: reduce ? 0 : 700, easing: 'cubic-bezier(.645,.045,.355,1)', fill: 'forwards' });
    a.onfinish = function () { menu.hidden = true; a.cancel(); H.style.overflow = ''; locked = false; menuBusy = false; burger.focus(); if (cb) cb(); };
  }
  burger.addEventListener('click', function () { menuOpen ? closeMenu() : openMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menuOpen) closeMenu(); });

  /* ---------------- Story / Grid toggle ---------------- */
  vt.addEventListener('click', function () {
    var g = B.classList.toggle('lx-grid'); setRoll(vt, g ? 'Grid' : 'Story');
    layoutGallery(); var st = $('#st'); if (st) jumpTo(absTop(st) - (g ? 100 : 0));
    if (!reduce) $$('#st .st-c').forEach(function (c, i) { c.animate([{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: i * 100, easing: 'cubic-bezier(.215,.61,.355,1)', fill: 'backwards' }); });
  });

  /* ---------------- cursor + magnetic buttons ---------------- */
  var curOn = false, mx = -200, my = -200, cdx = -200, cdy = -200, crx = -200, cry = -200;
  addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') { mx = e.clientX; my = e.clientY; } }, { passive: true });
  document.addEventListener('pointerover', function (e) {
    if (!curOn || !e.target.closest) return;
    var t = e.target.closest('[data-lxcur]'), l = e.target.closest('a,button,[role=radio],label');
    ring.classList.toggle('big', !!t); ring.classList.toggle('link', !t && !!l);
    if (t) ring.firstChild.textContent = t.getAttribute('data-lxcur');
  });
  document.addEventListener('pointermove', function (e) {
    if (!curOn) return; var b = e.target.closest && e.target.closest('#nm .btn, #nm .n-ghost, .ft .ft-btn, .lx-gnext .btn');
    $$('.lx-mag').forEach(function (x) { if (x !== b) { x.classList.remove('lx-mag'); x.style.translate = ''; } });
    if (!b) return; var r = b.getBoundingClientRect();
    b.classList.add('lx-mag'); b.style.transition = (getComputedStyle(b).transition ? getComputedStyle(b).transition + ',' : '') + 'translate .4s cubic-bezier(.215,.61,.355,1)';
    b.style.translate = ((e.clientX - (r.left + r.width / 2)) * .25).toFixed(1) + 'px ' + ((e.clientY - (r.top + r.height / 2)) * .25).toFixed(1) + 'px';
  }, { passive: true });

  /* ---------------- hero entrance (after the existing loader) ---------------- */
  function heroIn() {
    if (B.classList.contains('lx-hero-in')) return;
    B.classList.add('lx-hero-in');
    if (reduce) return;
    $$('#n1 .n-stats b').forEach(function (b) {
      var end = parseInt(b.textContent, 10); if (!(end > 0)) return; b.__lxv = end;
      tween(1800, function (k) { b.textContent = Math.round(end * k); }, function (t) { return 1 - Math.pow(1 - t, 2); }, function () { b.textContent = end; });
    });
  }
  function whenLoaded() { if (H.classList.contains('lo')) setTimeout(heroIn, 80); }
  new MutationObserver(whenLoaded).observe(H, { attributes: true, attributeFilter: ['class'] });
  setTimeout(heroIn, 7000); /* failsafe: the hero never stays hidden */

  /* ---------------- switch on / off with the theme ---------------- */
  function restoreChapters() {
    $$('.lx-gen').forEach(function (x) { x.remove(); });
    $$('.lx-hid').forEach(function (x) { x.classList.remove('lx-hid'); x.style.display = ''; });
    $$('#nm > section').forEach(function (s) { s.style.clipPath = ''; delete s.dataset.lxt; delete s.dataset.lxn; });
  }
  function enable() {
    on = true; B.classList.add('lx'); B.classList.toggle('lx-anim', !reduce); B.classList.toggle('lx-cur', fine && !reduce && desk()); curOn = fine && !reduce;
    heroLines(); buildChrome(); whenLoaded();
    sTarget = sCur = lastY = scrollY; requestAnimationFrame(frame);
  }
  function disable() {
    on = false; if (menuOpen) { menuOpen = false; menu.hidden = true; H.style.overflow = ''; burger.classList.remove('open'); B.classList.remove('lx-menu'); }
    locked = false; smoothing = false; curOn = false;
    ['lx', 'lx-anim', 'lx-pin', 'lx-grid', 'lx-cur', 'lx-hero-in'].forEach(function (c) { B.classList.remove(c); });
    delete B.dataset.lxt; H.style.removeProperty('--lsk');
    restoreChapters();
    rollTargets().concat($$('.lx-burger, #lx-vt')).forEach(unroll);
    $$('#nm h2, .ft h2').forEach(unsplit); unHero();
    $$('[data-lxclip]').forEach(function (x) { x.removeAttribute('data-lxclip'); x.classList.remove('lx-in'); });
    $$('[data-lxcur]').forEach(function (x) { x.removeAttribute('data-lxcur'); });
    $$('.lx-mag').forEach(function (x) { x.classList.remove('lx-mag'); x.style.translate = ''; x.style.transition = ''; });
    var n1 = $('#n1'); if (n1) n1.style.scale = '';
    var st = $('#st'); if (st) { st.style.height = ''; var tr = $('.st-g', st); if (tr) tr.style.transform = ''; }
    $$('#n1 .n-stats b').forEach(function (b) { if (b.__lxv != null) b.textContent = b.__lxv; });
  }
  function sync() { var want = isLight(); if (want && !on) enable(); else if (!want && on) disable(); }
  new MutationObserver(sync).observe(B, { attributes: true, attributeFilter: ['class'] });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (on) { mqw = 0; layoutGallery(); } });
  sync();
})();
