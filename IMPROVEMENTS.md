# Myotrek: improvement ideas

A review from Claude in the browser, saved so nothing is lost. Items are done only when Bharath picks them.

**Picked so far:**
- 1, 2, 3
- 17, 18, 19, 20 (21 skipped for now)
- 22, 23, 24
- 27, 28, 29

**Undecided:** 30 (analytics).

The status column shows **Picked**, **Done** or **Later**.

## P0: Bugs
| # | Item | Status |
|---|------|--------|
| 1 | builder.html: in the picker's `[data-add]` handler, `renderItems(); renderPicker(); save();` sit inside a comment. Move them onto their own line. Test: blank programme → add 2 exercises → reload → draft persists. | Done: fixed; the test passes (2 items shown and saved after reload) |
| 2 | builder.html: only show the "Replace the exercises… with the template?" confirm if the programme has exercises. | Done: already the case (`P.x.length && confirm(…)`), no change needed |
| 3 | "Preview patient page" opens in the same tab (or clearly as a new tab). Add "← Back to editing" on program.html when opened from the builder. | Done: opens in the same tab with a preview bar (ticks not saved) and "← Back to editing" |

## P1: Trust and credibility
| # | Item | Status |
|---|------|--------|
| 4 | Footer on all pages: medical disclaimer, "Content reviewed by <Name>, <credentials>", contact/feedback link, privacy note ("nothing stored on a server"), last-updated date. | Later |
| 5 | "About the team" block: physiotherapist's name, photo slot, credentials. | Later |
| 6 | Replace "Draft content for physiotherapist review" with a data-driven status: reviewed → "Reviewed by <PT> · <date>"; draft → small "Draft" badge. Add a `reviewed` field to exercise and muscle data. | Later |
| 7 | body.html: show each joint's status (In depth / First draft) as a badge in the joint list and on the hotspots. | Later |

