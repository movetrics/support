# Diagram mapping: old images to new diagrams

New diagrams are hand-built SVGs in the Movetrics Vector style (navy, petrol, citron accent; Manrope and IBM Plex Sans).
Each one exists in English (`name.svg`) German (`name.de.svg`) and Spanish (`name.es.svg`). Link them like any image:

```markdown
![Alt text from the table below](/img/diagrams/connect-plates.svg)
```

Notes for whoever links them:

- Each SVG carries its own small font subset (about 5 KB), because an SVG shown through `<img>` cannot use the page's web fonts.
  Text stays real, selectable `<text>`.
- Every SVG has a white panel, so it reads the same in light and dark mode. Width 720, text sized to stay readable at 360 px.
- The Studio screenshots (dark interface, "Demo Subject") are not diagrams and are not listed here; keep them as they are.

## Redrawn (13)

| Old file (`/img/old/`) | New file (`/img/diagrams/`) | Used on | Alt text (English) | Alt text (German) |
|---|---|---|---|---|
| movetrics-support-v2-connection-diagram-240df576a3a1-scaled.webp | connect-plates.svg | hardware/connect-plates-and-fdt, apps/studio/screen-tour | Plate 1 connects to the FDT (Force Data Terminal) with a shielded network cable; plate 2 connects to plate 1, and so on. The FDT connects to a computer by USB-C, or to a phone or tablet by Bluetooth. | Platte 1 ist mit einem geschirmten Netzwerkkabel mit dem FDT (Force Data Terminal) verbunden, Platte 2 mit Platte 1 und so weiter. Das FDT ist per USB-C mit einem Computer oder per Bluetooth mit einem Telefon oder Tablet verbunden. |
| movetrics-support-v2-plate-positioning-9b2c61c7fa7a-scaled.webp | plate-layouts.svg | hardware/position-and-orient-the-plates | Two layouts seen from above: two plates side by side, one foot on each, for jumps, balance and sit to stand; two plates in a line in the walking direction. The symbols on all plates point the same way. Left and right are set in the software. | Zwei Anordnungen von oben: zwei Platten nebeneinander, ein Fuß auf jeder Platte, für Sprünge, Gleichgewicht und Aufstehen; zwei Platten hintereinander in Gehrichtung. Die Symbole aller Platten zeigen in dieselbe Richtung. Links und rechts legen Sie in der Software fest. |
| movetrics-support-v2-tare-versus-calibration-2ee360de00c3.webp | zero-and-calibration.svg | hardware/tare-and-calibration (also fits hardware/zero-the-plates) | Zero: with the plates empty, you set the reading to 0 N before each session; it takes seconds. Calibration: Movetrics calibrates the plates with reference weights, or you calibrate with your body weight in the app. | Nullabgleich: Bei leeren Platten setzen Sie die Anzeige vor jeder Messung auf 0 N; das dauert Sekunden. Kalibrierung: Movetrics kalibriert die Platten mit Referenzgewichten, oder Sie kalibrieren mit Ihrem Körpergewicht in der App. |
| movetrics-support-v2-system-overview-7ac840a4b8c3.webp | studio-overview.svg | apps/studio/start-here | The plates connect to the FDT, and the FDT to a Windows computer with Movetrics Studio. In Studio you choose on Home, record on Measure, check on View and save on Report. | Die Platten sind mit dem FDT verbunden, das FDT mit einem Windows-Computer mit Movetrics Studio. In Studio wählen Sie unter Home aus, messen unter Measure, prüfen unter View und speichern unter Report. |
| movetrics-support-v2-studio-offline-boundary-a078f7ede600-scaled.webp | studio-offline.svg | results/generate-and-save-a-report, apps/studio/screen-tour, troubleshooting/report-does-not-generate | Home, Database, Measure, View and Preferences work offline. Only Generate report needs an internet connection. Without a connection the examination stays saved; try again later. | Home, Database, Measure, View und Preferences funktionieren offline. Nur Generate report braucht eine Internetverbindung. Ohne Verbindung bleibt die Messung gespeichert; versuchen Sie es später erneut. |
| movetrics-support-v2-user-roles.webp | who-does-what.svg | apps/studio/user-roles | Your team: the person who runs the test prepares, records and checks; the person who manages Studio looks after projects, Subjects and reports; the practitioner reviews results before explaining them. Movetrics does calibration, licences and firmware. | Ihr Team: Wer den Test durchführt, bereitet vor, misst und prüft; wer Studio betreut, verwaltet Projekte, Subjects und Berichte; die Fachperson prüft Ergebnisse, bevor sie sie erklärt. Movetrics übernimmt Kalibrierung, Lizenzen und Firmware. |
| movetrics-support-v2-interpretation-boundaries.webp | results-boundary.svg | results/what-results-can-and-cannot-tell-you | Movetrics measures forces, calculates metrics and displays them. You interpret them, with context and your professional judgement. | Movetrics misst Kräfte, berechnet Kennwerte und zeigt sie an. Sie bewerten sie, mit Kontext und Ihrem fachlichen Urteil. |
| movetrics-support-v2-protocol-countermovement-jump.webp | protocol-countermovement-jump.svg | measure/countermovement-jump | Countermovement jump in four steps: stand still on the plates, dip down quickly, jump straight up, land and stand still. | Countermovement Jump in vier Schritten: ruhig auf den Platten stehen, schnell in die Knie gehen, senkrecht abspringen, landen und ruhig stehen. |
| movetrics-support-v2-protocol-squat-jump.webp | protocol-squat-jump.svg | measure/squat-jump | Squat jump in four steps: stand still, squat and hold still, jump without dipping first, land and stand still. | Squat Jump in vier Schritten: ruhig stehen, in die Hocke gehen und still halten, ohne Ausholen abspringen, landen und ruhig stehen. |
| movetrics-support-v2-protocol-drop-jump.webp | protocol-drop-jump.svg | measure/drop-jump | Drop jump in four steps: stand on the box beside the plates, step off without jumping up, land and jump again at once, land and stand still. | Drop Jump in vier Schritten: auf der Box neben den Platten stehen, absteigen, ohne hochzuspringen, landen und sofort wieder abspringen, landen und ruhig stehen. |
| movetrics-support-v2-protocol-sit-to-stand.webp | protocol-sit-to-stand.svg | measure/sit-to-stand | Sit to stand in four steps: sit still with the feet on the plates, lean forward, stand up in one go, stand still. | Aufstehen vom Stuhl in vier Schritten: ruhig sitzen, die Füße auf den Platten, nach vorn lehnen, in einem Zug aufstehen, ruhig stehen. |
| movetrics-support-v2-protocol-static-balance.webp | protocol-balance.svg | measure/balance | Balance setup: the person stands still with one foot on each plate and looks at a target at eye level; a spotter stands close by, off the plates. | Aufbau für Gleichgewicht: Die Person steht ruhig, ein Fuß auf jeder Platte, und schaut auf einen Blickpunkt auf Augenhöhe; eine Sicherungsperson steht nahe, aber neben den Platten. |
| movetrics-support-v2-protocol-gait.webp | protocol-gait.svg | measure/gait | Gait: start before the plates, walk at a normal pace across the plates without aiming for them, and keep walking past them. | Gang: vor den Platten starten, in normalem Tempo über die Platten gehen, ohne auf sie zu zielen, und hinter den Platten weitergehen. |

