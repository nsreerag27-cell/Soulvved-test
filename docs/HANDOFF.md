# Handoff: claude.ai Project "Soulvved Web" → Claude Code

Written 22 Nov 2026 at the end of the claude.ai session, at **Moonfall V119**.
This file is the full state of the project: what happened since V113, what is approved, what is a prototype,
what is waiting, and the technical lessons learned. CLAUDE.md is the short version; read this when you need detail.

---

## 1. Version timeline since V113

| Version | What it is | Status |
|---|---|---|
| V113 | Mobile/tablet redesign of Normal mode (desktop unchanged). Last version covered by docs/SOULVVED-WEBPAGE-KT.md. | Approved |
| V114 | Whole Normal-mode home page rebuilt to the manager's storyline brief (docs/briefs/manager-storyline-brief.md), plus the new Our Story page. GenZ left as it was. | **Approved. This is the current Light and Dark design.** |
| V115 | Light-mode-only redesign inspired by a sample portfolio site (docs/briefs/portfolio-*). Files light.css + light.js. | **Dropped** in V118. Files archived in docs/archive/v115-light-redesign/ |
| V116 | GenZ mode rebuilt in the manager's order with his GenZ copy, plus the V115 motion language (genz.css + genz.js). | Superseded by V117 |
| V117 | V116 cleaned up after two design reviews (docs/reviews/GENZ-DESIGN-REVIEW-V116-V117.md). Palette A kept. | **GenZ prototype, not yet approved.** User: "Will work on the genz mode later." |
| V118 | Light mode back to V114 (light.css/light.js and their two fonts removed). GenZ = V117. | Current base |
| V119 | Folder tidy-up: icons in favicon/, all change notes in versions/, vercel.json rewrite for /favicon.ico. | Approved |
| V120 | (Claude Code, 23 Nov) New Light mode "Dawn" (lv.css + lv.js, Lando + Dusk inspired) and a rebuilt Our Story page in the same look. Details: versions/CHANGES-MOONFALL-V120.txt. | **Current version** |

Full per-version notes: versions/CHANGES-MOONFALL-V<n>.txt (V114's notes were lost when the first V114 was
deleted and rebuilt; its content is described below).

## 2. What V114 did (current Normal mode)

Manager's three-act storyline (Why → How → What next). Home page order on desktop and mobile:

1. Hero `#n1` — "Your choice. Their blessing." Swipeable profile cards kept; % match removed. User decisions:
   the badge spot on each card shows the profile's **intent** (Just Starting Out / Open to Right Match /
   Ready for Marriage); the three floating chips were **removed and not replaced**; the ★ (shortlist) button stays.
2. Why we built Soulvved `#wy` — hand-drawn invitation envelope teaser that opens on scroll, chips
   ("You see 10 of 1,000", "Your number gets shared", "Every 'no' turns into an argument"), link to our-story.html.
   User decided the order Hero → teaser → Two worlds.
3. Two worlds `#tw` — Matrimony sites + Dating apps, closing line.
4. Your intent `#it` — three intent cards (names match the app).
5. How it works — desktop `#hw` + `#story` (3D phone turns between **four** steps: Discover, Talk, Proceed to
   parents, Families meet; phone3d.js now has 4 screens); phones/tablets `#nhw` (four 2D phones).
6. For parents — desktop `#n5`, phones/tablets `#m5`. No subscription/payment lines. "The app is free to use."
7. Safe by design `#sf` — first call, contact details, links, report and block.
8. Story cards `#st` — The spark, The ask, The forever.
9. Invite & earn `#ie` — ₹250, hidden behind `FLAGS.invite` in script.js (preview with `?invite=1`).
10. Rant booth `#n7` — writing pad + floating thoughts.
11. FAQ `#n8` — six questions from `const A` in script.js, link to faq.html.
12. Footer + waitlist dialog `#dlg` (radio toggle "I'm looking for a match / I'm a parent").

Other V114 pieces: our-story.html/.css/.js + og-our-story.png (designed freely; the manager said avoid
soulvved-invite.html), about.html now redirects, vercel.json redirects /about → /our-story, handwriting fonts in
assets/fonts (Gloria Hallelujah, Caveat, Patrick Hand + OFL licences), `index.html#join` opens the waitlist
(used by other pages).

The manager's claims "with Soulvved: one shared shortlist", "Your number stays yours" and "See the whole picture"
appear **only on the Our Story page**, where he placed them. The user said: "Say these only where he mentioned."

## 3. GenZ mode now (V117 prototype)

Order: Hero (chat window, stickers, ticker unchanged; new manager copy on the left) → Why we built it →
Two worlds (two chat threads) → Your vibe → How it works (pinned sideways gallery on desktop) → For parents →
Safety (yellow section) → marquee strip → Your story (pinned canvas stage, unchanged art) → Invite (flag) →
Rant booth (chai, unchanged + "Spill the tea" button that taps the glass) / Hot takes (sticky notes, unchanged) →
FAQ (GenZ questions, same answers; `#gfaq` built in script.js) → footer (GenZ text swapped in by genz.js).

