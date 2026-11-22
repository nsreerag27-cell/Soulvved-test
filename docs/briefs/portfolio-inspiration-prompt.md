# PROMPT: design and motion only (paste into the other Claude account and attach `portfolio-reference.html`)

---

You are a senior creative front-end developer and UI designer. I have a landing page for my matrimony app with its own content, copy, sections and screens. **Keep all of that exactly as it is.** Your job is to restyle and re-animate it using the design system, layout patterns, typography behaviour, scroll interactions, transitions and colour method of the attached `portfolio-reference.html`.

Read the whole reference file first. Reproduce its JavaScript architecture, timings, easings and CSS patterns. Take **no text, copy, section topics or numbers** from it; use only its design language.

## 1. Constraints
- Single self-contained `index.html`. Libraries only from CDNs: GSAP 3.12.5 + ScrollTrigger (cdnjs), Lenis 1.1.13 (jsDelivr npm), Three.js r128 only if my page already uses it. Google Fonts.
- Respect `prefers-reduced-motion` (no pinning, no animation, everything visible). At `max-width: 860px`: no pinned horizontal scroll, no custom cursor, stacked layouts, no sideways scroll.
- If GSAP fails to load, all content must still be visible.

## 2. Typography
Barlow Condensed 800/700/600, uppercase, for display: line-height ≈ .84–.9, huge sizes with `clamp()`. DM Sans 400/500/700 for body (18px, 1.55). JetBrains Mono 11–13px, uppercase, letter-spacing .06–.1em for labels, counters, chips and nav.
Hero pattern: the product/brand name on its own giant line (≈ 3.7× the size of the line below it), the message beneath in two condensed lines, then body sub-line, then two buttons (solid pill + outline pill).

