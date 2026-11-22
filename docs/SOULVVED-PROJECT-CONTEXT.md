# Soulvved landing page: project context

> Copied from the claude.ai Project "Soulvved Web" on 22 Nov 2026. Written as of Moonfall V113.
> For everything after V113 (V114–V119), read docs/HANDOFF.md, which supersedes this file where they differ.

Handoff notes from the old account's chat ("Modern matrimonial app with dual parent-prospect logins", 11 Oct – 18 Nov 2026), updated in this Project. Keep this file in the Project's knowledge along with the latest code zip.

## The product
- **Soulvved**: an unconventional matrimonial SaaS with a modern dating-app style UI and preference-based suggestions.
- It has two separate logins, one for the **prospect** and one for their **parents**. Each login has its own features. Each side can see what the other liked and shortlisted, parents can see who their child matched with, and parents of matched profiles can talk to each other.
- The app already exists (FastAPI backend and database). **This project is the marketing landing page.**
- Logo files: `Dark Theme.png` (dark and GenZ modes), `White theme.png` (light mode). Logo colours: back V `#2F1B8F`, front V `#5A4BFF`. The light-mode logo must be the same size as the dark one, and logos must never look stretched.

## Versions
- Version naming: **Moonfall V<n>**. Earlier names were Aurora V2, Solvved v3 and Soulvved v9/v14/v18/v21.
- **Current version: Moonfall V113** (19 Nov 2026): the mobile and tablet redesign of the Normal-mode home page. Every version has a `CHANGES-MOONFALL-V<n>.txt` file in the zip.
- The user often says "go back to V<n>" to revert. Always build on the latest version they name as current.

## Site structure
- Static site in plain **HTML, CSS and JS**, with no framework and no build step. Three.js is used for the 3D parts.
- Files: `index.html`, `styles.css`, `responsive.css` (V112, V113 blocks at the end), `script.js`, `pages.css`, `pages.js`, `analytics.js`, `vercel.json`, `sitemap.xml`, `robots.txt`, `assets/` (3D phone, chai and notes scripts, fonts, music), `data/notes.json`, and `blog/`.
- SEO pages: About, How it works, FAQ (reuses the home FAQ design), Safety & privacy, and a Blog with 3 posts. Pages open in Light or Dark mode through `?m=light` / `?m=dark`.

### Normal mode (Light + Dark toggle)
- Meant to be a **professional company landing page**.
- On first visit it follows the system theme. After the visitor uses the toggle, their choice is saved.
- **Desktop (1024 px and wider) is unchanged by V113.** All V113 design changes apply only up to 1023 px; the user asked that desktop is never touched by the mobile/tablet work.
- The **real 3D iPhone** (GLB) appears in sections 2–4 on desktop and turns as you scroll. On phones and tablets (V113) it is replaced by a 2D phone carousel section `#nhw`.
- Light mode has an "under-ocean sunlight" background: near-white at the top, deepening into the brand colours, with moving "light nets". No bubbles, so it doesn't read as an ocean theme.
- The header blends seamlessly into the page in both modes.
- Section 5 (desktop) has flip cards with a metallic finish, for prospects and parents, labelled "For myself" / "For my child". Its desktop redesign is **pending** (see Rework).
- Section 7 is the "thoughts" (rant) feature: a plain text field at the bottom centre with floating cards of other people's rants. The button pops when it becomes active, the text shrinks as you type, and there's a spinning coloured border with a glow on each keystroke. The thank-you message uses the Soulvved logo and stays until the user writes another.
- The footer has a "V V" animation using the exact V shapes from the logo, with a gradient in both modes.
- Dark Mode toggle: a crescent moon with stars when on, and a bright, realistic sun with slowly moving clouds when off.