Never change without being asked: hero chat window (#gwin/#gchat), chai rant booth (#g5, assets/chai.js,
chai2d.js), sticky notes (#g6, assets/notes.js, data/notes.json), music player (#mp), GenZ fonts
(Bricolage Grotesque, Instrument Serif), letter hover jerk (gSplit in script.js), colours, 32 px grid background.

GenZ waitlist: same radio toggle as Normal, labelled "I'm looking / I'm the parent"; success
"You're in. We'll ping you before launch." Header and dialog buttons read "Get in early" (swapped by genz.js).

## 4. Pending and parked work

Ask the user before starting any of these.
- **GenZ V117 prototype**: approve, adjust or revert. Open flags: the teaser and FAQ heading use Normal words
  (no GenZ copy given); hero chat says "Shortlist shared".
- **Section-by-section review of Normal mode** against the manager's brief: started at section 1 (decisions in
  §2 applied). Continue section by section: list the brief's changes, show a prototype, implement after approval.
- **Hooks**: the manager wants every section to have a "hook" (make users curious to keep reading without
  losing the vibe). On hold: "stick to his previous content plan".
- **Our Story page**: rebuilt in V120. The manager may want to review it: it is a scrolling story (not his
  3-up invitation-card grid) and the doodles are clean line drawings (not hand-drawn fonts).
- **Light-mode redesign**: done in V120 ("Dawn"). Rejected along the way: near-white, serif fonts, arches
  (V120 first draft, "Mandap"), a light following the mouse, star dots. Still to do: replace the Unsplash
  placeholder photos (hero profiles, story cards, Our Story shortlist) with real ones in assets/.
- **Invite & earn shows in Dark mode** although it should be hidden (section style overrides `hidden`);
  Light mode hides it since V120.
- **Old claims on SEO pages**: faq.html and how-it-works.html still mention subscriptions, one shared
  shortlist, etc., which the manager's brief removes from the product story.
- **Manager's "Fix before launch" list** (brief, Part 1): the test leftovers are gone from index.html
  (checked); still to verify on all pages and with real app screenshots when supplied.
- **"Mobile work"** (keyword): other pages, GenZ on phones, skip the 3D phone download on phones/tablets.
- **"Notework"**, **"Rework"**, **"test mode"** (testv1): see CLAUDE.md keywords.
- **Backend**: waitlist OTP flow and rants need the FastAPI CORS fix; confirm domain spelling
  (soulvved.com vs solvved.com/.in) before SEO or CORS work.
- **KT for the manager** (docs/SOULVVED-WEBPAGE-KT.md) describes V113; update it to the current page when asked.

## 5. Technical lessons (avoid repeating these bugs)

- `styles.css` sets `html{scroll-behavior:smooth}`. Any JS that scrolls frame by frame must use
  `scrollTo({top, behavior:'instant'})`, and smooth-scroll engines set `scroll-behavior:auto` on html
  (genz.css: `html:has(body.gx){scroll-behavior:auto!important}`). Otherwise the wheel "can't scroll".
- `overflow:hidden` on an ancestor breaks `position:sticky` (3D phone story, pinned galleries). Use `overflow:clip`.
- Global rule `section{min-height:100vh;display:flex;align-items:center}` in styles.css: new sections that pin
  or stack need `display:block; min-height:0`.
- Do not give a section `clip-path` if it contains the chai canvas (#g5) or the story stage (#gstory).
- `data-join` on any button opens the waitlist; `data-dot` on #nm sections builds the Normal side dots
  (buildDots); `data-gdot` on #gm sections builds GenZ chapters (genz.js).
- `.n-only` / `.g-only` show text per mode. Script order: script.js, then genz.js (genz.js restores its text
  swaps before any other mode script runs).
- GenZ inertial wheel in script.js steps aside when `body.gx` is on; `sGo()` routes through `window.__gxTo`.
- `FLAGS.invite` (script.js line 2) shows Invite & earn in both modes; `?invite=1` previews it.
- After any release bump `?v=<n>` on styles.css, responsive.css, genz.css, script.js, genz.js in index.html and
  `<meta name="soulvved-version" content="Moonfall V<n>">` so phones don't load cached files.

## 6. How things were tested in the claude.ai session

- Serve the folder: `python -m http.server 8000`, open http://localhost:8000.
- Playwright (headless Chrome) scripts checked: no sideways overflow and no console errors at 1440, 820 and
  390 px; real mouse-wheel scrolling to the bottom and back; PageDown; menu jumps; next bars; side dots;
  waitlist submit fires `waitlist:submit` with `for`; chai spill; `?invite=1`; switching Light → GenZ → Light →
  Dark leaves no leftovers; favicon swaps light/dark.
- The loader takes ~8 s; wait for `html.lo` before testing.

## 7. Earlier history

The old account's full chat history (11 Oct – 18 Nov 2026, from the first idea to V112) is in docs/history/:
a date-ordered log of every user request tagged by version, the full conversations as Markdown, and the raw
export. See docs/history/README.md.

## 8. Where the claude.ai Project lives

The Project "Soulvved Web" on claude.ai still holds the original docs and moonfall-v112.zip. Earlier version
zips (V112–V119) are wherever the user downloaded them. Nothing in that Project is needed beyond what is in
this folder.
