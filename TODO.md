# To do and open questions

This is the working list for support.movetrics.com. The weekly update reads it first.
When an item is answered, change the article(s) it names and move the item to "Done" at the bottom with the date.

Where the site had to answer before we knew the fact, it gives a safe answer ("ask us", "check the label") rather than a guess.
Each question below says which article waits on the answer.

## A. Questions for Marius and Saad

### Hardware and the FDT

1. ~~**Battery.**~~ Answered by Marius 4 Dec 2026; see Done.
2. ~~**Power button.**~~ Answered by Marius 4 Dec 2026; see Done.
3. ~~**LEDs.**~~ Answered by Marius 6 Dec 2026: one Status light, on or off only; see Done.
4. ~~**Zero at start-up.**~~ Answered by Marius 4 Dec 2026; see Done.
5. ~~**Serial numbers.**~~ Answered by Marius 6 Dec 2026: the FDT has no serial label today (may change); see Done. Plates: label position and number format still unconfirmed, a photo would help.
6. ~~**Cables.**~~ Answered 4 and 6 Dec 2026: daisy chain, standard shielded network cables, tested with 25 m (may work much longer); see Done.
7. ~~**Bluetooth pairing.**~~ Answered 6 Dec 2026: reset button at the top right of the front (Marius's photos); see Done.
8. ~~**Floor.**~~ Answered by Marius 4 Dec 2026; see Done.
9. **Sync and analog outputs.** Channel map, scale and signs are on the site (from the SDK). Still open (Marius: fix together 7 Dec 2026): which DB-25 pin carries which channel and ground; the jack wiring (tip, sleeve) and input threshold; what Sync In 2 does (the live movetrics.com sync page knows one Sync In) (the SDK and site know one SYNC IN); and why the case says "Analog Out / 12 Ch" while the SDK describes 16 outputs. *(hardware/sync-and-analog-outputs, hardware/fdt)*
   Answered 14 Dec 2026 from the live page movetrics.com/connect-emg-motion-capture/: Sync In takes 0 to 5 V logic, Sync Out passes the level straight on at 3.3 V; the analog delay is removed once with a tap test, and "sync in the data" cancels it. Site aligned, except "sync in the data": the site leaves it out until confirmed. GitHub FDT main shows Sync In only passed to Sync Out, but Saad may have firmware not on GitHub (Marius 14 Dec 2026). **Saad:** does the shipped FDT send the Sync In level with the analog data? If yes, add it back to the sync page (EN + DE). Low-pass off: host command SET_FILTER with cutoff 0 at 500 frames/s (FDT main, 14 Dec 2026); the site says "ask us". Variants (Marius 14 Dec 2026, 13:22Z, replacing his earlier note that every FDT has the analog board): a digital-only FDT exists; the developer site's wording on it is right. The support site says nothing about variants until Marius decides it should. Also still open, Marius clarifies: which of Sync In 1 and 2 carries the trigger and what the other does, DB-25 pinout, 12 vs 16 analog channels. *(hardware/sync-and-analog-outputs)*
9b. ~~**Plate feet.**~~ Answered by Marius 14 Dec 2026: "feet" removed from the live guarantee (2.2, 3.1, EN + DE) and from service/guarantee, service/tru-check, service/spare-and-wear-parts, hardware/care-cleaning-storage-transport and hardware/floor-and-levelling (EN + DE).
10. ~~**Sensor limit.**~~ Answered 4 Dec 2026; see Done. Revisit when the clip-flag fix (FDT 1.2.8.26 + pad 2.9.0.0) ships: then the apps could mark clipped samples.
11. ~~**Cleaning.**~~ Answered by Marius 4 Dec 2026; see Done.
12. ~~**Movetrics Gait.**~~ Answered by Marius 4 Dec 2026; see Done.

### Apps and Cloud

13. **App install.** Answered 4 Dec 2026 (Marius): by invitation only (Android beta now, Apple TestFlight next, app stores after). The site says "available by invitation, ask support", with no dates. **Change the install steps to the app stores when the apps are listed there.** *(apps/movetrics-app)*
14. ~~**Button names.**~~ Answered 4 Dec 2026 from the Android app's labels and Marius: Home > Use USB-C / Use Bluetooth; zero automatic before streaming, Lab > Zero plates > Zero now; Share recording > Data as CSV / Chart as image (PNG) / Everything as ZIP; Team > Share as CSV; Studio exports with the CSV and C3D icons. "Change" in the app changes the session context, not the FDT (site fixed). Check again when the Apple apps ship. Cloud's **Download** dialog labels checked 7 Dec 2026 from movetrics/cloud main (Result as PDF, Numbers as CSV, Original file, Movetrics format, With your camera's C3D); Cloud's Graphs tab (Phases of the jump, Checks on this jump) and the "Movetrics measures this better now." panel checked 14 Dec 2026 from movetrics/cloud main; the rest of Cloud's labels still unchecked.
15. ~~**Movetrics Play.**~~ Answered 4 Dec 2026 (Marius): a separate product, not included; games depend on the application and can be custom.
16a. ~~**Studio report service.**~~ Marius 6 Dec 2026: already covered by the updated privacy article.
16b. ~~**Sit to stand.**~~ Marius 6 Dec 2026: both are right (app five times, Studio one rise); sit-to-stand article says so.
16. ~~**Studio.**~~ Licence answered 4 Dec 2026 (activation key via support). Installer and USB driver: the install article already says to let Windows install the FDT's USB driver (FTDI FT232R, per the SDK); Marius 6 Dec 2026: no further detail needed.
16c. **Studio, checked in the app on 5 Dec 2026 (Studio Windows build on Saad's PC, FDT connected, no person on the plates).** The Studio articles now describe what the app showed. Still open for **Saad**:
   - **Report service certificate.** Generate report fails with "Backend error: SSL handshake failed: The certificate has expired" (seen 2 and 5 Dec). Renew it, then tell us so the article can drop the note. *(troubleshooting/report-does-not-generate, apps/studio/faq)*
   - **Delete.** Does the bin button in View (and Delete project / Delete subject) ask for confirmation, and does deleting a project or Subject delete its examinations? The site says "ask us first". *(apps/studio/export-import-delete, project-and-subject)*
   - **Calibration window.** Closing Platform Calibration without pressing anything shows "Calibration ended successfully for all axes". Confirm nothing was written. *(apps/studio/plate-configuration, faq)*
   - **Status-bar icon** at the bottom right: "?" without an FDT, bars with one. Is it the FDT battery level? *(troubleshooting/fdt-not-detected)*
   - **Eighth tile** on Home (grid with an arrow) does nothing. Remove it, or say what it is for. *(apps/studio/faq)*
   - ~~**Steps 3 to 6**~~ Captured with Saad on 5 Dec 2026 for CMJ, Drop Jump, Balance and Free Recording; on the site. Still to capture: Squat Jump, Gait and Sit to stand (see B 1b). *(apps/studio/measurement-wizard, measure/*)*
   - **Squat Jump tile does not start.** On 5 Dec 2026 the Squat Jump tile on Home did nothing (six clicks, around 12:37 and again at 14:43), while CMJ, Drop Jump, Balance and Free Recording started at once. Please check. *(measure/squat-jump)*
   - **Balance and CMJ end the recording by themselves.** How long does Balance record (about 20 s in our test), and is it a setting? What triggers "Jump!" in the CMJ: a timer, or the start of the dip? *(measure/balance, measure/countermovement-jump)*
   - **Prompt wording.** "Wait few seconds before stepping out the platform" (CMJ, Drop Jump step 5) should read "Wait a few seconds before stepping off the platform". *(UI polish)*
   - **Subject Display covers Stop.** As a window, the Subject Display hides most of the Stop button in a Free Recording. Move the window or the button? *(subject-display, free-recording)*
   - **Status bar after a test.** After a guided test, the status bar shows "Backend error: SSL handshake failed: The certificate has expired" (same as the report). What does Studio contact when an exam ends? *(troubleshooting/report-does-not-generate)*
   - **Controller Disconnected.** Seen once on 5 Dec 2026 after a pause; after Reconnect no data came until Studio was restarted. Is that known? *(troubleshooting/controller-disconnected)*
   - **Abort during a recording saves the examination** (seen with Gait). Intended? A confirmation or "discard" would avoid stray examinations. *(measurement-wizard, faq)*
   - **Opening an examination in View switches the active Subject on Home.** Intended? It risks saving the next test under the wrong person. *(faq, project-and-subject)*
   - **New Subjects are not linked to the current project.** Link automatically when created from Home's "Add a new one…"? *(project-and-subject)*
   - **Filter settings.** Are the shown values the factory defaults, does Reset restore them, and do changes affect new recordings only? *(apps/studio/preferences)*
   - **CSV columns.** Column names and units in `-channels.csv` and the fields in `-details.csv`, so the export article can list them. *(apps/studio/export-import-delete)*
   - **Labels.** Exam Details says "Examinator" (not "Examiner"); the header says "CMJ" but "Drop Jump", "Squat Jump"; the "already running" message is Italian in every language. *(UI polish)*
   - **Demo data on Saad's PC** from this check: project "Support demo", Subject "A-07 Demo" (linked to Basketball), John Doe linked to Basketball, an empty 16 s gait examination of John Doe (5 Dec 2026 00:42), and exports in `C:\Users\sjabi\New folder`. From the session with Saad on 5 Dec 2026, under A-07 Demo in Basketball: Balance 12:14, CMJ 12:17, 12:19 and 12:22, Free Run 12:34, Drop Jump 12:38 (missed prompts), 12:41 (aborted at step 5) and 14:42. Delete when no longer needed.
17. ~~**Cloud names.**~~ Answered 4 Dec 2026 from movetrics/cloud main: Account > Members > Invite; Move to trash; Trash (30 days) > Put back / Delete now…; Download; Account > Delete your account > Delete… (typed confirmation + password); Download my account records. Workspace deletion only via support.
18. ~~**Cloud plans and prices.**~~ Answered 4 Dec 2026 (Marius): no prices defined; Cloud is free in the beta. The site names no plans or prices. Update when prices exist.
19. ~~**Data processing agreement.**~~ Answered 4 Dec 2026 (Marius): yes, we offer a DPA for Cloud; on request from support. **We still need the DPA document itself** (see B).
19b. **Camera C3D in Cloud** (new 7 Dec 2026; Cloud Download > **With your camera's C3D**, merged 2 Dec). The article follows the dialog and the SDK's method. (a) Answered by Marius 7 Dec 2026: not yet tried with a real camera system, and the article may go live as it is; it tells labs to check their first file in their own software. Still open for **Marius or Saad**: (b) Does it work for a Studio export imported into Cloud, or only for recordings made live in Cloud or uploaded from the app? The site names only the last two. *(results/combine-with-camera-c3d)*

### Service and contact

20. ~~**Support hours.**~~ Answered 4 Dec 2026 (Marius: 'Yes it is ok'): every day 8:00 to 18:00 German time, reply within one working day.
21. ~~**WhatsApp and phone.**~~ Answered 4 Dec 2026 (Marius): keep both public.
22. ~~**Languages.**~~ Answered 4 Dec 2026 (Marius): German now (in progress, separate PR), Italian and Arabic later.
23. ~~**Repairs.**~~ Answered in part 4 Dec 2026 (Marius): an FDT under its 2-year guarantee is replaced; after that, repair or a new one via support. Shipping follows guarantee section 4. No loan unit is promised. Still open: the return address to print, or keep 'we tell you how' as now.
24. ~~**Spare parts.**~~ Answered 4 Dec 2026 (Marius): cables are standard and can be bought anywhere; network cables must be shielded; USB-C must be a data cable. Other parts via support; prices not on the site.
25. ~~**End of life.**~~ Answered 4 Dec 2026 (Marius): yes, we take systems back (legal duty); the page already says so. Add the WEEE registration number to the page once we have it to hand.

## Open questions from the clarity review, 21 Dec 2026

Each one is a place where the site could not be made clearer without a fact we do not have.

1. **Quattro and Quad.** start/what-is-in-the-box names both "Quattro" and "Quad" systems. What is the difference, and how many plates does each of Solo, Triple, Quattro and Quad have?
2. **Weight check tolerance.** service/calibration says the total should match a known weight "to within a few kilograms". What tolerance do you want a user to act on?
3. **AI text in Studio reports.** Can it be edited or removed before the PDF is saved? The results articles say not to edit the PDF, and to reject a report whose AI text is wrong.
4. **App version.** Where does the Movetrics app show its version on a phone? We now say: Android Settings > Apps > Movetrics; Mac: About in the menu. iPhone and iPad are not covered.
5. **AI explanations.** apps/cloud-ai-and-mcp says the explanation is "built to work only from the measured values". The older text said it never invents numbers, which the site cannot promise. Is the new wording right?

## Open questions from the app pictures and guide, 21 Dec 2026

1. **Jump steps in newer Studio.** The Studio we photographed counts 7 steps for the countermovement jump and 6 for the squat jump and sit to stand; the older version on the site counted one fewer. What is the added countermovement jump step? *(measure/countermovement-jump)*
2. **Apple screenshots.** App pictures are from Android only. Add iPhone, iPad and Mac pictures when those apps are final.
3. **Studio and app guide (PDF).** public/downloads/ holds the English and German guide (edition December 2026, on its cover). Rebuild both when screens change.

## Open questions from the connector review, 22 Dec 2026

1. **Hot, wet or swollen FDT.** No article says what to do when the FDT gets hot, smells, was splashed or its battery swells. The connector tells people to stop using it, unplug it and contact support. Confirm, then add it to start/safety. *(start/safety, hardware/battery-and-charging)*
2. **Pacemaker, pregnancy.** People will ask whether someone with a pacemaker or a pregnant person may stand on the plates. The site says nothing, so the connector points to support. *(start/safety)*

## Open questions from the troubleshooting page for people and AI, 22 Dec 2026

Answered by Marius 22 Dec 2026: a plate keeps its number wherever it sits in the chain; its line stays at the last value when its cable comes loose; with the FDT off, users may run one plate alone and swap cables or plate order; a loose cable end in the last plate can cause noise but should not on customer systems (the page lists it last, as rare). Still open:

- **When to send a plate in.** By how much may one weight read differently on two plates, or in the middle and at the edge of one plate, before a user should contact us? (The site gives no number.)

## Open questions from the weekly update, 28 Dec 2026 (Capture in the browser)

Capture's articles are apps/cloud-live-capture and apps/cloud-second-screen. Labels were read on the live page, with the simulated plates, and in movetrics/cloud main 9eb59f65 (checked again on 28 Dec 2026, after the new result page, PRO view and menu went live).

1. **Capture on an Android phone.** Capture's own message names "Chrome on an Android phone", but nobody has confirmed it with a real FDT. The site says "on a computer". Does it work? *(apps/cloud-live-capture, start/which-app)*
2. **movetrics.com still says "Chrome, Edge or Firefox" and USB only** (/fdt/ and /cloud/). The support site now says Chrome, Edge or Brave, as Marius decided on 26 Dec 2026. Change the product pages too.
3. **Walking across the plates.** Live in Capture; left and right still need one push by hand on real plates, and speed and step length with real plates wait for the plate setup page. The site does not describe this test yet. Add it to measure/gait when both are done.
4. **Treadmill steps in the app.** Merged on 27 Dec 2026: the time of a step now has the name of the foot that lands at its end. Installed apps still use the old naming. Add it to hardware/movetrics-gait when the new app build is with customers. *(hardware/movetrics-gait)*
5. **Check of the plates.** Capture can even out small differences within a plate (menu of the plates > Check) and says that more than 5 % in the middle is worth a call to the service. Is 5 % also the answer to "When to send a plate in" above? Then add both to service/calibration.
6. **When Capture changes:** check the labels in both articles again. Plate setup: done 28 Dec 2026 (movetrics/cloud main 04612f82). Still to come: the system check and "Something is wrong" (release 2).
7. **When the Cloud beta ends** (Marius 28 Dec 2026: during the beta we invite buyers and partners; afterwards everybody can sign up, free or paid): rewrite apps/cloud-sign-in and buying/cloud-plans.

## B. Work for us

1. **Photos.** Marius sends them (4 Dec 2026). Needed: FDT (front, back, ports, power switch, reset button, any lights), a plate (top, underside label), cables, the box contents.
1b. **Studio screenshots with a person.** Done 5 Dec 2026 for CMJ, drop jump, balance and free recording. Still open: squat jump (once the tile works), gait, sit to stand (needs a stable chair without wheels), a generated report (once the certificate is renewed), and the Report tab with a report open. Use the demo Subject A-07. *(apps/studio/*, measure/*, results/generate-and-save-a-report)*
2. ~~**Diagrams.**~~ Done 4 Dec 2026 (PR #2): 13 diagrams redrawn as English and German SVGs in `public/img/diagrams/`, generator and mapping in `scripts/diagrams/`; 15 text-only cards dropped. Still open: new screenshots of the app and Cloud from Marius (list in the thread).
3. ~~**Studio wording.**~~ Done 4 Dec 2026: 29 Studio, measurement, results and troubleshooting articles rewritten in plain words; roles now described as tasks (who runs the test, who manages Studio, the practitioner, Movetrics). The old role diagram is redrawn with the diagrams.
4. ~~**movetrics.com link.**~~ Done (Marius 4 Dec 2026).
5. ~~**Old WordPress support install.**~~ Deleted 4 Dec 2026 (Marius's go): OVH hosting mariusg.cluster027, module supportmov, database mariusg185, and the support / www.support domain attachments. movetrics.com (folder move) untouched.
6. ~~**www.support.movetrics.com.**~~ Done 4 Dec 2026: OVH CNAME www.support -> movetrics-support.pages.dev, active as a second custom domain in Cloudflare Pages.
7. **Tally form dWp68y.** Retire it (Marius 4 Dec 2026); the site does not use it. Close or delete the form in Tally (Marius's account).
8. **Translations.** German first (question A22).
9. **Search console.** Add support.movetrics.com to Google Search Console and submit `/sitemap-index.xml`.
10. ~~**Weekly routine.**~~ Done 4 Dec 2026: scheduled task "Weekly support site update", Mondays 04:23 German time; each run opens a draft PR and posts a summary, nothing merged without Marius's OK.

- **DPA document.** In progress 4 Dec 2026 (own thread, German and English drafts in /mnt/project-files/support-site/dpa/). Draft the Movetrics Cloud data processing agreement (Auftragsverarbeitungsvertrag), so support can send it when asked.

## Done

- 1 Jan 2027 (Marius): Brave keeps Web Bluetooth off by default, and Capture then says "Bluetooth is off" although the Mac has it on. Steps in apps/cloud-live-capture, entries in troubleshooting/cloud-problems and start-here (EN + DE + ES). Checked against Brave's source (flag `brave-web-bluetooth-api`, off by default) and Google's documentation (Chrome: on by default on Mac and Windows, flag needed on Linux). When Capture's message names the cause itself, adjust the quoted words.

- 29 Dec 2026: new article results/jump-height-lower-than-before (EN + DE + ES) for the jump height from the force (Cloud PR #267, live on beta). Checked with simulated recordings only, so it names no accuracy and no centimetres. Recheck after the first jumps on real plates.

- 28 Dec 2026 (weekly update): **Capture** (Cloud PRs #168 to #201, live on beta): apps/cloud-live-capture rewritten (cable or Bluetooth, plate setup, guided tests, sending, offline, camera), new article apps/cloud-second-screen, Capture's messages in troubleshooting/cloud-problems, browsers now Chrome, Edge or Brave everywhere. Cloud results: older sway values and peak forces need "Update the result". EN + DE.

- 21 Dec 2026 (Marius): plates are calibrated in two ways: by Movetrics with reference weights, and by the user with their body weight in the app (the easiest way when a body scale is at hand). service/calibration describes both.

- 21 Dec 2026 (weekly update): **Studio files in Cloud** (Cloud PR #132, live on beta): apps/cloud-import-files has a Studio section (upload all files of one examination together, any FDT port, F1-3D S pairs show both feet with the `-configuration.csv`, side files alone are refused with a hint, re-upload earlier Studio imports); apps/studio/export-import-delete and results/export-your-data name `-configuration.csv` ("newer Studio versions"; `-motion.csv` left out until we know which Studio version customers have); troubleshooting/cloud-problems has the "Studio export asks questions or shows one plate" entry. Note: Cloud PR #132 imports a `-channels.csv` alone without questions too (only the plate layout is missing), so the site does not say that a lone channels file causes unit or rate questions. Unit question for standing files shows the standing load per unit (Cloud #134). **Analyzer** 1.1.0 is live on movetrics.com: new article apps/analyzer (one file in the browser, Studio = open the `-channels.csv`, same engine as Cloud, no ratings). EN + DE.

- 14 Dec 2026 (weekly update): sync page and FDT page aligned with the live movetrics.com sync page (Sync In 0 to 5 V, Sync Out 3.3 V pass-through, analog timing and tap test, digital stream rates). New article apps/cloud-check-a-jump (checks beside a jump, moving start/take-off/landing, updating older results), from Cloud main #129 and the recording page. Import article: other makers' exports, questions Cloud asks, repaired rows, upload again.

- 4 Dec 2026 (Marius): **Battery** about 4 h of streaming per charge; measuring while charging is fine; full charge over USB-C takes 1 to 5 h depending on the computer's port; the 12 V adapter charges directly; charge at least 30 min before a session; a very low battery makes streaming unreliable. **Power** is an on/off switch, no long press. **Sleep** after 5 min (300 s, firmware 1.2.8.33 `KEEP_ALIVE_INTERVAL`; was 600 s in older firmware) without a host command while not streaming ( any command wakes it, Bluetooth is off while asleep). **Zero** at start-up and before each test. **Bluetooth**: FDTs ship with the latest firmware, so pairing as in bridge 1.4.1 (2 min after one reset press or at first power-on, 3 devices, a fourth drops the oldest, two presses in 10 s forget all; reset restarts the FDT and ends a recording). **Floor**: no measured tolerance; slight unevenness is compensated; check the plate sits firm and a sheet of paper does not slide under it. **Sensor limit**: recording continues, values flatten at the sensor's limit; the clip flag is not reliable in shipped firmware, so the site does not promise marked clips. **Cleaning**: not defined by us; the site gives general best practice for electronics, steel and the textile-based anti-slip sticker on top. **Gait foot cups**: only with a treadmill we supply. **Cables** daisy chain, only plate 1 to the FDT, FDT to the computer by USB-C.

- 22 Nov 2026: site moved from WordPress to Cloudflare Pages (repo movetrics/support), DNS switched at OVH, 43 old articles migrated with redirects, about 50 new articles written.
- 6 Dec 2026 (Marius): one Status light, on or off only; no serial label on the FDT today (serial article, FAQ, contact pages ask for a plate number or order number instead); plate cable tested with 25 m; reset button top right on the front. FDT article rebuilt from his front and back photos (Status, Reset, Force Plate Input, Sync Out / In 1 / In 2; Power switch, Analog Out, Wi-Fi, Service, PC / COM, Power Input 12 V). Sit to stand: app five times and Studio one rise are both right.

## ChatGPT (28 Dec 2026)

- ChatGPT has no link that adds a connector with name and address filled in, as Claude has; only a plugin in OpenAI's public directory has its own page with an install button (`chatgpt.com/plugins/plugin_...`). To get one, submit Movetrics Support at platform.openai.com/plugins (verified business, five positive and three negative test cases, a video). Then **Ask ChatGPT** can become **Add to ChatGPT**.

## Found while writing the Spanish pages (28 Dec 2026): English pages to check

- FDT under guarantee: `service/repairs-and-returns` says it "is replaced", `service/guarantee` says repair or replace, at our choice.
- A plate whose cable fails: `gaps-in-the-data` says it reads zero, `how-the-system-works` says it freezes at its last value.
- `measure/drop-jump`: "recording runs from step 3 on", but the saved curve starts with the weighing (step 2).
- `faq`: "Which tests are there?" leaves out Capture, "Can I make a report?" names only Studio.
- Studio can be set to Spanish: does its Spanish show other button names? The pages use the English ones.
- `end-of-life` lets people ship an FDT with its battery without the shipping instructions that `repairs-and-returns` asks for.
