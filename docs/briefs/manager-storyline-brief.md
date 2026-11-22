# Soulvved website update

Update the Soulvved landing page (https://test-eight-xi-43.vercel.app/) to follow the new storyline below. All copy for both Normal mode and GenZ mode is in Part 2. Use its wording exactly.

---

## Part 1 · What to build

### Goal

The home page tells one story in three acts: Why (the problem), How (the Soulvved journey), and What next (join the waitlist). Every section moves the visitor one step closer to "Be an early member".

### New section order on index.html

**Act 1 · Why**

1. Hero: update the copy. Keep the swipeable profile cards, but remove the "% match" numbers.
2. Two worlds (NEW): two columns side by side, "Matrimony sites" and "Dating apps", followed by a closing line.

**Act 2 · How**

3. Pick your intent (NEW): three cards: Just Starting Out, Open to Right Match, Ready for Marriage.
4. How it works: replaces the current 01 Discover / 02 Together / 03 Match with four steps: 01 Discover, 02 Talk, 03 Proceed to parents, 04 Families meet.
5. For parents: keep the two-card layout ("you" and "parents"). Remove every subscription and payment line.
6. Safe by design (NEW): four short points with icons: first call, contact details, links, report and block.
7. Story cards: keep the three cards (The spark, The ask, The forever) with the new copy.

**Act 3 · What next**

8. Invite & earn (NEW): ₹250 for both families. Build it behind a flag so it can stay hidden until launch.
9. Rant booth and hot takes: keep, with the new copy.
10. FAQ: show the six questions below on the home page and keep the link to faq.html.
11. Final call to action and waitlist: new copy for the heading, body, button, waitlist toggle and success message.

**Remove**

- The "Features built for you" section. It has a heading but no content.
- The second hero ("Find your person. Bring the whole fam."). Its line moves into the final call to action.

### Normal mode and GenZ mode

- Both modes show the same sections, in the same order, with the same buttons and links. Only the words change.
- Every piece of text that differs between modes switches when the GenZ Mode toggle changes, with no page reload and no layout jump. One way to do this is to store both versions on the element (for example `data-normal` and `data-genz`) and swap them on toggle. Use another approach if it fits the codebase better.
- Remember the visitor's mode choice between visits. Default to Normal mode.
- Check both modes in light and dark theme, on mobile (375 px wide) and on desktop. GenZ lines are shorter, so make sure no section collapses or looks empty.

### Fix before launch

Remove these test leftovers:

- [ ] "TEST MODE: the OTP from the server is shown below" in the waitlist pop-up
- [ ] The "API responses (test)" label
- [ ] The "Total registered users" placeholder
- [ ] The stray "Lofi mom-approved beats" line at the end of the page
- [ ] The "add your app screenshot" captions. Replace them with real app screenshots, which will be supplied.
- [ ] Section numbering that jumps from 03 to 05

Remove these claims, or mark them "coming soon", because the app doesn't support them yet:

- [ ] Compatibility scores ("92% match")
- [ ] The shared shortlist with "Liked by Mom" and "Shortlisted by Dad" tags
- [ ] "Parents see your likes" and "see every match". In the app, families connect only after both people agree.
- [ ] "One subscription" and "one payment"
- [ ] "Phone numbers hidden until both families agree". The app warns before contact details are shared; reword to say that.

### Done when

- index.html follows the 11-section order above, with all copy taken from Part 2.
- The GenZ toggle switches every changed text, and the choice is remembered.
- No test text or placeholder captions remain.
- It works in light and dark, on mobile and desktop, with no horizontal scrolling.

---

## Part 2 · Copy

### Voice rules

- **Normal mode** speaks to parents and to anyone who wants it straight. It's warm, clear and respectful.
- **GenZ mode** is quick and playful but never mocks the family. A parent reading it should still smile.
- GenZ lines stay short, with at most one slang phrase per line. Where slang is used, it's Indian (shaadi, fam, rishta).

### 1. Hero

| Element | Normal mode | GenZ mode |
| --- | --- | --- |
| Eyebrow | Matrimony, reimagined | Matrimony, but make it make sense |
| Headline | Your choice. Their blessing. | You pick. The fam blesses. |
| Body | Soulvved is a matrimony app where you meet the person first, and your families come in when you both say yes. | Meet them first. Bring the fam in when you're both sure. No surprise rishta ambush. |
| Main button | Be an early member | Get in early |
| Second button | See how it works | Wait, how does it work? |
| Stats strip | 2 logins · 1 plan · 0 guesswork | 2 logins. 1 plan. 0 guesswork. |

### 2. Two worlds (new)

| Element | Normal mode | GenZ mode |
| --- | --- | --- |
| Heading | Two ways to find a partner. Neither feels right. | Two apps. Both kinda mid. |
| Column 1 title | Matrimony sites | The biodata route |
| Column 1 text | Built for parents. Long forms and endless filters, and the two people who will marry meet last. | Mom has seen 40 profiles. You've seen zero. |
| Column 2 title | Dating apps | The swipe route |
| Column 2 text | Built for the two of you, but nobody knows who is serious, and family has no place in it. | Endless swipes, zero intent. Situationship or shaadi? Nobody knows. |
| Closing line | Soulvved brings the two together: your choice, with their blessing. | So we merged the group chats. |

### 3. Pick your intent (new)

The option names match the app, so they stay the same in both modes.

| Element | Normal mode | GenZ mode |
| --- | --- | --- |
| Heading | It starts with what you're looking for. | First question: how serious are we? |
| Body | Before anything else, Soulvved asks your intent, so the people you meet want the same thing you do. | Pick your vibe. Everyone you see picked one too. |
| Just Starting Out | Exploring, with marriage in mind. | Exploring, shaadi on the horizon. |
| Open to Right Match | Ready when the right person comes along. | Not in a rush. Not playing either. |
| Ready for Marriage | Looking to settle down soon. | Wedding arc, loading. |

### 4. How it works

| Step | Normal mode | GenZ mode |
| --- | --- | --- |
| Heading | From hello to families meeting, in four steps. | From hi to fam meet. Four steps. |
| 01 Discover | Profiles that fit what you're looking for, with what matters: family, education, career and lifestyle. Pass, or send an interest. | Swipe through people who actually fit. Like what you see? Send an interest. |
| 02 Talk | When an interest is accepted, you can chat. Your first call is planned together, and games like This or That break the ice. | They said yes? Chat's open. First call gets scheduled, not sprung on you. Out of things to say? Play This or That. |
| 03 Proceed to parents | When you're ready, ask to bring your families in. They connect only if you both say yes, and "I'd like a little more time" is always an answer. | Ready to tell the fam? Ask. Double yes, families connect. Need more time? Totally valid. |
| 04 Families meet | Your parents and theirs talk in their own space, at their own pace. | Parents get their own chat. You get your peace. |

### 5. For parents

| Element | Normal mode | GenZ mode |
| --- | --- | --- |
| Heading | Two logins. One family decision. | Two logins. One family group chat energy. |
| Card: you | Your app, your pace. Discover, chat and decide for yourself. | Your app. Your pace. Your DMs. |
| Card: parents | Their app, their way. They suggest profiles to you, and meet the other family once you both agree. | They send you profiles (so many profiles). They meet the other fam when you two say yes. |
| Footer line | The app is free to use. | Free to use. That's it. |

### 6. Safe by design (new)

| Point | Normal mode | GenZ mode |
| --- | --- | --- |
| Heading | Respect is built in. | Built to filter out the ick. |
| First call | No surprise calls. Your first call is planned by both of you. | No random calls. The first call is a plan, not a jump scare. |
| Contact details | We gently warn you before a phone number or contact details are shared too soon. | Dropping your number on day one? We'll nudge you first. |
| Links | Links are checked before they open, so a fake link can't pass as a real one. | Sketchy links get checked before you tap. |
| Report and block | Report or block anyone from any chat. | Ick? Block. Report. Done. |

### 7. Story cards

| Card | Normal mode | GenZ mode |
| --- | --- | --- |
| 01 The spark | Two people, one shared intent, and a first call you both planned. | Same intent. Good chats. A call you both actually showed up for. |
| 02 The ask | "Shall we tell our parents?" Both of you say yes. | "Should we tell the fam?" Double yes. |
| 03 The forever | Two families, one wedding, and a story that started on your terms. | Shaadi, set, go. |
| Button | Start my story | Start my story |

### 8. Invite & earn (new)

Keep this behind a flag until launch.

| Element | Normal mode | GenZ mode |
| --- | --- | --- |
| Heading | Know a family looking for a match? | Know someone whose mom is "just asking"? |
| Body | Share your invite code on WhatsApp or anywhere else. When they join, you each get ₹250. | Drop your code in the family group. They join, you both get ₹250. |
| Button | Invite a family | Share my code |

### 9. Rant booth and hot takes

| Element | Normal mode | GenZ mode |
| --- | --- | --- |
| Heading | Tell us what matchmaking gets wrong. | The rant booth is open. |
| Body | Share a thought, anonymously. We read every one. | Spill. It's anonymous. We read everything. |
| Button | Share your thoughts | Spill the tea |
| Hot takes title | What others told us | Hot takes from the booth |

### 10. FAQ

Only the question changes between modes. The answer is the same in both.

| Normal question | GenZ question | Answer |
| --- | --- | --- |
| When do our families get involved? | When does the fam enter the chat? | Only when you both say yes to "Proceed to parents". Until then, it's just the two of you. |
| Can I create a profile for my son or daughter? | Can my parents make my profile? | Yes. Choose "For my child" when you sign up. |
| How do you keep me safe? | Is it actually safe? | First calls are planned together, you're warned before sharing contact details, links are checked, and you can report or block anyone. |
| Why do you ask my intent? | Why the "how serious" question? | So you meet people who want the same thing you do. |
| Is it free? | Is it free tho? | Yes, the app is free to use. |
| Can my parents read my chats? | Can my parents read my DMs? | No. Your chats are private. Parents have their own space to talk with the other family. |

### 11. Final call to action and waitlist

| Element | Normal mode | GenZ mode |
| --- | --- | --- |
| Heading | Find a match, together with family. | Find your person. Bring the whole fam. |
| Body | Join the early members and get first access. | Get in before your cousins do. |
| Button | Be an early member | Get in early |
| Waitlist toggle | I'm looking for a match / I'm a parent | I'm looking / I'm the parent |
| Success message | You're on the list. We'll be in touch before launch. | You're in. We'll ping you before launch. |