## 3. Colour theory (method only; you choose the colours)
Do not copy the reference's colours. Look at my page's existing brand colours and logo, then build a palette with the same method the reference uses:
- **60% neutral:** a warm, softly tinted off-white (never pure white) as the main page colour, with a slightly darker secondary tone.
- **30% dominant:** my main brand colour for the hero and the closing section, plus one very dark tinted neutral (a near-black tinted toward the brand hue, never `#000`) for dark sections, text and the footer.
- **10% accent:** one colour that sits opposite (complementary) or split-complementary to the dominant colour on the colour wheel. Use it sparingly: one highlighted word per headline, small dots, counters, chip and row hovers, key details.
- Optional: one soft tint of a supporting hue for a single light section, used the way the reference uses its pale blue section.
- Pick the exact values yourself, explain the choice in one line, and define them as CSS variables (`--paper`, `--paper2`, `--ink`, `--dominant`, `--accent`, `--tint`).
- Contrast: accent on dominant only for large type; small text on the dominant colour uses the off-white; dark text on accent and tint. Check every pairing.
- Sections switch theme through `body[data-theme]`, which recolours the header, cursor, progress bar and hover colours as the user scrolls (like the reference's `light`, `dark`, `red`, `blue` themes; rename them to match your palette).

## 4. Layout system
- Fixed header: a chapter counter on the left (current section number / total number of sections, generated from my page's own sections, formatted like the reference's two-digit style), "Menu" + two-bar burger on the right, no logo. Right-edge chapter index (labels appear on hover) with one entry per section, labelled with my own section names. 4px progress bar at the top. Dark footer.
- Hero: 100vh, availability-style pill with a pinging dot, giant name line, two condensed message lines, sub-line, two buttons, and on the right a **tilted (-9°) three-column looping reel of phone mockups** using *my existing screens*. Two floating chips that bob over the reel. Edge gradients so the reel fades into the background behind the text and the header.
- Sections: huge condensed section titles, giant outlined "ghost" section numbers behind content (numbered to match my own section order), eyebrow labels with a short accent rule, numbered hover-fill rows for lists, bordered column cards, pill chips.
- My pinned/horizontal showcase of screens becomes the pinned sideways gallery with the round fixed **Story / Grid** toggle (bottom-right).
- A giant outlined **marquee** between two sections (one word solid in the dominant colour, one word filled with the accent and ink outline).
- Each section except the last ends with a large "Next" bar (use my own next-section name as its wording) that triggers the wipe transition (arrow rotates and the row shifts on hover).
- Phones: realistic device frame (titanium gradient bezel, black inner rim, camera pill, home bar, diagonal glass reflection). No box-shadows on clipped phones.

## 5. Motion and interaction spec (replicate exactly)
- **Smooth scroll:** Lenis `lerp: 0.1`, wired to ScrollTrigger (`lenis.on('scroll', ScrollTrigger.update)`, `lenis.raf` driven from `gsap.ticker`, `lagSmoothing(0)`). Stop Lenis while the loader or menu is open.
- **Loader:** full-screen dominant colour, mono labels, giant counter 000→100 (1.7s `power2.inOut`), brand-name letters sliding up (stagger .06), then the panel lifts away with `clip-path: inset(0 0 100% 0)` (0.9s `power3.inOut`); the hero starts 0.45s before the lift ends. Once per session, 5s failsafe.
- **Hero entrance:** headline lines slide up from `translateY(110%)` inside `overflow:hidden` wrappers (1.1s `power3.out`, stagger .1); other items fade and rise (0.9s, stagger .12); reel fades in.
- **Reel:** duplicated phone stacks looped with `yPercent` tweens (≈ 40s / 52s / 46s, alternating directions); `timeScale` rises with Lenis scroll velocity; whole reel drifts ±40/±30px with the mouse (`quickTo`, 1.2s).
- **Reveals:** `[data-reveal]` fade + rise 40px (0.9s `power2.out`, `top 90%`); `[data-split]` headings split into words in `overflow:hidden` wrappers and slide up (1s, stagger .06); `[data-clip]` visuals reveal with `clip-path: inset(100% 0 0 0)` → `inset(0)` (1.1s `power3.out`).
- **Section-to-section transition (scrubbed):** every new section (except hero and the pinned one) starts as `clip-path: inset(90px 4vw 0 4vw round 56px)` and opens to `inset(0)` as it scrolls in (`start: 'top 98%'`, `end: 'top 20%'`, `scrub: true`). The hero scales to .9 (transform-origin bottom) as you leave it. Ghost numbers drift with parallax.
- **Velocity skew:** every `h2` gets `skewY` = clamp(velocity × .18, ±7°), eased ×.12 per frame, via `gsap.quickSetter`.
- **Pinned horizontal gallery:** pin the wrapper, move the track by `-(track.scrollWidth − innerWidth)`, `scrub: 1`, pin length = distance × 1.5, `anticipatePin: 1`, `invalidateOnRefresh: true`, **`refreshPriority: 10`**. Rebuild with `gsap.context` on width change; stacked layout for reduced motion, ≤ 860px and Grid view.
- **Wipes (menu and Next-chapter links), alternating:** (a) a skewed clip-path polygon in ink sweeping left to right (0.6s `power3.inOut`); (b) a dominant-colour vertical inset wipe from the bottom (0.6s). While covered, a huge condensed title card with that section's own name and number (taken from my page's wording) fades in, the page jumps (`lenis.scrollTo(el, {immediate:true, force:true})`), the card fades out and the wipe exits. Lock input while running.
- **Menu:** full-screen ink panel slides from `yPercent:-100` to 0 (0.8s `power3.inOut`); links stagger in (y 60→0, delay .4); huge condensed links with mono numbers and the **two-layer text-roll hover** (`.r1/.r2` spans, `translateY(-100%)`, 0.55s `cubic-bezier(.645,.045,.355,1)`, second layer in the hover colour); Escape closes; burger bars morph into an X.
- **Cursor** (`pointer: fine` only): 8px dot + 36px ring via `quickTo` (dot .12s, ring .4s); ring grows to 56px on links and becomes a filled 96px circle with a mono label from `data-cursor`. Magnetic buttons (move 25% toward the pointer, spring back).
- **Phones:** 3D tilt on hover (`rotationY/X` ±11°, `transformPerspective: 900`, scale 1.04), glare angle follows the pointer, spring back with `elastic.out(1,.6)`.
- **Small details:** count-up numbers on scroll (only where I already have numbers), velocity-reactive marquee, row hover fills the whole row with the accent tint and shifts 16px right, chips fill on hover, buttons swap colour with text-roll on hover.

## 6. Gotchas (avoid)
- Never put a CSS `transform` on an element GSAP animates with `yPercent`/`x`. The menu has no CSS transform and stays `display:none` until opened.
- Pinned section: give the pin `refreshPriority`; use margins on its children rather than padding on the pinned element.
- `clip-path` rectangles cut off `box-shadow` at rounded corners.
- Park the cursor off-screen (`x:-200, y:-200`) at start.
- Size menu links with `clamp(36px, min(7vw, 9.6vh), 110px)` so all of my menu items fit a 900px-high viewport (scale down if I have more than six).
- A stray `background:` inside a multi-layer `background` value silently breaks the gradient. Re-read the CSS.
- Call `ScrollTrigger.refresh()` after fonts load and after toggling Grid view.

## 7. Deliverable and QA
Return the restyled single `index.html` (publish as an artifact if you can) with my content, copy and screens untouched. Before handing over: syntax-check the JS, test at 1440×900 and 390×844, confirm no horizontal scroll on mobile, no console errors, all my links still work, the loader can't trap the user, and text contrast is readable everywhere. Finish with 5 short bullets listing which design elements from the reference you applied and where.