### Phones and tablets (V113, up to 1023 px)
- Approved designs were made on the Design canvas "Soulvved Normal mode · Mobile & Tablet" (https://claude.ai/artifact/Sp632Y1mUmzpV14KKVo4iH), then built into the code.
- Hero: centred on phones (card deck between headline and text, 60% scale, two chips), headline-across-the-top two-column layout on tablets; card swipe on touch; header join button hidden while the hero button is visible.
- Sections 2–4 (`#nhw`): step card + three 2D phones swapping every 5 s, colour per screen (#5b4bff, #2f1b8f, #8a7dff).
- Section 5 (`#m5`): "I am" sliding switch, coloured header band per login; phones show one card, tablets both (picked one lifts).
- Section 6 (`#m6`): "For myself / For my child" switch, one feature panel + six tiles, auto-advance every 4 s; layout never changes when tapped (user disliked an asymmetric expanding grid).
- Section 7: two drifting rows of thought cards (`#n7mq`) instead of floating cards; writing pad unchanged.
- FAQ: compact numbered question cards. Footer: two link columns, shorter.
- V113 also fixed a bug (all sizes): FAQ questions on the home page could not be opened in V112.

### GenZ mode
- Goal: **Instagram-trend / "instagrammable" vibe**. Not gamified, not "AI slop", fast and lag-free.
- Section 5: **"Spill the Tea ☕"**, a 3D chai glass that tips and spills when tapped ("tap to spill"), with a rant form of up to 500 characters. The draft is saved in the browser and restored after a reload.
- **Sticky-notes wall** (part of "The rant booth"): real-looking coloured notes in handwriting fonts. Tapping a note flies it out and sticks it to the screen at full size so the whole 500 characters can be read, then the wind carries it away. Text on the wall is cut with "…" at the end of a word.
- After a rant is sent, a note flies in and sticks on the screen until the user closes it.
- Section labels in "Editorial italic", starting with a capital: The forever, Early access · Now open, The spark, Your turn, The rant booth, That's a wrap.
- Music player with royalty-free tracks in `assets/music/`: play/pause, previous/next and seek.
- GenZ toggle: "Glow chase" with ">>>" when off. When on, two profiles match with a bright red spark between them, hearts float up every 5 s, a pink (`#EE99C2`) right-hand profile, and a lavender-to-sky wash in light mode.

### Loading animation
- Runs on first open and on reload, in a style that matches the current mode, and also when switching between GenZ and Normal. It doesn't run when switching between Light and Dark.
- It shows the name in several languages in order: English, Hindi, Tamil, Telugu, Malayalam, Kannada, then Punjabi, French, Bengali, Spanish, Korean and Arabic. Dark and GenZ loader text colour is `#cccccc`. No grid background and no spotlight.
- Switching modes scrolls back to the top.

## Backend and hosting
- Hosted on **Vercel** from a GitHub repo, **only as a demo for teammates**. The site is not live yet.
- Domains: **solvved.com** and **solvved.in** were bought, and the user also named **soulvved.com** as the domain. The API is at `www.soulvved.com`. **Confirm the exact spelling before any SEO or CORS work.**
- Backend: the existing **FastAPI** app. The site must call the API and never connect to the database directly.
- **Waitlist ("Be an early member")** adds a mobile number field, then runs this flow: `POST /auth/send-otp` → `/auth/verify-otp` → `/auth/refresh` → `GET /admin/users/count`.
  - `send-otp` takes a 10-digit number and returns `{"message","otp","expires_in":120}`. There's no SMS provider yet, so the OTP is shown on the page.
  - This was built in **test mode** (the `testv1` copy). It failed with "Could not reach the server" because the API doesn't allow CORS from the site yet, and the backend team was sent the details. Test mode is now **off**.
- Analytics: **Google Analytics** for visitor location, age group and language, instead of collecting IP addresses directly. This should be mentioned on the Privacy page.
- Rants and notes will eventually come from the backend. An admin approves rants and sends the full 500 characters, oldest first.

## Parked work (resume on keyword)
- **"Notework"**: the GenZ sticky-notes details (layout, how sample notes get replaced by real ones, licences for the handwriting fonts). Needs team approval.
- **"Rework"**: the Normal-mode desktop Section 5 redesign (prototype `section5-lens-prototype.html`, notes in `REWORK-section5.txt`). The team put it on pending until there are real profile screenshots.
- **Test mode**: only switch it on when the user says so.

## Next step (after V113)
- Responsive pass for the separate pages (About, FAQ, How it works, Safety & privacy, Blog) and for **GenZ mode**.
- Optional speed win: skip downloading the 3D phone on phones and tablets (it is only hidden there now).

## How the user likes to work
- Show a prototype or sample first, and add it to the main code only after approval.
- Keep the existing design unless told otherwise. Change only what was asked. Use only the page's own colours, theme and fonts.
- Avoid "AI slop" design: generic cards, beige backgrounds, cheap glows, gimmicks like stamps.
- Prefers simple, symmetric layouts that don't jump when tapped.
- Watch performance closely. No scroll lag and no slow loading.
- Deliver each version as a full zip `moonfall-v<n>.zip` with a `CHANGES-MOONFALL-V<n>.txt` file.
