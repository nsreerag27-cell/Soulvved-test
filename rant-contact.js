/* =====================================================================
   MOONFALL V121 · optional name + email with a thought (Normal mode) or a rant (GenZ mode)
   - Adds a small "Add your name and email (optional)" option to the thoughts pad (#n7)
     and to the GenZ chai booth bar (#g5, both the 3D and the 2D chai).
   - The name and email are NEVER shown: the floating thoughts and the sticky notes only use the text.
   - They are attached to the submit events (detail.name / detail.email) and sent to the backend
     with the text.

   BACKEND: POST {SOLVVED_API}{RANT_PATH}  (JSON)
     { "text": "...", "name": "Asha" | null, "email": "asha@example.com" | null,
       "source": "thoughts" | "rant", "mode": "light" | "dark" | "genz", "page": "home", "sent_at": ISO time }
   Nothing is sent while window.SOLVVED_API is not set (the API address isn't confirmed yet).
   If a send fails (offline, server down, CORS not allowed yet), the item is kept in this browser
   and tried again on the next visit (at most 20 kept).
   ===================================================================== */
(function () {
  'use strict';
  var RANT_PATH = window.SOLVVED_RANT_PATH || '/rants';
  var QKEY = 'svq';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var B = document.body;
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /* ---------- sending ---------- */
  function api() { var a = window.SOLVVED_API; return a ? String(a).replace(/\/+$/, '') : ''; }
  function readQ() { try { return JSON.parse(localStorage.getItem(QKEY) || '[]') || []; } catch (e) { return []; } }
  function writeQ(q) { try { if (q.length) localStorage.setItem(QKEY, JSON.stringify(q.slice(-20))); else localStorage.removeItem(QKEY); } catch (e) {} }
  function post(item) {
    return fetch(api() + RANT_PATH, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(item), keepalive: true })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r; });
  }
  function send(item) {
    if (!api()) return;                                   /* backend address not set yet: nothing leaves the browser */
    post(item).catch(function () { var q = readQ(); q.push(item); writeQ(q); });
  }
  function flush() {
    if (!api()) return;
    var q = readQ(); if (!q.length) return;
    writeQ([]);
    q.forEach(function (it) { post(it).catch(function () { var r = readQ(); r.push(it); writeQ(r); }); });
  }
  function mode() { return B.classList.contains('genz') ? 'genz' : B.classList.contains('dark') ? 'dark' : 'light'; }

  /* ---------- the optional fields ---------- */
  var uid = 0;
  function fields(kind) {
    var id = 'who' + (++uid);
    var w = document.createElement('div');
    w.className = 'who ' + (kind === 'g' ? 'who-chai' : 'who-pad');
    w.innerHTML =
      '<button type="button" class="who-t" aria-expanded="false" aria-controls="' + id + '">' +
        '<span class="who-plus" aria-hidden="true"></span>' + (kind === 'g' ? 'Add name &amp; email' : 'Add your name and email') + ' <em>optional</em></button>' +
      '<div class="who-f" id="' + id + '" hidden>' +
        '<div class="who-row">' +
          '<input type="text" name="who-name" placeholder="Your name" aria-label="Your name (optional)" autocomplete="name" maxlength="80">' +
          '<input type="email" name="who-email" placeholder="Email" aria-label="Email (optional)" autocomplete="email" inputmode="email" maxlength="120">' +
        '</div>' +
        '<p class="who-n">' + (kind === 'g' ? 'Your name &amp; email stay anonymous. Zero tea traced back to you.' : 'Your name and details will remain anonymous.') + '</p>' +
        '<p class="who-err" role="alert" hidden>That email doesn\'t look right. Fix it, or leave it empty.</p>' +
      '</div>';
    var t = $('.who-t', w), f = $('.who-f', w), n = $('[name=who-name]', w), e = $('[name=who-email]', w), er = $('.who-err', w);
    t.addEventListener('click', function () {
      var open = f.hidden; f.hidden = !open; t.setAttribute('aria-expanded', open); w.classList.toggle('open', open);
      if (open) n.focus();
    });
    e.addEventListener('input', function () { if (!er.hidden && (!e.value.trim() || EMAIL.test(e.value.trim()))) { er.hidden = true; e.removeAttribute('aria-invalid'); } });
    /* Enter in a field moves on / does nothing (it must not send the form by surprise) */
    [n, e].forEach(function (x) { x.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); if (x === n) e.focus(); } }); });
    return {
      el: w,
      get: function () { var nm = n.value.trim().replace(/\s+/g, ' '), em = e.value.trim(); return { name: nm || null, email: em && EMAIL.test(em) ? em : null, bad: !!em && !EMAIL.test(em) }; },
      check: function () {
        var v = this.get();
        if (v.bad) { if (f.hidden) t.click(); er.hidden = false; e.setAttribute('aria-invalid', 'true'); e.focus(); return false; }
        return true;
      },
      close: function () { f.hidden = true; t.setAttribute('aria-expanded', 'false'); w.classList.remove('open'); er.hidden = true; }
    };
  }

  /* ---------- Normal mode: the thoughts pad ---------- */
  var pad = $('#pad'), go = $('#go'), meta = $('#n7meta'), T = null;
  if (pad && go) {
    T = fields('n');
    pad.parentNode.insertBefore(T.el, meta || pad.nextSibling);
    /* check the email before the pad sends (capture phase runs before the pad's own click handler) */
    document.addEventListener('click', function (ev) {
      if (ev.target.closest && ev.target.closest('#go') && !T.check()) { ev.stopPropagation(); ev.preventDefault(); }
    }, true);
  }
  document.addEventListener('thoughts:submit', function (ev) {
    var v = T ? T.get() : { name: null, email: null };
    if (ev.detail) { ev.detail.name = v.name; ev.detail.email = v.email; }
    send({ text: ev.detail && ev.detail.text || '', name: v.name, email: v.email, source: 'thoughts', mode: mode(), page: 'home', sent_at: new Date().toISOString() });
    if (T) T.close();
  });

  /* ---------- GenZ mode: the chai booth (3D or 2D builds its bar after it loads) ---------- */
  var G = null;
  function hookChai() {
    var bar = $('#g5 .chai-bar');
    if (!bar || bar.querySelector('.who')) return !!bar;
    G = fields('g');
    bar.insertBefore(G.el, bar.firstChild);
    return true;
  }
  if (!hookChai()) {
    var mo = new MutationObserver(function () { if (hookChai()) mo.disconnect(); });
    var g5 = $('#g5'); if (g5) mo.observe(g5, { childList: true, subtree: true });
  }
  document.addEventListener('click', function (ev) {
    if (G && ev.target.closest && ev.target.closest('#g5 .chai-go') && !G.check()) { ev.stopPropagation(); ev.preventDefault(); }
  }, true);
  document.addEventListener('chai:submit', function (ev) {
    var v = G ? G.get() : { name: null, email: null };
    if (ev.detail) { ev.detail.name = v.name; ev.detail.email = v.email; }
    send({ text: ev.detail && ev.detail.text || '', name: v.name, email: v.email, source: 'rant', mode: 'genz', page: 'home', sent_at: new Date().toISOString() });
    if (G) G.close();
  });

  flush();
})();
