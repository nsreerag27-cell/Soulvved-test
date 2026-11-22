# Prompt: "Our Story" on the Soulvved website

Paste everything below into your AI coding tool, or hand it to the web developer. Attach `soulvved-invite.html` (the working prototype) and both logo SVGs.

---

## Task

Add the Soulvved story to our website so visitors immediately feel "that's my family too". Reuse the hand-drawn invitation design from the attached `soulvved-invite.html`: same fonts, doodles, colours and copy, adapted for the web. Build it in the site's existing framework and components. Don't add a new stack.

## Where it goes

1. **Homepage section, "Why we built Soulvved"**: place it directly below the hero, before the features. It's a short teaser:
   - Small hand-drawn envelope with the violet heart seal. When the section scrolls into view (or on click), the envelope opens and the card rises, reading "You're invited / & someone worth the wait".
   - One line: "One of us turned 26, and home said: time to get married. Sound familiar?"
   - Three problem chips: "You see 10 of 1,000", "Your number gets shared", "Every 'no' turns into an argument"
   - Button: **Read our story →** linking to `/our-story`
2. **New page `/our-story`**: the full invitation scroll. Add it to the main nav as "Our Story" and to the footer.
3. **About page** (if one exists rename it as "Our Story"): replace or lead with the same story so the site doesn't tell two versions.

## Design

- Colours:
  - Lavender background `#E8E4FF`
  - Paper panels `#FFFDF8` nb   
  - Ink `#1B1830`
  - Soft text `#5F5A73`
  - Violet accent `#5A4BFF`
  - Indigo `#2F1B8F`
- Fonts: Gloria Hallelujah (headings, rotated −3°), Caveat 700 (violet accents), Patrick Hand (body). Self-host them with `font-display: swap`.
- Panels: rounded paper cards (radius 40) on lavender.
  - **Desktop (≥1024 px):** lay the panels out as tall cards side by side, 3 per row, like a printed invitation spread.
  - **Tablet:** 2 per row.
  - **Mobile:** single column.
- Doodles: inline SVG with the hand-drawn wobble. Strokes draw themselves when scrolled into view (stroke-dashoffset animation); text fades and rises 20 px.
- Logo: white-theme SVG on light backgrounds, dark-theme SVG on dark sections.

## Page content for `/our-story` (exact copy, in order)

1. **Hero / opening:** envelope that opens on load (click to replay). Then "You're INVITED", the couple doodle (plain clothes, no religious symbols), "You & ______", "DD / MM / 20?? — yours to pick", "whenever you're ready" (clock), "wherever home is" (house), and "This is where Soulvved is taking you."
2. **Our story:** "One of us turned 26, and home said: time to get married. Sound familiar?" / "The parents went through thousands of profiles and brought back ten. Their picks, not ours, and what we wanted was hard to put into words." / "So we built Soulvved, where you and your family choose together." / "— Team Soulvved ♡"
3. **What's in a name?** "SOUL + WEDDING", then the logo, then "…and say it out loud: it sounds like solved ✓". Mission box: "Make matrimony open, collaborative and stress-free. You at the centre of your story, family by your side." Then "Built for the young generation — with their families in mind, not against them."
4. **The old way:** funnel doodle (1,000 profiles → parents' filter → 10 they liked → you), then the seven problems:
   - Their picks, not ours: You see 10 of 1,000. No say in the rest.
   - Lost in translation: What we wanted never reached them.
   - Numbers, handed out: A stranger calls, and your number is shared.
   - Calls at odd hours: Tired after work, and the phone rings.
   - One app for everyone: Same screens for parents and kids.
   - Thousands of profiles: Too many. You give up.
   - Saying no meant a showdown: Every "no" turned into an argument.
5. **The WhatsApp chain:** nine zig-zag steps (Mom, Dad or Sis finds a profile → Takes a screenshot → Shares it on WhatsApp → You open WhatsApp → You reply → Mother checks → Father forgets → The profile gets lost → *Everything becomes messy*), a scribble, then "with Soulvved: one shared shortlist. Nothing gets lost." On desktop this can run horizontally as a snake across the card.
6. **The Soulvved way:** six features with icons:
   - One account, two logins
   - See the whole picture
   - They suggest, you decide
   - Say no, without the fight
   - One profile at a time
   - Your number stays yours

   Use the same one-line descriptions as the app.
7. **Closing CTA:** envelope doodle with "ready to begin?", a hand-drawn oval button reading "BEGIN YOUR JOURNEY →" that links to our existing app download / waitlist CTA, and "— Team Soulvved".

## Rules

- **Faith-neutral** throughout: no religious symbols, attire or phrases.
- **Team voice:** "we / Team Soulvved", no individual founder names.
- Respect `prefers-reduced-motion`: show everything static with no envelope animation.
- Performance: no animation libraries heavier than needed (CSS + IntersectionObserver is enough), Lighthouse performance ≥ 90 on mobile, and no layout shift when fonts load.
- Accessibility: real `h1`/`h2` headings in order, `aria-label` on doodles, the envelope works by keyboard (Enter/Space) and the page passes contrast checks.
- SEO:
  - Title: "Our Story – Soulvved"
  - Meta description: "Built for the young generation, with their families in mind. Why we built Soulvved, a matrimony app where you and your family choose together."
  - Open Graph image: the open envelope with the logo

## Done when

1. The homepage teaser opens its envelope on scroll and links to `/our-story`.
2. `/our-story` shows all seven sections with the exact copy, in a 3-up / 2-up / 1-up responsive layout.
3. The nav and footer link to it.
4. With reduced motion on, nothing animates and nothing is hidden.