## Dropped (15): remove the image line from the page

These are boxes of text that repeat the page's own steps; at phone width their text was too small to read. Nothing replaces them.

| Old file (`/img/old/`) | Used on | Why it goes |
|---|---|---|
| movetrics-support-v2-ai-review-warning.webp | results/ai-text-review | A checklist and warning box that repeat the page's text. |
| movetrics-support-v2-care-and-cleaning-b8edc4fb5089.webp | hardware/care-cleaning-storage-transport | Four text steps that repeat the page. |
| movetrics-support-v2-pre-measurement-check.webp | measure/before-every-measurement | A checklist card; the page's list says the same. |
| movetrics-support-v2-report-generation-7da4cbf05dd9.webp | results/generate-and-save-a-report | Four text steps; the page's numbered steps and studio-offline.svg cover it. |
| movetrics-support-v2-report-layout-daa6011dd77f.webp | results/report-layout | Four text boxes naming the report sections; the screenshots on the page show them. |
| movetrics-support-v2-safe-data-export-bff702c9caf6.webp | results/export-pdf-safely | A checklist card. |
| movetrics-support-v2-support-request-checklist.webp | contact/prepare-a-support-request | A checklist card. |
| movetrics-support-v2-trial-quality-review-c8e2f100098c.webp | results/decide-whether-a-trial-is-usable | Four question boxes that repeat the page. |
| movetrics-support-v2-troubleshoot-3d-view.webp | troubleshooting/3d-view-slow-or-blank | A "Symptom" card that repeats the steps. |
| movetrics-support-v2-troubleshoot-controller.webp | troubleshooting/fdt-not-detected | A "Symptom" card that repeats the steps. |
| movetrics-support-v2-troubleshoot-implausible-result.webp | troubleshooting/result-looks-implausible | A "Symptom" card that repeats the steps. |
| movetrics-support-v2-troubleshoot-report.webp | troubleshooting/report-does-not-generate | A "Symptom" card; studio-offline.svg is the useful picture on this page. |
| movetrics-support-v2-troubleshoot-tare.webp | troubleshooting/tare-does-not-finish | A "Symptom" card that repeats the steps. |
| movetrics-support-v2-troubleshoot-weight.webp | troubleshooting/displayed-weight-looks-wrong | A "Symptom" card that repeats the steps. |
| movetrics-support-v2-troubleshoot-wizard.webp | troubleshooting/measurement-wizard-does-not-advance | A "Symptom" card that repeats the steps. |

## Not used on any page (6): no action

movetrics-support-v2-customer-downloads-0bdc1201424a.webp, movetrics-support-v2-daily-checklist.webp,
movetrics-support-v2-release-notes-afbab824ad44.webp, movetrics-support-v2-start-shutdown-a5fb3fed3d3c.webp,
movetrics-support-v2-system-components.webp (covered by connect-plates.svg and studio-overview.svg),
movetrics-support-v2-update-and-rollback-104b4fa4c94b.webp.
