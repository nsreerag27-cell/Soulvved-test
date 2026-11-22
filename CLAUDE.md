# Soulvved landing page ("Moonfall") — instructions for Claude Code

This project moved here from a claude.ai Project ("Soulvved Web") on 22 Nov 2026. Continue exactly as before.
Read `docs/HANDOFF.md` at the start of any non-trivial task: it has the full state, pending work and lessons learned.
The project's full earlier history (11 Oct – 18 Nov, first idea → V112) is in `docs/history/`: search
`docs/history/USER-REQUESTS-TIMELINE.md` when the user refers to something done before, or asks "why is it like this".

## The project
- **Soulvved**: a matrimony app that feels like a modern dating app, with separate logins for the **prospect**
  and their **parents**. Families connect only when both people say yes. This folder is the **marketing landing
  page** (goal: join the early-access waitlist).
- Static site: plain HTML/CSS/JS, no framework, no build step. Three.js for the 3D phone and chai glass.
- Two repos: the team's **GitLab** repo (this folder; the teammate pushes it) and the user's own **GitHub**
  repo, which the user pushes to manually and hosts on **Vercel** as a demo for teammates (not public yet). Backend is an existing
  **FastAPI** app (waitlist OTP flow and rants come later; never connect to a database directly).
- Versions are named **Moonfall V<n>**. **Current: V120** (23 Nov 2026).
- Two modes: **Normal** (Light/Dark toggle, professional company page) and **GenZ** (Instagram-trend,
  playful, Indian family humour, never gamified or "AI slop").

## Current state (V120)
- Section order (manager's storyline): Hero → Why we built it → Two worlds → Intent → How it works → For parents
  → Safety → Story cards → Invite (flagged) → Rant booth → FAQ → footer.
- **Light mode = the approved V120 "Dawn" design** (`lv.css` + `lv.js`, switched on only in Light mode via
  `body.lv`): lavender page, Mona Sans, one continuous background with contour lines that bend around the mouse,
  night panels, Lando-style slide-overs, smooth wheel + keyboard glide. Inspired by landonorris.com and the
  Dusk template (dusk-app-template.vercel.app).
- **Dark mode = still the V114 design.** **GenZ mode = the V117 prototype, not yet approved** (user will work on it later).
- **Our Story page = rebuilt in V120** in the same look (Light and Dark), manager's copy kept.
- Photos in Light mode and Our Story are Unsplash placeholders (loaded from Unsplash) until real photos are supplied.
- Details: `docs/HANDOFF.md`. Per-version notes: `versions/CHANGES-MOONFALL-V<n>.txt`.

## How the user works (follow strictly)
1. **Build on the latest version the user names.** "Go back to V<n>" means revert to that version's state.
2. **Show a prototype before changing the main code, and wait for approval.** Build the prototype outside the
   live files, as a copy in `D:\Soulvved Claude\prototypes\moonfall-v<n>\` (never a git branch, never inside the
   GitLab repo), serve it, show screenshots or a local link, then apply after "yes".
3. **Keep the existing design unless asked.** Change only what was asked. Use the page's own colours, fonts and theme.
4. **No AI-slop design**: no generic identical cards, beige/cream-with-terracotta, cheap glows, gimmicks,
   numbered eyebrows on non-steps, a highlighted word in every headline, emoji as icons, fade-up on everything.
   Prefer simple, symmetric layouts that don't jump when tapped.
5. **No scroll or loading lag.** Watch performance on every change.
6. **Don't make the manager's requested changes unless the user explicitly says to.**
7. **Never break** the loader, the Dark/GenZ toggles, the waitlist buttons (`data-join`), the SEO pages, the
   hero profile cards, the 3D phone, the rant booth, or (in GenZ) the hero chat, chai booth, sticky notes and
   music player.
8. Explain changes in plain, non-technical words: the user is not a developer. Ask one short question when a
   request is ambiguous and a wrong guess would be costly; otherwise make the sensible choice and say so.

## Releasing a version (every change the user approves)
1. Bump `?v=<n>` on every CSS/JS tag in `index.html` and `<meta name="soulvved-version" content="Moonfall V<n>">`.
2. Write `versions/CHANGES-MOONFALL-V<n>.txt` in plain words: built on which version, what changed, files, tested.
3. Also save a full zip to `D:\Soulvved Claude\releases\moonfall-v<n>.zip` (never inside the GitLab repo)
   (PowerShell: `Compress-Archive -Path * -DestinationPath "D:\Soulvved Claude\releases\moonfall-v<n>.zip"`).
4. Never commit, push, pull or create branches (see "Git and GitLab" below). Deploy only when the user asks.

## Git and GitLab
- This folder is `web/moonfall-v113` inside the team's GitLab repo. Keep the folder name as it is.
- **Never commit, push, pull or create branches.** The user's teammate does all the GitLab work.
  Only edit files; leave the changes for the teammate. The same applies to the user's GitHub repo: the user
  pushes it to GitHub by hand.
- Don't touch anything in the repo outside this folder.
- `CLAUDE.md`, `START-HERE.txt`, `.claude/` and `docs/` are listed in `.git/info/exclude` so they are never
  pushed. `versions/` stays in git.

## Keywords
- **"Notework"** — resume the GenZ sticky-notes work (layout, replacing sample notes with real ones, handwriting
  font licences). Needs team approval.
- **"Rework"** — resume the Normal-mode desktop Section 5 redesign (pending until real profile screenshots).
- **"Mobile work"** — resume the paused mobile work (other pages, GenZ on phones, skip 3D phone download on mobile).
- **"test mode"** — work only on the separate `testv1` copy (backend/OTP experiments), and only when the user says so.

## Preview and test
- Serve: `python -m http.server 8000` in this folder, open http://localhost:8000 (the loader takes ~8 s).
  For prototypes use `python "D:\Soulvved Claude\prototypes\serve.py" 8120 <folder>`: it sends no-cache headers,
  so the user's browser never runs stale files (plain http.server let the browser keep old JS and CSS).
- Testing scroll effects in the Browser pane: a hidden pane pauses animation frames, so measurements there are
  unreliable; ask the user to check smoothness on their screen.
- Check every change at desktop (1440), tablet (820) and phone (390) widths, in Light, Dark and GenZ:
  no sideways scroll, no console errors, toggles still switch cleanly.
- Two design skills are in `.claude/skills/`: **frontend-design** (Anthropic) and **ui-ux-pro-max**
  (run `python .claude/skills/ui-ux-pro-max/scripts/search.py "<query>" --domain ux`). Use them for reviews;
  user rules above win over their suggestions.

## Files
- `index.html` (both modes; Normal in `<main id="nm">`, GenZ in `<main id="gm">`), `styles.css`,
  `responsive.css`, `script.js` (FAQ `const A`, `FLAGS.invite`, GenZ story canvas, waitlist), `genz.css` +
  `genz.js` (V117 GenZ layout and motion), `lv.css` + `lv.js` (V120 Light mode: design, shared contour
  background, slide-overs, smooth wheel/keyboard scrolling), `pages.css`/`pages.js` (SEO pages),
  `our-story.*` (V120 Our Story, own copy of the background and scrolling code), `assets/`
  (phone3d.js, chai.js, chai2d.js, notes.js, fonts, music), `data/notes.json`, `blog/`, `favicon/`, `versions/`.
- `docs/` (not deployed): HANDOFF.md, project context, the manager's KT, manager briefs, design references,
  design reviews, archived V115 Light redesign, and `docs/history/` (the whole old-account chat history).
- Before deleting or moving files the user didn't mention, ask.
