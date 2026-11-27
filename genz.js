/* =====================================================================
   V127 · GENZ MODE · poster-led redesign (vanilla JS, no libraries)
   Runs only while GenZ is on (body.genz → body.gx); switching back undoes it.
   Motion follows the installed skills: entrances once, transform/opacity only,
   custom ease-out curves, springs for the sticker burst, everything interruptible,
   hover gated to mouse devices, reduced motion respected.
   The rant booth + notes slot is empty on purpose.
   ===================================================================== */
(function () {
  'use strict';
  var B = document.body, H = document.documentElement, GM = document.getElementById('gm');
  if (!GM) return;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var mm = function (q) { return !!(window.matchMedia && matchMedia(q).matches); };
  var reduce = mm('(prefers-reduced-motion: reduce)');
  var fine = mm('(hover: hover) and (pointer: fine)');
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var desk = function () { return innerWidth > 860; };
  var U = function (id, w) { return 'url("https://images.unsplash.com/' + id + '?w=' + (w || 800) + '&q=75&auto=format&fit=crop")'; };
  var on = false;
  function want() { return B.classList.contains('genz'); }

  /* ---------------- GenZ words in shared places ---------------- */
  var SWAP = [['nav .btn.sm', 'Get in early'], ['#mnav .btn[data-join]', 'Get in early'], ['.ft .ft-btn', 'Get in early'], ['.ft h2', 'Find your person.<br>Bring the whole fam.'], ['#fm h3', 'Get in early']];
  var swapT = 0;
  function swapIn() { clearTimeout(swapT); swapT = setTimeout(function () { if (!on) return; SWAP.forEach(function (p) { $$(p[0]).forEach(function (e) { if (e.__gxo == null) { e.__gxo = e.innerHTML; e.innerHTML = p[1]; } }); }); }, 0); }
  function swapOut() { clearTimeout(swapT); SWAP.forEach(function (p) { $$(p[0]).forEach(function (e) { if (e.__gxo != null) { e.innerHTML = e.__gxo; e.__gxo = null; } }); }); }

  /* ---------------- photos: only fetched while GenZ is on and the picture is near ---------------- */
  var phIO = null;
  function photos() {
    if (phIO) return;
    phIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (!e.isIntersecting) return; phIO.unobserve(e.target); var v = e.target.dataset.ph; e.target.style.setProperty('--ph', /[./]/.test(v) ? 'url("' + v + '")' : U(v, e.target.classList.contains('y-b1') || e.target.classList.contains('y-b6') ? 1200 : 800));   /* a file path (your own photo) or an Unsplash id */ });
    }, { rootMargin: '700px 0px' });
    $$('#gm [data-ph]').forEach(function (el) { phIO.observe(el); });
  }

  /* ---------------- hero entrance (once, after the loader) ---------------- */
  $$('#g1 .y-w').forEach(function (w, i) { w.style.setProperty('--i', i); });
  [$('#g1 .y-tag'), $('#g1 .y-lead'), $('#g1 .y-cta'), $('#g1 .y-stats')].forEach(function (x, i) { if (x) x.style.setProperty('--i', i === 0 ? 0 : i + 5); });
  $$('#g1 .y-hero-r .y-st').forEach(function (x, i) { x.style.setProperty('--i', i); });
  function heroIn() { if (on && !B.classList.contains('y-in-done')) B.classList.add('y-in-done'); }
  function whenLoaded() { if (H.classList.contains('lo')) setTimeout(heroIn, 60); }
  new MutationObserver(whenLoaded).observe(H, { attributes: true, attributeFilter: ['class'] });

  /* ---------------- hero: a small design tool. Hover shows a frame; click selects with handles:
     drag to move, pull a corner to resize, the round handle turns it, the toolbar recolours / brings forward / resets.
     Touch: tap selects, then drag moves (a selected piece stops the page scrolling under your finger). ---------------- */
  var card = $('#yhero'), sel = $('#ysel'), hov = $('#yhov'), tools = $('#ytools'), selLab = sel && $('.y-lab', sel), hovLab = hov && $('span', hov);
  var cur = null, act = null, zTop = 5, PAD = 6;
  function st8(el) { if (!el.__e) el.__e = { x: 0, y: 0, s: 1, r: 0 }; return el.__e; }
  function baseRot(el) { var r = parseFloat(getComputedStyle(el).rotate); return isNaN(r) ? 0 : r; }
  function apply(el) { var e = st8(el); el.style.transition = 'none'; el.style.transform = 'translate(' + e.x.toFixed(1) + 'px,' + e.y.toFixed(1) + 'px) rotate(' + e.r.toFixed(1) + 'deg) scale(' + e.s.toFixed(3) + ')'; el.classList.add('y-moved'); }
  function geo(el) {
    var cr = card.getBoundingClientRect(), r = el.getBoundingClientRect(), e = st8(el);
    var w = (el.offsetWidth || el.clientWidth || r.width) * e.s, h = (el.offsetHeight || el.clientHeight || r.height) * e.s;
    return { cx: r.left + r.width / 2 - cr.left, cy: r.top + r.height / 2 - cr.top, w: w, h: h, a: baseRot(el) + e.r, rb: r.bottom - cr.top, cw: cr.width };
  }
  function place(box, g) {
    box.style.left = (g.cx - g.w / 2 - PAD).toFixed(1) + 'px'; box.style.top = (g.cy - g.h / 2 - PAD).toFixed(1) + 'px';
    box.style.width = (g.w + PAD * 2).toFixed(1) + 'px'; box.style.height = (g.h + PAD * 2).toFixed(1) + 'px';
    box.style.transform = 'rotate(' + g.a.toFixed(1) + 'deg)';
  }
  function showSel() {
    if (!cur) return; var g = geo(cur), e = st8(cur); place(sel, g);
    selLab.textContent = cur.dataset.sel + '  ' + Math.round(g.w) + ' × ' + Math.round(g.h) + (Math.round(e.r) ? '  ' + Math.round(e.r) + '°' : '');
    return;   /* no toolbar: selecting only shows the focus brackets */
    var tw = tools.offsetWidth, th = tools.offsetHeight, x = clamp(g.cx - tw / 2, 8, g.cw - tw - 8), y = g.rb + 44;
    if (y + th > card.clientHeight - 8) y = Math.max(8, g.cy - g.h / 2 - th - 56);
    tools.style.left = x.toFixed(0) + 'px'; tools.style.top = y.toFixed(0) + 'px';
  }
  function select(el) {
    if (cur && cur !== el) cur.classList.remove('y-edit');
    cur = el; if (!el) { sel.classList.remove('on'); sel.__last = null; tools.hidden = true; return; }
    el.classList.add('y-edit'); sel.classList.add('on'); if (el !== sel.__last) { sel.__last = el; sel.classList.remove('y-pop'); void sel.offsetWidth; sel.classList.add('y-pop'); } hov.classList.remove('on'); card.classList.add('y-used'); showSel();
  }
  function deselect() { if (sel) select(null); }
  /* a drag on screen → the element's own space (its CSS "rotate" turns its axes) */
  function local(el, dx, dy) { var a = -baseRot(el) * Math.PI / 180; return [dx * Math.cos(a) - dy * Math.sin(a), dx * Math.sin(a) + dy * Math.cos(a)]; }
  if (card && sel) {
    card.addEventListener('pointermove', function (e) {
      if (!on || act || e.pointerType !== 'mouse') return;
      var t = e.target.closest && e.target.closest('#yhero [data-sel]');
      if (t && t !== cur) { place(hov, geo(t)); hovLab.textContent = t.dataset.sel; hov.classList.add('on'); } else hov.classList.remove('on');
    });
    card.addEventListener('pointerleave', function () { hov.classList.remove('on'); });
    card.addEventListener('pointerdown', function (e) {
      if (!on || !e.target.closest) return;
      if (e.target.closest('.y-tools, .y-cta, button, a, .y-chat-w')) return;
      var h = e.target.closest('.y-h, .y-rot');
      if (h && cur) {
        var g = geo(cur), cr = card.getBoundingClientRect(), cx = cr.left + g.cx, cy = cr.top + g.cy, e0 = st8(cur);
        act = { k: h.dataset.h, cx: cx, cy: cy, d0: Math.hypot(e.clientX - cx, e.clientY - cy), a0: Math.atan2(e.clientY - cy, e.clientX - cx), s0: e0.s, r0: e0.r };
        h.setPointerCapture(e.pointerId); e.preventDefault(); return;
      }
      var t = e.target.closest('[data-sel]');
      if (!t || !card.contains(t)) { if (cur) { deselect(); card.__skip = 1; } return; }
      if (e.pointerType !== 'mouse' && t !== cur) { select(t); return; }   /* touch: the first tap only selects */
      select(t); var e1 = st8(t);
      act = { k: 'move', x0: e.clientX, y0: e.clientY, ex: e1.x, ey: e1.y };
      t.setPointerCapture(e.pointerId); e.preventDefault();
    });
    card.addEventListener('pointermove', function (e) {
      if (!act || !cur) return; var ce = st8(cur);
      if (act.k === 'move') { var l = local(cur, e.clientX - act.x0, e.clientY - act.y0); ce.x = act.ex + l[0]; ce.y = act.ey + l[1]; }
      else if (act.k === 'rot') { ce.r = act.r0 + (Math.atan2(e.clientY - act.cy, e.clientX - act.cx) - act.a0) * 180 / Math.PI; if (e.shiftKey) ce.r = Math.round(ce.r / 15) * 15; }
      else { ce.s = clamp(act.s0 * Math.hypot(e.clientX - act.cx, e.clientY - act.cy) / Math.max(1, act.d0), .4, 3); }
      apply(cur); showSel();
    });
    /* tap the hero background: lilac -> pink -> mint (a tap that only deselects, or a drag, doesn't count) */
    var BGS = ['', 'pink', 'mint'], bgI = 0;
    card.addEventListener('click', function (e) {
      if (!on) return;
      if (card.__skip) { card.__skip = 0; return; }
      if (e.target.closest('[data-sel], .y-cta, a, button, .y-tools, .y-sel, .y-chat-w')) return;
      bgI = (bgI + 1) % BGS.length;
      if (BGS[bgI]) card.dataset.bg = BGS[bgI]; else delete card.dataset.bg;
      card.classList.add('y-used');
    });
    var stopAct = function () { act = null; }; card.addEventListener('pointerup', stopAct); card.addEventListener('pointercancel', stopAct);
    $$('button[data-c]', tools).forEach(function (b) {
      b.style.background = b.dataset.c;
      b.addEventListener('click', function () { if (!cur) return; cur.style.background = b.dataset.c; cur.style.color = '#121212'; showSel(); });
    });
    $$('.y-tb', tools).forEach(function (b) {
      b.addEventListener('click', function () {
        if (!cur) return;
        if (b.dataset.a === 'front') { cur.style.zIndex = ++zTop; return; }
        cur.__e = { x: 0, y: 0, s: 1, r: 0 }; cur.style.transform = ''; cur.style.background = ''; cur.style.color = ''; cur.style.zIndex = ''; cur.classList.remove('y-moved');
        requestAnimationFrame(showSel);
      });
    });
    document.addEventListener('keydown', function (e) {
      if (!on || !cur) return;
      if (e.key === 'Escape') { deselect(); return; }
      var k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (k && document.activeElement === document.body) { e.preventDefault(); var c = st8(cur), m = e.shiftKey ? 10 : 2; c.x += k[0] * m; c.y += k[1] * m; apply(cur); showSel(); }
    });
  }
  function resetEdits() { if (card) delete card.dataset.bg;  $$('#yhero [data-sel]').forEach(function (el) { el.__e = null; el.style.transform = ''; el.style.transition = ''; el.style.background = ''; el.style.color = ''; el.style.zIndex = ''; el.classList.remove('y-moved', 'y-edit'); }); deselect(); if (card) card.classList.remove('y-used'); }

  /* ---------------- stickers: drag them anywhere (pointer capture, offset kept, momentum on release) ---------------- */
  function draggable(st, bound, cssX, cssY) {
    var sx = 0, sy = 0, dx = 0, dy = 0, drag = false, hist = [];
    st.addEventListener('pointerdown', function (e) {
      if (!on) return; drag = true; hist = [];
      dx = parseFloat(st.style.getPropertyValue(cssX)) || 0; dy = parseFloat(st.style.getPropertyValue(cssY)) || 0;
      sx = e.clientX - dx; sy = e.clientY - dy; st.setPointerCapture(e.pointerId); st.classList.add('y-drag'); e.preventDefault();
    });
    st.addEventListener('pointermove', function (e) {
      if (!drag) return; dx = e.clientX - sx; dy = e.clientY - sy;
      hist.push([e.clientX, e.clientY, performance.now()]); if (hist.length > 5) hist.shift();
      st.style.setProperty(cssX, dx.toFixed(1) + 'px'); st.style.setProperty(cssY, dy.toFixed(1) + 'px');
    });
    var end = function () {
      if (!drag) return; drag = false; st.classList.remove('y-drag');
      if (reduce || hist.length < 2) return;
      var a = hist[0], b = hist[hist.length - 1], dt = Math.max(16, b[2] - a[2]);
      var vx = (b[0] - a[0]) / dt, vy = (b[1] - a[1]) / dt;   /* px per ms: project the flick forward a little */
      var br = bound.getBoundingClientRect(), r = st.getBoundingClientRect();
      var nx = clamp(dx + vx * 120, dx - (r.left - br.left), dx + (br.right - r.right));
      var ny = clamp(dy + vy * 120, dy - (r.top - br.top), dy + (br.bottom - r.bottom));
      st.style.transition = 'translate .42s cubic-bezier(.23,1,.32,1)';
      st.style.setProperty(cssX, nx.toFixed(1) + 'px'); st.style.setProperty(cssY, ny.toFixed(1) + 'px');
      clearTimeout(st.__t); st.__t = setTimeout(function () { st.style.transition = ''; }, 450);
    };
    st.addEventListener('pointerup', end); st.addEventListener('pointercancel', end);
  }

  /* ---------------- the merge: stickers burst out once, then they can be dragged ---------------- */
  var merge = $('#ymerge'), burst = merge ? $$('.y-burst .y-st', merge) : [];
  function layBurst() {
    if (!merge) return;
    var w = merge.clientWidth, h = merge.clientHeight, n = burst.length;
    burst.forEach(function (st, i) {
      if (st.__moved) return;
      var a = (i / n) * Math.PI * 2 + .35, rx = w * (desk() ? .36 : .27), ry = h * (desk() ? .34 : .4);
      var jitter = ((i * 37) % 11) / 11 - .5;
      var tx = Math.cos(a) * rx * (1 + jitter * .18), ty = Math.sin(a) * ry * (1 + jitter * .25);
      /* phones: keep the middle band (the headline) clear; stickers sit above and below it */
      if (!desk()) { ty = (i % 2 ? -1 : 1) * h * (.24 + ((i * 7) % 5) * .035); tx = ((((i * .37) % 1) - .5) * w * .62); }
      st.style.setProperty('--tx', tx.toFixed(0) + 'px');
      st.style.setProperty('--ty', ty.toFixed(0) + 'px');
      st.style.setProperty('--r', (((i * 53) % 25) - 12) + 'deg'); st.style.setProperty('--i', i);
    });
  }
  burst.forEach(function (st) {
    var sx = 0, sy = 0, tx = 0, ty = 0, drag = false;
    st.addEventListener('pointerdown', function (e) { if (!on) return; drag = true; st.__moved = 1; tx = parseFloat(st.style.getPropertyValue('--tx')) || 0; ty = parseFloat(st.style.getPropertyValue('--ty')) || 0; sx = e.clientX - tx; sy = e.clientY - ty; st.setPointerCapture(e.pointerId); st.classList.add('y-drag'); e.preventDefault(); });
    st.addEventListener('pointermove', function (e) { if (!drag) return; st.style.setProperty('--tx', (e.clientX - sx).toFixed(1) + 'px'); st.style.setProperty('--ty', (e.clientY - sy).toFixed(1) + 'px'); });
    var end = function () { drag = false; st.classList.remove('y-drag'); }; st.addEventListener('pointerup', end); st.addEventListener('pointercancel', end);
  });

  /* the doodled camera-focus brackets also appear around a sticker when the mouse is over it (and follow it while it is dragged) */
  if (merge) {
    var mh = $('#yhovm');
    var mFrame = function (st) {
      if (!st) { mh.classList.remove('on'); return; }
      var mr = merge.getBoundingClientRect(), r = st.getBoundingClientRect();
      var sc = parseFloat(st.style.getPropertyValue('--s')) || 1, ang = parseFloat(st.style.getPropertyValue('--r')) || 0;
      var w = st.offsetWidth * sc + 12, h = st.offsetHeight * sc + 12;
      mh.style.left = (r.left + r.width / 2 - mr.left - w / 2).toFixed(1) + 'px'; mh.style.top = (r.top + r.height / 2 - mr.top - h / 2).toFixed(1) + 'px';
      mh.style.width = w.toFixed(1) + 'px'; mh.style.height = h.toFixed(1) + 'px'; mh.style.transform = 'rotate(' + ang + 'deg)';
      mh.classList.add('on');
    };
    merge.addEventListener('pointermove', function (e) { if (!on || e.pointerType !== 'mouse') return; mFrame(e.target.closest && e.target.closest('.y-burst .y-st')); });
    merge.addEventListener('pointerleave', function () { mFrame(null); });
  }

  /* ---------------- reveals that happen once: the burst, the safety pills ---------------- */
  var io = null;
  function observe() {
    if (io) io.disconnect();
    io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('y-on'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -25% 0px' });
    if (merge) io.observe(merge);
    var sf = $('#gm .y-sf-l'); if (sf) { $$('li', sf).forEach(function (li, i) { li.style.setProperty('--i', i); }); io.observe(sf); }
  }

  /* ---------------- hero: a live family group chat. It plays a short scene once, then anyone can reply to Mom.
     Mom's replies are written in advance and matched to what was typed: nothing typed is sent anywhere or stored. ---------------- */
  (function () {
    var log = $('#ychatlog'), form = $('#ychatf'), input = $('#ychati'), qr = $('#ychatqr');
    if (!log || !form) return;
    var SCENE = [
      ['l', 'Mom', 'beta, 47 profiles shortlisted 🙏'],
      ['r', 'You', 'mom i am literally in a meeting'],
      ['l', 'Mom', 'Sharma aunty’s daughter. IIT. 5’4”. sings.'],
      ['r', 'You', 'mom. MOM.'],
      ['s', 'Soulvved', 'Separate logins. You pick, the fam blesses. Families connect only after a double yes.'],
      ['l', 'Mom', 'ok ok. but I’m allowed to suggest profiles, na?']
    ];
    var REPLIES = [
      [/\b(how|work|works|app|soulvved|process)\b/i, 'You two meet first. When you both say yes, the families connect. And I get my own login, beta!'],
      [/\b(free|cost|price|money|pay|paid|charge)\b/i, 'Free to use. That’s it. Even your Papa checked twice.'],
      [/\b(not now|later|busy|time|wait|space)\b/i, 'Ok ok. “I’d like a little more time” is a real button in the app. I read about it.'],
      [/\b(shaadi|marry|marriage|wedding|rishta)\b/i, 'Finally! But you pick first. I’ll bless when you’re both sure 🙏'],
      [/\b(safe|safety|scam|fake|number|call|creep)\b/i, 'First call is planned by both of you, and they nudge you before you share your number. I checked the FAQ.'],
      [/\b(dm|dms|chat|chats|read|private|privacy)\b/i, 'Your chats are private, beta. I have my own space to talk to the other family. Promise.'],
      [/\b(love|crush|date|dating|cute)\b/i, 'Love is fine. Love with the same intent is even better 😌'],
      [/\b(join|early|sign|signup|waitlist|download)\b/i, 'Tap “Get in early” na! I’ll wait here.'],
      [/\b(hi|hello|hey|namaste|hii|heyy)\b/i, 'Namaste beta! Have you eaten?'],
      [/\b(no|nope|never|stop)\b/i, 'Fine. No pressure. (A little pressure.)']
    ];
    var FALLBACK = ['Hmm. Tell me more, beta.', 'Forwarding this to the family group 😄', 'Eat first, then we’ll talk.', 'Ok. Should I ask Sharma aunty? Just kidding.'];
    var fb = 0, busy = false, played = false, timers = [];
    function scrollEnd() { log.scrollTop = log.scrollHeight; }
    function bubble(k, who, text) {
      var p = document.createElement('p'); p.className = 'y-cm ' + k;
      if (who && k !== 'r') { var b = document.createElement('b'); b.textContent = who; p.appendChild(b); }
      p.appendChild(document.createTextNode(text)); log.appendChild(p); scrollEnd(); return p;
    }
    function typing(k) { var p = document.createElement('p'); p.className = 'y-cm t ' + k; p.setAttribute('aria-hidden', 'true'); p.innerHTML = '<i></i><i></i><i></i>'; log.appendChild(p); scrollEnd(); return p; }
    function later(fn, ms) { timers.push(setTimeout(fn, reduce ? 0 : ms)); }
    function play() {
      if (played) return; played = true;
      if (reduce) { SCENE.forEach(function (m) { bubble(m[0], m[1], m[2]); }); return; }
      var i = 0;
      (function next() {
        if (i >= SCENE.length) return;
        var m = SCENE[i++], t = typing(m[0]);
        later(function () { t.remove(); bubble(m[0], m[1], m[2]); later(next, m[0] === 's' ? 1300 : 750); }, m[0] === 'r' ? 650 : 950);
      })();
    }
    function answer(text) {
      var r = null;
      for (var k = 0; k < REPLIES.length; k++) if (REPLIES[k][0].test(text)) { r = REPLIES[k][1]; break; }
      if (!r) { r = FALLBACK[fb % FALLBACK.length]; fb++; }
      return r;
    }
    function send(text) {
      text = (text || '').replace(/\s+/g, ' ').trim().slice(0, 140);
      if (!text || busy) return;
      busy = true; bubble('r', 'You', text); input.value = '';
      later(function () {
        var t = typing('l');
        later(function () { t.remove(); bubble('l', 'Mom', answer(text)); busy = false; }, 900 + Math.min(900, text.length * 12));
      }, 350);
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); if (!on) return; send(input.value); });
    $$('button', qr).forEach(function (b) { b.addEventListener('click', function () { if (on) send(b.textContent); }); });
    /* the scene starts once the loader has gone and the hero is on screen */
    var heroObs = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting && on && H.classList.contains('lo')) { setTimeout(play, 900); heroObs.disconnect(); }
    }, { threshold: .3 });
    /* re-arm the observer whenever the loader finishes (re-observing makes it report the current state again) */
    var arm = function () { if (played) return; heroObs.unobserve(log); heroObs.observe(log); };
    new MutationObserver(function () { if (H.classList.contains('lo') && on) arm(); }).observe(H, { attributes: true, attributeFilter: ['class'] });
    new MutationObserver(function () { if (on && H.classList.contains('lo')) arm(); }).observe(B, { attributes: true, attributeFilter: ['class'] });
    arm();
  })();

  /* ---------------- "Spill the tea" taps the chai glass (same as before) ---------------- */
  (function () {
    var b = $('#gspill'); if (!b) return;
    b.addEventListener('click', function () {
      var sec = $('#g5'), hit = sec && $('.chai-hit', sec), ed = sec && $('.chai-ed', sec);
      if (hit && !hit.hidden && hit.getClientRects().length) hit.click();
      else if (ed) ed.focus();
      else if (sec) sec.scrollIntoView({ block: 'center' });
    });
  })();

  /* ---------------- two worlds: the three profile cards take turns at the front ---------------- */
  (function () {
    var box = $('#gm .y-swp'); if (!box) return;
    var cs = $$('i', box), order = [2, 0, 1], vis = false, hov = false;   /* order[slot] = card; slot 0 is the front */
    function lay() { order.forEach(function (ci, slot) { var c = cs[ci]; c.classList.remove('s0', 's1', 's2'); c.classList.add('s' + slot); }); }
    function step() { if (!on || !vis || hov || reduce) return; order = [order[2], order[0], order[1]]; lay(); }
    lay();
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }).observe(box);
    box.addEventListener('pointerenter', function () { hov = true; }); box.addEventListener('pointerleave', function () { hov = false; });
    setInterval(step, 2600);
  })();

  /* ---------------- intent tickets (radio group) ---------------- */
  var tix = $$('#git .y-tix');
  function pick(k) { tix.forEach(function (b, i) { b.setAttribute('aria-checked', i === k ? 'true' : 'false'); b.tabIndex = i === k ? 0 : -1; }); }
  tix.forEach(function (b, k) {
    b.addEventListener('click', function () { pick(k); });
    b.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0; if (!d) return; e.preventDefault(); var n = (k + d + tix.length) % tix.length; tix[n].focus(); pick(n); });
  });
  pick(2);

  /* ---------------- how it works: the panels slide sideways while the section is pinned ---------------- */
  var hw = $('#ghw'), tr = hw && $('.y-hw-tr', hw), bar = hw && $('.y-hw-bar', hw);
  /* the phones keep their real proportions and shrink only if the panel is shorter than a phone */
  function fitPhones() {
    var st = $('#ghw .y-step'); if (!st) return;
    var cs = getComputedStyle(st), room = st.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    var z = desk() && B.classList.contains('y-anim') ? clamp(room / 462, .55, 1) : 1;
    if (hw && hw.__z !== z) { hw.__z = z; hw.style.setProperty('--mpz', z.toFixed(3)); }
  }
  function hwFrame(vh) {
    if (!tr) return;
    if (!(desk() && B.classList.contains('y-anim'))) { if (tr.__x != null) { tr.style.transform = ''; tr.__x = null; hw.style.height = ''; hw.__h = 0; } return; }
    var dist = Math.max(0, tr.scrollWidth - innerWidth), hgt = Math.round(vh + dist * 1.1);
    if (hw.__h !== hgt) { hw.__h = hgt; hw.style.height = hgt + 'px'; }
    var r = hw.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
    var p = clamp(-r.top / Math.max(1, hw.offsetHeight - vh), 0, 1), x = (-p * dist).toFixed(1);
    if (tr.__x !== x) { tr.__x = x; tr.style.transform = 'translate3d(' + x + 'px,0,0)'; if (bar) bar.style.setProperty('--p', p.toFixed(3)); }
  }

  /* ---------------- chapters: side lines ---------------- */
  var chapters = [], gdHTML = null;
  function buildChapters() {
    chapters = $$('#gm section[data-gdot]').filter(function (s) { return !s.hidden; });
    var gd = $('#gd'); if (!gd) return; if (gdHTML == null) gdHTML = gd.innerHTML;
    gd.innerHTML = chapters.map(function (s, i) { return '<a href="#' + s.id + '" aria-label="' + s.dataset.gdot + '"' + (i ? '' : ' class="on"') + '></a>'; }).join('');
  }

  /* ---------------- smooth wheel scroll (lerp .1, like Lenis) ---------------- */
  var sTarget = scrollY, sCur = scrollY, smoothing = false, setY = -1;
  function maxY() { return H.scrollHeight - innerHeight; }
  addEventListener('wheel', function (e) {
    if (!on || reduce || !fine || e.ctrlKey) return;
    if (e.target.closest && e.target.closest('dialog, textarea, [contenteditable], .mnav, #mnav, .y-chat-log, .nts-view, .rthx-w')) return;
    var d = $('#dlg'); if (d && d.open) return;
    e.preventDefault();
    if (!smoothing) sTarget = sCur = scrollY;
    sTarget = clamp(sTarget + e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1), 0, maxY());
    smoothing = true;
  }, { passive: false });
  function jumpTo(y) { smoothing = false; sTarget = sCur = y; scrollTo({ top: y, behavior: 'instant' }); }
  window.__gxTo = function (y) { if (!on) return; if (reduce) { jumpTo(y); return; } if (!smoothing) sCur = scrollY; sTarget = clamp(y, 0, maxY()); smoothing = true; };
  ['keydown', 'pointerdown', 'touchstart'].forEach(function (t) { addEventListener(t, function (e) { if (t === 'keydown' && ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].indexOf(e.key) < 0) return; if (t === 'pointerdown' && e.pointerType === 'mouse' && e.button !== 1) return; smoothing = false; }, { passive: true }); });

  /* ---------------- transition 1 → 2 (umohsg-style): the hero's star grows until the screen is lime,
     then the lime lifts away with a wavy edge and section 2 is underneath.
     transition 2 → 3: section 3 rises over section 2 like a sheet, inset and curved at the top, then flattens. ---------------- */
  var stack = $('#gm .y-stack'), hero = $('#g1'), why = $('#gwy'), twS = $('#gtw'), twIn = twS && $(':scope > .y-in', twS), fx = $('#yfx');
  var fxStar = fx && $('.y-fx-star', fx), fxSheet = fx && $('.y-fx-sheet', fx), fxWave = fx && $('.y-fx-wave', fx), spark = $('#g1 .y-st-spark');
  var vel = 0, prevY = scrollY;
  function sm2(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
  function transFrame(vh, y) {
    if (!B.classList.contains('y-anim') || !hero || !fx) return;
    var vw = innerWidth, nh = (document.querySelector('nav') || {}).offsetHeight || 70;
    /* phase 1: the star */
    /* when the card is taller than the screen (phones), the star waits until the end of the card is in view */
    var start = B.classList.contains('y-pin1') ? 0 : Math.max(0, card.offsetTop + card.offsetHeight - vh * .85);
    var hr = hero.getBoundingClientRect(), p1 = clamp((-hr.top - start) / (vh * .9), 0, 1), e1 = sm2(p1);
    /* section 2 is tucked behind the last screen of the hero (the stack is pulled up by one screen), so it is
       already in place, stuck at the top, the moment the star has filled the screen. The next screen of scrolling
       lifts the lime like a curtain off a still section 2 (section 3 is pushed one screen further down for this). */
    if (stack.__vh !== vh) { stack.__vh = vh; stack.style.marginTop = (-vh) + 'px'; if (twS) twS.style.marginTop = vh + 'px'; }
    var q2 = clamp(-stack.getBoundingClientRect().top / vh, 0, 1);
    var live = p1 > 0.002 && q2 < .999;
    fx.classList.toggle('on', live);
    if (spark) spark.style.opacity = p1 > 0.002 ? '0' : '';
    card.style.transform = p1 > 0 && p1 < 1 ? 'scale(' + (1 - .05 * e1).toFixed(4) + ')' : '';
    if (!live) { card.style.opacity = ''; hero.style.visibility = ''; return; }
    /* the star is drawn as a vector outline (clip-path) on a full-screen layer at its real size each frame:
       it stays sharp at any size and can never spill past the screen. It glides to the centre of the visible
       area early, grows fully inside the screen first, and only then outgrows it as the lime fills in. */
    var sr = spark ? spark.getBoundingClientRect() : { left: vw * .7, top: vh * .4, width: 34, height: 34 };
    var sx = sr.left + sr.width / 2, sy = sr.top + sr.height / 2, tx = vw / 2, ty = nh + (vh - nh) / 2;
    var m = sm2(p1 / .45), cx = sx + (tx - sx) * m, cy = sy + (ty - sy) * m;
    var fit = Math.min(vw, vh - nh) * .46;                                   /* tip radius that still fits the screen */
    /* the radius at which the star covers every corner of THIS screen (its narrowest point is ~0.43 of the tip radius) */
    var far = Math.max(Math.hypot(cx, cy), Math.hypot(vw - cx, cy), Math.hypot(cx, vh - cy), Math.hypot(vw - cx, vh - cy));
    var full = far / .43 * 1.12;
    var R0 = spark ? sr.width / 2 : 17, R = p1 < .5 ? R0 + (fit - R0) * sm2(p1 / .5) : fit + (full - fit) * sm2((p1 - .5) / .5);    /* covers the screen just as p1 reaches 1 */
    fxStar.style.clipPath = starPath(cx, cy, R, p1 * 120);
    /* the lime sheet fades in under the star, then rides up with the wave as section 2 arrives */
    /* the lime background stays hidden until the star itself covers every corner of the screen
       (the star's narrowest point, between two tips, is about 0.43 of its tip radius), then switches on unseen */
    var covered = R * .43 >= far || p1 >= .999, waveH = vh * .16;
    fxSheet.style.opacity = covered ? '1' : '0';
    fxStar.style.opacity = covered ? '0' : '1';
    card.style.opacity = covered ? '0' : '';
    hero.style.visibility = covered ? 'hidden' : '';   /* under the lime the whole hero bows out, so only section 2 is behind the curtain (no dark band) */
    fxSheet.style.transform = 'translate3d(0,' + (-q2 * (vh + waveH)).toFixed(1) + 'px,0)';
    fxWave.style.transform = 'translate3d(' + (-(p1 * .15 + q2 * .35) * 100).toFixed(2) + '%,0,0) scaleY(' + (1 - q2 * .4).toFixed(3) + ')';
  }
  function sheetFrame(vh, y) {
    if (!twS) return;
    if (!B.classList.contains('y-anim')) return;
    why.style.setProperty('--wt', Math.min(0, vh - why.offsetHeight) + 'px');
    var r = twS.getBoundingClientRect();
    var d = y - prevY; prevY = y; if (Math.abs(d) > 300) d = 0; vel += (d - vel) * .2;
    if (r.top > vh || r.top < -vh) { if (twS.__q !== 1) { twS.style.setProperty('--sx', '0px'); twS.style.setProperty('--sr', '0px'); twIn.style.setProperty('--sk', '0deg'); twS.__q = 1; } return; }
    var q = clamp((vh - r.top) / (vh * .9), 0, 1), e = 1 - Math.pow(1 - q, 2);
    twS.__q = q;
    twS.style.setProperty('--sx', ((1 - e) * (desk() ? vw5() : 16)).toFixed(1) + 'px');
    twS.style.setProperty('--sr', ((1 - e) * (desk() ? 170 : 90)).toFixed(1) + 'px');
    var sk = r.top > 0 ? clamp(vel * .05, -2.2, 2.2) * (1 - e * .6) : 0;
    twIn.style.setProperty('--sk', sk.toFixed(2) + 'deg');
  }
  function vw5() { return innerWidth * .05; }
  /* does the hero card fit on screen (then it holds still while the star grows)? decided once per screen size,
     never per frame, so the layout can't flip while scrolling */
  function decidePin() {
    if (!card || !B.classList.contains('y-anim')) return;
    var nh = (document.querySelector('nav') || {}).offsetHeight || 70;
    B.classList.toggle('y-pin1', card.offsetHeight + nh + 4 <= innerHeight + 1);
  }
  /* the hero sparkle's outline (same curves as its SVG, a 24-unit box), scaled to tip radius R, turned by deg */
  var STAR = [[12, 0], [12.8, 6.6], [17.4, 11.2], [24, 12], [17.4, 12.8], [12.8, 17.4], [12, 24], [11.2, 17.4], [6.6, 12.8], [0, 12], [6.6, 11.2], [11.2, 6.6], [12, 0]];
  function starPath(cx, cy, R, deg) {
    var k = R / 12, a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    var pt = function (p) { var x = (p[0] - 12) * k, y = (p[1] - 12) * k; return (cx + x * c - y * s).toFixed(1) + ' ' + (cy + x * s + y * c).toFixed(1); };
    var d = 'M' + pt(STAR[0]);
    for (var i = 1; i < STAR.length; i += 3) d += 'C' + pt(STAR[i]) + ' ' + pt(STAR[i + 1]) + ' ' + pt(STAR[i + 2]);
    return 'path("' + d + 'Z")';
  }
  function transOff() {
    if (fx) fx.classList.remove('on'); if (spark) spark.style.opacity = ''; if (card) { card.style.transform = ''; card.style.opacity = ''; } if (hero) hero.style.visibility = '';
    if (stack) { stack.style.marginTop = ''; stack.__vh = 0; } if (twS) twS.style.marginTop = '';
    B.classList.remove('y-pin1');
    if (twS) { twS.style.removeProperty('--sx'); twS.style.removeProperty('--sr'); twS.__q = null; } if (twIn) twIn.style.removeProperty('--sk');
    if (why) why.style.removeProperty('--wt');
  }

  /* ---------------- the frame loop ---------------- */
  var lastY = -1, lastW = 0;
  function frame() {
    if (!on) return;
    var y = scrollY, vh = innerHeight;
    if (smoothing) {
      if (setY >= 0 && Math.abs(y - setY) > 3) smoothing = false;
      else { sCur += (sTarget - sCur) * .1; if (Math.abs(sTarget - sCur) < .5) { sCur = sTarget; smoothing = false; } scrollTo({ top: sCur, behavior: 'instant' }); y = scrollY; setY = y; }
    } else setY = -1;
    if (y !== lastY || innerWidth !== lastW) {
      if (innerWidth !== lastW) { layBurst(); fitPhones(); }
      lastY = y; lastW = innerWidth;
      hwFrame(vh); transFrame(vh, y); sheetFrame(vh, y);
      var cur = 0, dark = false;
      chapters.forEach(function (s, i) { var r = s.getBoundingClientRect(); if (r.top <= vh * .5) cur = i; });
      [$('#g1'), why, merge, $('#g5'), $('.ft')].forEach(function (s) { if (!s) return; var r = s.getBoundingClientRect(); if (r.top <= vh * .5 && r.bottom > vh * .5) dark = true; });
      B.classList.toggle('y-dark', dark);
      var gd = $('#gd'); if (gd) { var cid = '#' + (chapters[cur] && chapters[cur].id); for (var k = 0; k < gd.children.length; k++) { var x = gd.children[k], w2 = x.getAttribute('href') === cid; if (x.classList.contains('on') !== w2) x.classList.toggle('on', w2); } }
    }
    requestAnimationFrame(frame);
  }
  addEventListener('resize', function () { clearTimeout(frame.rt); frame.rt = setTimeout(function () { if (on) { lastY = -1; lastW = 0; deselect(); decidePin(); } }, 150); });
  document.addEventListener('gx:rebuild', function () { if (on) { buildChapters(); lastY = -1; } });

  /* ---------------- switch on / off with GenZ ---------------- */
  var failT = 0;
  function enable() {
    on = true; B.classList.add('gx'); B.classList.toggle('y-anim', !reduce);
    buildChapters(); swapIn(); photos(); observe(); layBurst(); decidePin(); fitPhones(); setTimeout(function () { decidePin(); fitPhones(); }, 1500);
    whenLoaded(); clearTimeout(failT); failT = setTimeout(heroIn, 7000);
    sTarget = sCur = scrollY; smoothing = false; lastY = -1; lastW = 0; requestAnimationFrame(frame);
  }
  function disable() {
    on = false; smoothing = false;
    ['gx', 'y-anim', 'y-in-done', 'y-dark'].forEach(function (c) { B.classList.remove(c); });
    swapOut(); if (io) io.disconnect(); resetEdits(); transOff();
    $$('#gm .y-on').forEach(function (x) { x.classList.remove('y-on'); });
    var gd = $('#gd'); if (gd && gdHTML != null) gd.innerHTML = gdHTML;
    if (tr) { tr.style.transform = ''; tr.__x = null; } if (hw) { hw.style.height = ''; hw.__h = 0; }
  }
  function sync() { var w = want(); if (w && !on) enable(); else if (!w && on) disable(); }
  new MutationObserver(sync).observe(B, { attributes: true, attributeFilter: ['class'] });
  sync();
})();