## P1: Content matches the promise
| # | Item | Status |
|---|------|--------|
| 8 | Homepage "Joints so far": keep the labels consistent with the content; add the number of exercises per joint. | Later |
| 9 | Exercise library filters: joint, equipment, level, goal (Rehab / Strength / Mobility), plus search (reuse the builder's search). | Later |
| 10 | Data model plus placeholder entries for common rehab exercises (see the list below). Each entry needs: steps, "what you should feel", common mistakes, "stop if", easier/harder. | Later |

Exercises for item 10:
- **Knee:** quad sets, straight-leg raise, terminal knee extension, sit-to-stand, step-ups, wall squat.
- **Hip:** glute bridge, clamshell, side-lying abduction, hip hinge.
- **Ankle:** heel raises, ankle alphabet, single-leg balance, banded dorsiflexion.
- **Shoulder:** pendulum, banded external/internal rotation, wall slides, scapular retraction.
- **Neck:** chin tucks, isometrics.
- **Lower back:** cat-camel, bird-dog, dead bug, prone press-up.

## P1: First-time experience
| # | Item | Status |
|---|------|--------|
| 11 | Homepage hero: a looping muscle animation (e.g. elbow curl, coloured biceps/triceps) instead of the static skeleton; keep "Drag to turn". | Later |
| 12 | Under the hero, an "I am a… Patient / Physio / Student" chooser: Patient → exercise library (Simple mode); Physio → builder; Student → body explorer (Clinical mode). Remember the choice in localStorage. | Later |
| 13 | Joint pages: a dismissible 3-step first-visit tour (pick a movement, watch the colours, tap a muscle). Make the current exercise and the status line more prominent, like a caption. | Later |

## P2: Accessibility
| # | Item | Status |
|---|------|--------|
| 14 | aria-labels on every icon-only button (bend/straighten, muscle list, zoom/reset, R/L → "Right shoulder"/"Left shoulder"). | Later |
| 15 | Don't rely on colour alone: a text label or icon next to the red/purple/yellow states in the muscle list and legend. Check contrast in both themes. | Later |
| 16 | Respect prefers-reduced-motion (pause auto-repeat). Keyboard-usable angle slider and hotspots, with visible focus styles. | Later |

## P2: Patient programme page (program.html)
| # | Item | Status |
|---|------|--------|
| 17 | Per session: optional pain score (0–10) and effort score (RPE), included in the summary sent to the physio. A pain-over-time chart in "Your progress". | Done: pain 0–10 and effort (modified Borg CR10) sliders, both optional; in the summary and report, pain ≥7 flagged; pain and effort chart in progress and report |
| 18 | A rest timer that starts after ticking a set (uses Rest (s)). A countdown for exercises with a hold time. | Done: rest bar under the exercise after each set (skip, "next set" at zero); "Start hold" gives 3-2-1, counts the hold, ticks the set and starts rest; beep + vibrate with a sound switch |
| 19 | "Show me how" plays the 3D loop inline instead of navigating away. | Done: opens a 3D panel inside the exercise card (one at a time) with play/pause and the live caption; ticking sets doesn't reload it; follows the theme |
| 20 | Reminders: "Add to calendar" (.ics) for the weekly sessions. | Done: the patient picks days (suggested from the programme's × a week) and a time; weekly for 6 weeks, 30 min, reminder 10 min before, link in the notes |
| 21 | Installable PWA: manifest, icons, service worker for offline use of program.html and its exercises. | Later: skipped for now (Bharath) |

## P2: Builder for physios
| # | Item | Status |
|---|------|--------|
| 22 | Printable handout: one page per programme, with exercise steps, dose and a QR code linking to the programme. | Done: "Print handout" in the builder: header, notes, QR code, each exercise's dose, steps and key cue; text shrinks to fit A4 (long programmes run to page 2) |
| 23 | "Save as my template" (localStorage), duplicate a programme, optional clinic logo/colour. | Done: "Save as my template" only (saved on this device, under "My templates" in Start from, with Delete). Duplicate and logo/colour: not wanted for now |
| 24 | Drag to reorder exercises, alongside the ↑/↓ buttons. | Done: grip handle works with mouse and touch, the arrow keys move a focused handle, ↑/↓ kept |

## P3: Students
| # | Item | Status |
|---|------|--------|
| 25 | Quiz mode on joint pages ("Tap the muscle that's lengthening", "Which nerve supplies…?"), built from the Clinical data. | Later |
| 26 | Muscle index/search across the whole body (name → joint page with that muscle highlighted). | Later |

## P3: Polish, SEO, sharing
| # | Item | Status |
|---|------|--------|
| 27 | Favicon, apple-touch-icon, og:title/og:description/og:image and twitter:card on every page; a dedicated preview image for program.html (shared on WhatsApp). | Done: logo icons (SVG, 32 px, Apple 180 px, 192/512), share cards in img/ (og-default.jpg with the 3D curl; og-program.jpg for programmes), og/twitter tags on every page |
| 28 | Unique meta descriptions per joint/exercise page; a sitemap.xml. | Done: descriptions and titles per page (exercise and draft joint pages set theirs from the data); sitemap.xml with 28 pages; programme pages marked noindex. Submit the sitemap in Google Search Console (a robots.txt can't be used on a github.io project site) |
| 29 | A loading state/skeleton for the 3D canvas; test on a low-end Android phone; lazy-load the 3D model below the fold on the homepage. | Done: loading figure on every 3D page, a "still loading" note after 8 s and a "couldn't load / Try again" message; smaller three.js build; home page 3D loads after the page with a poster (button instead with Data Saver). Simulated slow phone: home page usable in under 1 s instead of 26 s |
| 30 | Privacy-friendly analytics (GoatCounter or Plausible) and a "Send feedback" button. | Undecided |
| 31 | Optional: a custom domain instead of github.io. | Later |

## Manual tests
- **Builder add and save:** open builder.html with an empty programme ("New programme"). Tap **Add** on two exercises; both appear in the list. Reload the page; both are still there.
- **Builder preview:** add an exercise, tap **Preview patient page**. It opens in the same tab with a teal Preview bar. Tick a set and finish; nothing is saved. Tap **← Back to editing**; the builder shows the same exercises.
- **Pain and effort:** on a programme, set pain 8 and effort 6, then finish. The scores reset to "Not recorded". Progress shows "pain 8/10, effort 6/10" in bold, and the chart appears after 2 sessions with scores. The WhatsApp text ends the line with ⚠. Open the Details link: the row is highlighted and has Pain/Effort columns.
- **Timers:** tick set 1 of an exercise with rest → a rest bar counts down, then "Rest over: next set". On a hold exercise, tap **Start hold** → get ready 3-2-1 → hold countdown → the set is ticked and rest starts. **Sound on/off** is remembered.
- **Inline 3D:** on a programme, tap **Show me how**. The 3D loop plays inside the card with a caption. Tick a set and it keeps playing. Open another exercise's view and the first one closes. Switch theme and the 3D follows.
- **Calendar:** on a programme, tap **Add to calendar…**. The days are pre-picked (3× a week → Mon/Wed/Fri). Pick a time and download. Open the .ics on a phone: the event repeats weekly for 6 weeks with the programme link.
- **Handout:** in the builder, add 4 exercises and tap **Print handout**. The print preview is one A4 page with a QR code; scanning it opens the programme.
- **My templates:** add exercises, tap **Save as my template** and give it a name. Start a new programme, then pick it under **My templates** in Start from: the exercises come back without the patient's name. **Delete** removes it.
- **Reorder:** in the builder, drag an exercise by its ⠿ handle (mouse or finger). A dashed box shows where it will land. Or focus the handle and press ↑/↓. The new order is kept after a reload.
- **Share preview:** once it's live, paste the site's home page link and a programme link into WhatsApp. They should show the two cards from img/. WhatsApp caches previews, so test with a fresh link.
- **Slow phone:** open the home page on a phone with mobile data. Text appears at once; the figure poster shows, then the 3D model. On a 3D page, turn on aeroplane mode and reload: after a while "The 3D model couldn't load" appears with **Try again**.
