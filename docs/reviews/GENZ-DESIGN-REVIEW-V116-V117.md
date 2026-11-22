# GenZ mode design review (V116 → V117)

Written 22 Nov 2026 in the claude.ai Project. Records why the V117 GenZ prototype looks the way it does.

## V116 · what the user asked for
"Use these transitions, scroll animations, font scroll animations etc (from the V115 Light-mode redesign) for the
genz mode with new layout (Contents should be the genz version of what manager suggested). Stick to the current
fonts, font hovering, design, colour schema and grid background at places that match. I don't want you to change
the chat feature in hero page, rant (chai) feature, sticky note feature and music player."

GenZ copy used is the manager's GenZ wording from docs/briefs/manager-storyline-brief.md (Part 2).
Two places had no GenZ copy, so they use the Normal-mode words (flagged to the user):
"Why we built Soulvved" teaser, and the FAQ heading "Questions families ask".
Flag: the hero chat still says "Shortlist shared" (chat must stay unchanged), although the manager wants the
shared-shortlist claim only on the Our Story page.

## Review 1 · Anthropic `frontend-design` skill (.claude/skills/frontend-design)
Design plan kept within the GenZ rules: night #0c0818, paper #f3eee3, yellow #ffd23f, violet #5b4bff,
ink #16101f, sticker pink #ff7ac6 / mint #7ff0b0; Bricolage Grotesque (84% width) + Instrument Serif italic;
left-aligned; the family group chat is the page's organising metaphor and its one memorable thing.
Seven findings, all applied in V117:
1. "02 — Why we built it" eyebrow above every heading (template tell) → removed.
2. Numbers on non-sequential sections (big outlined 01–10, "05 / 10" counter) → removed; numbers kept only for
   How it works 01–04 and story 01–03. Progress bar replaces the counter.
3. One highlighted word in many headlines → only the hero's yellow "blesses" stays (GenZ original, with its hop).
4. Fade-up on every card → removed. Kept (user asked for these): smooth wheel scroll, letter reveal on headings,
   section clip-open, wipes, full-screen menu, pinned sideways How-it-works gallery, marquee, custom cursor.
5. Same white card everywhere → Two worlds became two chat threads; Safety became big lines with icons, no boxes.
6. Extra italic labels on buttons, "Scroll, bestie"/"Keep scrolling", and → in button/link text → removed.
   "First in line" and "Your turn" stay (GenZ originals).
7. Middle dots in mock UI → "Designer, Kochi", "First call: Sat, 7 pm, planned by both".

## Review 2 · `ui-ux-pro-max` skill (.claude/skills/ui-ux-pro-max), run from the user's downloaded copy
- Its generated design system for "matrimony dating app genz playful" suggested rose #E11D48 / orange,
  Fredoka + Nunito and a testimonials carousel. Not used: user rules keep GenZ fonts/colours, Fredoka is aimed at
  children's apps, and pre-launch testimonials would be invented.
- Findings applied in V117: contrast (small yellow-on-violet and violet-on-yellow labels were 3.73:1, below 4.5:1;
  they were the removed eyebrows), emoji used as icons on the For-parents cards → SVG icons,
  "animate 1–2 key elements per view" (same as point 4 above).
- Passed: text sizes and line height, visible focus, reduced motion, 24 px+ targets, no sideways scroll.

## Palette decision
User was allowed to change GenZ colours ("should match the theme of the page") and was shown three options:
A Current, tuned · B Group-chat lilac (#140c33 / #f1edff / #ffd23f / #5b4bff / #ff4d94) · C Marigold night
(#1b1030 / #fbf4e6 / #ffb627 / #6a4cff / #ff5c8a). **User chose A** (keep the current GenZ colours).

## Status
V117 GenZ is a prototype the user has not approved yet. User said: "Will work on the genz mode later."
It is what ships in V118/V119 (GenZ files: genz.css, genz.js, the #gm markup in index.html).
The original V114 GenZ (before the redesign) only exists in the user's moonfall-v114.zip.
