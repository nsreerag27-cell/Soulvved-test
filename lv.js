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

  /* V123 · the design is used in Normal mode, Light and Dark (GenZ keeps its own). Dark adds body.lvd. */
  function isLight() { return !B.classList.contains('genz'); }
  function isDark() { return B.classList.contains('dark'); }

  /* ---- hero profile cards: photo + photo bars ---- */
  var deckCards = $$('#deck .n-pc');
  /* a card's photo is only fetched when it is about to come to the front (position 0-4), so 13 profiles don't
     download 13 photos at once; cards with data-photo get theirs from the Unsplash id in the markup */
  function photoFor(c) {
    if (c.style.getPropertyValue('--ph')) return;
    var id = c.getAttribute('data-photo');
    if (id) { c.style.setProperty('--ph', U(id, 600)); return; }
    var n = (c.querySelector(':scope > b') || {}).textContent || '';
    c.style.setProperty('--ph', PH[/meera/i.test(n) ? 'meera' : /rohan/i.test(n) ? 'rohan' : 'ananya']);
  }
  function loadNear() { deckCards.forEach(function (c) { if (+c.getAttribute('data-pos') <= 4) photoFor(c); }); }
  deckCards.forEach(function (c) { c.insertAdjacentHTML('afterbegin', '<i class="lv-bars" aria-hidden="true"><b></b><b></b><b></b></i>'); });
  loadNear();
  if (deckCards.length) {
    var dm = new MutationObserver(loadNear);
    deckCards.forEach(function (c) { dm.observe(c, { attributes: true, attributeFilter: ['data-pos'] }); });
  }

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
    new Array(4).join('<span>Your choice</span><i></i>' + '<span class="ow"><svg viewBox="0 -1090 6648 1410" style="width:6.648em;height:1.410em"><use href="#ow-t"/></svg></span>' + '<i></i>') + '</div></div>');
  /* V122 outlined words as one-piece outlines (overlaps merged), so the T has no inner lines */
  document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><path id="ow-t" vector-effect="non-scaling-stroke" d="M247 0V-590H10V-729H657V-590H417V0Z M669 0V-729H833V-441H842Q866 -491 919 -518Q972 -546 1034 -546Q1084 -546 1124 -533Q1165 -520 1195 -492Q1225 -463 1241 -416Q1258 -369 1258 -300V0H1094V-270Q1094 -319 1082 -352Q1071 -385 1045 -402Q1019 -419 975 -419Q932 -419 900 -400Q868 -381 851 -348Q833 -315 833 -273V0Z M1588 9Q1491 9 1422 -25Q1353 -59 1316 -121Q1280 -183 1280 -265Q1280 -353 1318 -416Q1356 -478 1426 -512Q1495 -545 1588 -545Q1693 -545 1763 -506Q1833 -466 1866 -396Q1898 -325 1888 -231H1450Q1451 -191 1469 -164Q1487 -136 1520 -122Q1552 -107 1595 -107Q1643 -107 1678 -124Q1713 -142 1723 -170H1884Q1874 -114 1834 -74Q1793 -34 1730 -12Q1667 9 1588 9ZM1447 -324H1724Q1722 -356 1708 -379Q1692 -406 1662 -420Q1631 -433 1588 -433Q1546 -433 1514 -418Q1483 -404 1466 -377Q1451 -354 1447 -324Z M1913 0V-536H2077V0ZM1996 -598Q1951 -598 1928 -617Q1905 -636 1905 -666Q1905 -701 1930 -718Q1955 -735 1996 -735Q2040 -735 2063 -716Q2086 -698 2086 -666Q2086 -632 2061 -615Q2036 -598 1996 -598Z M2132 0V-536H2281L2287 -451H2293Q2310 -495 2349 -520Q2387 -544 2439 -544Q2452 -544 2462 -543Q2473 -543 2481 -542V-393Q2471 -395 2459 -396Q2447 -397 2436 -397Q2392 -397 2361 -382Q2331 -368 2314 -337Q2298 -307 2296 -260V0Z M3019 9Q2970 9 2932 -3Q2894 -15 2867 -37Q2840 -58 2825 -86H2818L2813 0H2657V-729H2821V-449H2828Q2851 -494 2903 -520Q2955 -546 3019 -546Q3076 -546 3123 -527Q3170 -507 3203 -471Q3237 -435 3255 -384Q3273 -333 3273 -269Q3273 -183 3241 -121Q3209 -59 3152 -25Q3095 9 3019 9ZM2966 -117Q3010 -117 3042 -135Q3074 -153 3091 -187Q3108 -221 3108 -269Q3108 -305 3098 -332Q3089 -360 3070 -380Q3052 -399 3026 -410Q3000 -420 2967 -420Q2921 -420 2888 -402Q2855 -384 2838 -353Q2821 -322 2821 -283V-252Q2821 -215 2839 -184Q2856 -153 2889 -135Q2921 -117 2966 -117Z M3297 0V-729H3461V0Z M3794 9Q3697 9 3628 -25Q3559 -59 3522 -121Q3486 -183 3486 -265Q3486 -353 3524 -416Q3562 -478 3632 -512Q3701 -545 3794 -545Q3899 -545 3969 -506Q4039 -466 4072 -396Q4104 -325 4094 -231H3656Q3657 -191 3675 -164Q3693 -136 3726 -122Q3758 -107 3801 -107Q3849 -107 3884 -124Q3919 -142 3929 -170H4090Q4080 -114 4040 -74Q3999 -34 3936 -12Q3873 9 3794 9ZM3653 -324H3930Q3928 -356 3914 -379Q3898 -406 3868 -420Q3837 -433 3794 -433Q3752 -433 3720 -418Q3689 -404 3672 -377Q3657 -354 3653 -324Z M4371 10Q4306 10 4255 -2Q4204 -15 4169 -38Q4134 -62 4115 -95Q4095 -128 4093 -169H4254Q4256 -144 4271 -127Q4285 -110 4312 -101Q4339 -92 4376 -92Q4428 -92 4456 -107Q4484 -121 4484 -150Q4484 -173 4473 -185Q4461 -197 4435 -202Q4408 -208 4360 -213Q4271 -223 4216 -240Q4161 -257 4136 -289Q4110 -321 4110 -374Q4110 -426 4142 -465Q4173 -503 4232 -525Q4291 -546 4374 -546Q4449 -546 4505 -526Q4561 -506 4594 -468Q4627 -430 4631 -375H4475Q4473 -399 4459 -414Q4446 -429 4424 -437Q4402 -444 4372 -444Q4327 -444 4299 -430Q4270 -417 4270 -387Q4270 -367 4283 -356Q4296 -345 4325 -339Q4354 -333 4400 -328Q4490 -320 4544 -303Q4598 -285 4622 -252Q4647 -219 4647 -162Q4647 -109 4616 -71Q4586 -32 4525 -11Q4463 10 4371 10Z M4927 10Q4862 10 4811 -2Q4760 -15 4725 -38Q4690 -62 4671 -95Q4651 -128 4649 -169H4810Q4812 -144 4827 -127Q4841 -110 4868 -101Q4895 -92 4932 -92Q4984 -92 5012 -107Q5040 -121 5040 -150Q5040 -173 5029 -185Q5017 -197 4991 -202Q4964 -208 4916 -213Q4827 -223 4772 -240Q4717 -257 4692 -289Q4666 -321 4666 -374Q4666 -426 4698 -465Q4729 -503 4788 -525Q4847 -546 4930 -546Q5005 -546 5061 -526Q5117 -506 5150 -468Q5183 -430 5187 -375H5031Q5029 -399 5015 -414Q5002 -429 4980 -437Q4958 -444 4928 -444Q4883 -444 4855 -430Q4826 -417 4826 -387Q4826 -367 4839 -356Q4852 -345 4881 -339Q4910 -333 4956 -328Q5046 -320 5100 -303Q5154 -285 5178 -252Q5203 -219 5203 -162Q5203 -109 5172 -71Q5142 -32 5081 -11Q5019 10 4927 10Z M5224 0V-536H5388V0ZM5307 -598Q5262 -598 5239 -617Q5216 -636 5216 -666Q5216 -701 5241 -718Q5266 -735 5307 -735Q5351 -735 5374 -716Q5397 -698 5397 -666Q5397 -632 5372 -615Q5347 -598 5307 -598Z M5443 0V-536H5602L5607 -442H5616Q5641 -492 5694 -519Q5747 -546 5808 -546Q5858 -546 5898 -533Q5939 -520 5969 -492Q5999 -463 6015 -416Q6032 -369 6032 -300V0H5868V-270Q5868 -319 5856 -352Q5845 -385 5819 -402Q5793 -420 5749 -420Q5706 -420 5674 -401Q5642 -381 5625 -348Q5607 -315 5607 -273V0Z M6342 177Q6258 177 6199 156Q6140 135 6108 97Q6076 58 6071 7H6227Q6232 26 6246 40Q6261 54 6286 60Q6311 67 6344 67Q6388 67 6419 56Q6450 45 6467 21Q6483 -3 6483 -41V-125H6476Q6454 -81 6403 -57Q6353 -32 6292 -32Q6238 -32 6194 -51Q6150 -69 6118 -103Q6087 -136 6070 -183Q6053 -231 6053 -289Q6053 -367 6083 -425Q6114 -483 6168 -514Q6223 -546 6295 -546Q6358 -546 6406 -522Q6455 -498 6477 -455H6485L6492 -536H6647V-63Q6647 16 6613 69Q6578 123 6510 150Q6442 177 6342 177ZM6351 -155Q6392 -155 6421 -170Q6451 -185 6467 -213Q6483 -240 6483 -275V-302Q6483 -339 6467 -366Q6451 -394 6422 -410Q6393 -425 6353 -425Q6311 -425 6281 -409Q6251 -392 6235 -361Q6218 -331 6218 -289Q6218 -248 6234 -217Q6251 -187 6280 -171Q6310 -155 6351 -155Z"/><path id="ow-f" vector-effect="non-scaling-stroke" d="M247 0V-590H10V-729H657V-590H417V0Z M747 0 594 -536H752L824 -261L851 -134H859L885 -261L951 -536H1119L1185 -261L1211 -131H1216L1245 -261L1317 -536H1469L1314 0H1118L1062 -221L1032 -363H1026L996 -221L941 0Z M1745 10Q1675 10 1617 -9Q1560 -27 1519 -63Q1478 -99 1455 -151Q1433 -202 1433 -268Q1433 -354 1472 -416Q1510 -479 1580 -512Q1650 -546 1745 -546Q1815 -546 1872 -527Q1929 -508 1971 -473Q2012 -437 2034 -385Q2056 -333 2056 -268Q2056 -182 2018 -120Q1980 -57 1910 -24Q1840 10 1745 10ZM1745 -117Q1791 -117 1824 -135Q1857 -153 1875 -187Q1892 -221 1892 -268Q1892 -303 1882 -331Q1872 -359 1853 -379Q1835 -398 1807 -409Q1780 -419 1745 -419Q1699 -419 1666 -401Q1633 -383 1615 -349Q1598 -315 1598 -268Q1598 -232 1608 -205Q1618 -177 1637 -158Q1655 -138 1683 -128Q1710 -117 1745 -117Z M2290 0V-411H2198V-536H2290V-584Q2290 -655 2334 -692Q2377 -729 2458 -729H2581V-619H2508Q2480 -619 2467 -608Q2454 -597 2454 -572V-536H2572V-411H2454V0Z M2803 10Q2746 10 2700 -10Q2653 -29 2619 -65Q2585 -102 2567 -153Q2549 -204 2549 -268Q2549 -354 2581 -416Q2613 -478 2670 -511Q2728 -545 2803 -545Q2853 -545 2891 -533Q2929 -521 2956 -500Q2983 -479 2998 -450H3005L3010 -536H3165V0H3003L3002 -87H2995Q2972 -43 2920 -17Q2868 10 2803 10ZM2856 -116Q2901 -116 2934 -135Q2967 -153 2984 -184Q3001 -215 3001 -253V-284Q3001 -323 2984 -353Q2966 -383 2934 -401Q2901 -419 2856 -419Q2813 -419 2782 -401Q2750 -384 2732 -350Q2715 -316 2715 -268Q2715 -220 2732 -186Q2749 -152 2780 -134Q2812 -116 2856 -116Z M3220 0V-536H3378L3385 -444H3393Q3417 -494 3466 -520Q3514 -546 3576 -546Q3643 -546 3692 -517Q3741 -487 3763 -427H3772Q3801 -489 3854 -517Q3907 -546 3974 -546Q4040 -546 4088 -520Q4136 -494 4162 -441Q4188 -387 4188 -302V0H4024V-279Q4024 -322 4014 -354Q4004 -385 3980 -403Q3956 -420 3915 -420Q3874 -420 3846 -402Q3817 -384 3801 -353Q3786 -322 3786 -282V0H3622V-277Q3622 -322 3612 -354Q3601 -386 3577 -403Q3553 -420 3513 -420Q3472 -420 3443 -402Q3415 -384 3400 -353Q3385 -322 3385 -282V0Z M4231 0V-536H4395V0ZM4314 -598Q4269 -598 4246 -617Q4223 -636 4223 -666Q4223 -701 4248 -718Q4273 -735 4314 -735Q4358 -735 4381 -716Q4404 -698 4404 -666Q4404 -632 4379 -615Q4354 -598 4314 -598Z M4450 0V-729H4614V0Z M4669 0V-536H4833V0ZM4752 -598Q4707 -598 4684 -617Q4661 -636 4661 -666Q4661 -701 4686 -718Q4711 -735 4752 -735Q4796 -735 4819 -716Q4842 -698 4842 -666Q4842 -632 4817 -615Q4792 -598 4752 -598Z M5166 9Q5069 9 5000 -25Q4931 -59 4894 -121Q4858 -183 4858 -265Q4858 -353 4896 -416Q4934 -478 5004 -512Q5073 -545 5166 -545Q5271 -545 5341 -506Q5411 -466 5444 -396Q5476 -325 5466 -231H5028Q5029 -191 5047 -164Q5065 -136 5098 -122Q5130 -107 5173 -107Q5221 -107 5256 -124Q5291 -142 5301 -170H5462Q5452 -114 5412 -74Q5371 -34 5308 -12Q5245 9 5166 9ZM5025 -324H5302Q5300 -356 5286 -379Q5270 -406 5240 -420Q5209 -433 5166 -433Q5124 -433 5092 -418Q5061 -404 5044 -377Q5029 -354 5025 -324Z M5743 10Q5678 10 5627 -2Q5576 -15 5541 -38Q5506 -62 5487 -95Q5467 -128 5465 -169H5626Q5628 -144 5643 -127Q5657 -110 5684 -101Q5711 -92 5748 -92Q5800 -92 5828 -107Q5856 -121 5856 -150Q5856 -173 5845 -185Q5833 -197 5807 -202Q5780 -208 5732 -213Q5643 -223 5588 -240Q5533 -257 5508 -289Q5482 -321 5482 -374Q5482 -426 5514 -465Q5545 -503 5604 -525Q5663 -546 5746 -546Q5821 -546 5877 -526Q5933 -506 5966 -468Q5999 -430 6003 -375H5847Q5845 -399 5831 -414Q5818 -429 5796 -437Q5774 -444 5744 -444Q5699 -444 5671 -430Q5642 -417 5642 -387Q5642 -367 5655 -356Q5668 -345 5697 -339Q5726 -333 5772 -328Q5862 -320 5916 -303Q5970 -285 5994 -252Q6019 -219 6019 -162Q6019 -109 5988 -71Q5958 -32 5897 -11Q5835 10 5743 10Z"/></defs></svg>');
  var mqw = $('.lv-mq');
  if (mqw) mqw.insertAdjacentHTML('beforeend', '<div class="tr b">' + new Array(4).join('<span class="ow"><svg viewBox="0 -1090 5988 1410" style="width:5.988em;height:1.410em"><use href="#ow-f"/></svg></span>' + '<i></i><span class="o">One yes</span><i></i>') + '</div>');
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
  /* V123 · Dark mode's moving background: bands of violet light (inspired by the Netflix careers site).
     They lean toward the pointer and brighten near it, and stretch a little as the page scrolls.
     Plain gradients moved with transforms only, so they cost very little. */
  var cur = document.createElement('div'); cur.className = 'lv-cur';
  (function () {
    var h = '', n = 9;
    for (var i = 0; i < n; i++) {
      var x = (i + .5) / n * 100 + Math.sin(i * 7.3) * 4, w = 7 + (i * 37 % 5) * 1.8, o = .16 + (i * 53 % 4) * .06;
      h += '<b style="--x:calc(' + x.toFixed(1) + '% - ' + (w / 2).toFixed(1) + 'vw);--w:' + w.toFixed(1) + 'vw;--o:' + o.toFixed(2) + (i === 5 ? ';--hot:#E9E6FF' : '') + '"></b>';
    }
    cur.innerHTML = h;
  })();
  bg.insertBefore(cur, cvs);
  var CB = Array.prototype.slice.call(cur.children), CBo = CB.map(function (b) { return +b.style.getPropertyValue('--o'); });
  function bands() {
    if (!W) return;
    var sp = scrollY / Math.max(1, document.documentElement.scrollHeight - VH), sy = .82 + .18 * Math.sin(sp * 6.2832 * 3);
    for (var i = 0; i < CB.length; i++) {
      var cx = (i + .5) / CB.length * W, d = sS > .02 ? sX - cx : 0, k = sS > .02 ? Math.max(0, 1 - Math.abs(d) / (W * .3)) * sS : 0;
      CB[i].style.setProperty('--dx', (d * .1 * k + Math.sin(sp * 9 + i) * 14).toFixed(1) + 'px');
      CB[i].style.setProperty('--sy', sy.toFixed(3));
      CB[i].style.opacity = Math.min(.7, CBo[i] + k * .35).toFixed(3);
    }
    if (Math.abs(mX - sX) > .5 || Math.abs(mY - sY) > .5 || Math.abs(mS - sS) > .01) { sX += (mX - sX) * .14; sY += (mY - sY) * .14; sS += (mS - sS) * .1; queueDraw(); }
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
    if (dk) { bands(); return; }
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
  var dk = null;
  function sync() {
    var want = isLight(), d = want && isDark();
    if (d !== dk) { dk = d; B.classList.toggle('lvd', d); if (want && on) { bgSize(); } }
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
    hwVars();
    mq2W = mq2 ? mq2.offsetWidth : 0;
    var sh = document.documentElement.scrollHeight;
    if (on && (sh !== lastSH || innerWidth !== W || innerHeight !== VH)) { lastSH = sh; bgSize(); }
  }
  var lastSH = 0, mq2W = 0;
  /* section 5: keep the gradient continuous across its two halves */
  function hwVars() {
    var a = $('#hw'), b = $('#story'); if (!a || !b) return;
    var h = a.getBoundingClientRect().height;   /* the exact (fractional) height, so the two halves meet without a hairline */
    B.style.setProperty('--hw-y', h + 'px');
  }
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
    if (mq && T.mq && scrollY > T.mq.top - vh * 1.5 && scrollY < T.mq.top + T.mq.h + vh * 1.5) {
      var x = (scrollY - T.mq.top + vh) * -.35;
      mq.style.transform = 'translate3d(' + Math.round(x) + 'px,0,0)';
      if (mq2) mq2.style.transform = 'translate3d(' + Math.round(-x - mq2W * .4) + 'px,0,0)';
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

  /* V122 · lv-bl on <body> while the middle of the screen is over a blue section (section 5, thoughts, footer),
     so the little side dots can turn white there */
  var blEls = ['#hw', '#story', '#nhw', '#n7', '#ft'].map(function (s) { return $(s); }).filter(Boolean), blQ = false;
  function blTick() {
    blQ = false; var y = innerHeight / 2, on = false;
    for (var i = 0; i < blEls.length; i++) { var r = blEls[i].getBoundingClientRect(); if (r.height && r.top <= y && r.bottom >= y) { on = true; break; } }
    B.classList.toggle('lv-bl', on);
  }
  addEventListener('scroll', function () { if (!blQ) { blQ = true; requestAnimationFrame(blTick); } }, { passive: true });
  blTick();

  sync();
})();
