---
title: "Movetrics Studio, the complete guide"
description: "Every Studio screen in the order you use them, from connecting the cables to a saved report."
sidebar:
  order: 4
---

Movetrics Studio is the Windows software for the F1-3D plates and the FDT (Force Data Terminal). This page walks through every screen in the order you use them. It explains the screens and the order of work. It does not check the calculations, reference ranges, test definitions or AI text, or say what a result means for a person.

![Plate 1 connects to the FDT (Force Data Terminal) with a shielded network cable; plate 2 connects to plate 1, and so on. The FDT connects to a computer by USB-C, or to a phone or tablet by Bluetooth.](/img/diagrams/connect-plates.svg)

## The six tabs

- **Home**: select the project, plate configuration, Subject and examination.
- **Measure**: follow the guided wizard, or watch the live signals and record.
- **Database**: manage projects, configurations, layouts and Subject records.
- **View**: open a saved examination, play it back, read values and add notes.
- **Report**: check and save a report once it has been generated.
- **Preferences**: change display options and find the installed version.

![Movetrics Studio Home screen with the six main tabs and examination choices](/img/old/movetrics-support-v2-home-a2277cefe5fb.webp)

Home, Database, Measure, View and Preferences work offline. **Only generating a report needs an internet connection.** This page does not cover how the report service sends, stores or deletes data.

![Home, Database, Measure, View and Preferences work offline. Only Generate report needs an internet connection. Without a connection the examination stays saved; try again later.](/img/diagrams/studio-offline.svg)

## 1. Connect and start

1. Connect the plate to the FDT with a shielded network (Ethernet) cable. Check that it is secure.
2. Connect the FDT to the computer with one USB-C cable. Do this before you start Studio.
3. Place the plates as planned and keep them empty until Studio asks otherwise.
4. Start Movetrics Studio. After a short countdown, the live Free Recording view appears.
5. For a guided examination, select **Home**.

## 2. Home: choose what you measure

1. Select the project.
2. Check the plate configuration linked to it.
3. Select the Subject.
4. Choose an examination tile: Countermovement Jump, Drop Jump, Squat Jump, Gait, Sit-to-Stand, Static/Balance or Free Recording. Your version may show a different set.
5. Check all three selections again before you start. They decide where the examination is saved and which plate layout is used.

## 3. Database: projects, plate layouts and Subjects

![Database screen used to manage projects, configurations, and Subject records](/img/old/movetrics-support-v2-database-146f5839f902.webp)

Open **Database** when a project or Subject is missing, or to check the plate layout.

1. Create a project only if it does not exist yet.
2. Open the configuration list and select the saved layout for your room.
3. Compare its plate numbers, positions and orientation with the plates on the floor. Plate numbers have no fixed left or right; the saved configuration decides.
4. Search for the Subject before you create a new one. Enter only what you need.
5. Link the configuration and the Subject to the project, where Studio offers it.
6. Go back to **Home** and check the selections.

The configuration editor also has a calibration window. It is for service use, not a normal step; leave it alone. [Zero and calibration, what is different](/hardware/tare-and-calibration/)

## 4. Measure: run a guided examination

![Measure screen with live force and moment graphs, display controls, and the structured workflow area](/img/old/movetrics-support-v2-measure-83fafd0412f1.webp)

1. Select the examination tile on **Home**. Studio opens **Measure** and starts the wizard.
2. Follow each prompt on screen. Some steps also have audio.
3. During tare, keep every plate empty and untouched.
4. Ask the person to step on, stand still, move, wait or step off only when the prompt says so.
5. Watch the live signals, but do not take a good-looking curve as proof that the test was done right.
6. Let the wizard finish and save the examination.

The exact steps depend on the examination; each test has its own page under Measure, starting with [Before every measurement](/measure/before-every-measurement/).

## 5. Free Recording: for any other task

1. Select **Free Recording** on **Home**, or use the live view that opens when Studio starts.
2. Before you record, decide the task, setup, cue, when to start, when to stop, and when to repeat.
3. Choose **Platform 1**, **Platform 2** or **Combined** to view.
4. Show or hide **Fx**, **Fy**, **Fz**, **Mx**, **My**, **Mz**, **3D** or COP as needed.
5. Use zoom and reset to look closer. They only change the view; they do not tell you whether a trial is good.
6. Start recording when everything is ready, and stop at the planned end.
7. Write enough in the notes that someone else understands what you recorded.

## 6. View: check the saved examination

![View screen with the examination list, details, playback controls, values, graphs, and notes](/img/old/movetrics-support-v2-review-ad25d226349a.webp)

1. Open **View**. The latest examination may open by itself.
2. Check its project, Subject, examination type, date and time, duration and configuration.
3. Add or check the examiner, and write short, factual notes.
4. Use play and pause, the time slider, zoom and reset to go through the recording.
5. Select **Combined** or one plate to see its channels.
6. The exact values shown are for the current time position only.
7. Note anything that went differently: an interruption, help from someone, an unexpected contact, or why you repeat.
8. Generate or share a report only after someone qualified has decided the examination is right for its purpose.

## 7. Generate the report

1. Keep the examination selected in **View**.
2. Connect the computer to the internet.
3. Select **Generate report**.
4. Wait. Studio shows that the report is being made and may not respond until it is done.
5. **Report** opens when it is ready.
6. If it fails, keep the examination, check the internet connection, and try again from **View**. A report problem never means you have to repeat the measurement.

## 8. Report: check and save

![Report tab with the generated report, navigation, zoom, and save controls](/img/old/movetrics-support-v2-studio-report-view-0232c07d4f92.webp)

1. Check that the Subject and examination match the saved examination.
2. Go through what the report shows: glossary, metric names, values, units, tables, graph titles, axes, legends, plate labels, COP views and phase labels.
3. Treat all values and ranges as what the software calculated. This guide does not check them.
4. Read the AI text last. Check each statement against the values, graphs, configuration and your notes.
5. Remove, or do not use, text that is wrong, unsupported, medical, too certain, or does not fit the situation.
6. Save the PDF with the save control, in the place where your organisation keeps reports.
7. Follow your organisation's rules on access, keeping and sharing before you send it to anyone.

## 9. Preferences: change little

![Preferences screen showing interface, connection, and About areas](/img/old/movetrics-support-v2-preferences-31f61b9f0623.webp)

1. Open **Preferences** only when no measurement or report is running.
2. Change display options, such as tooltips, decimals or chart look, only when you know what they do and your site allows it.
3. Use **About** to find the installed Studio version for a support request.
4. Leave serial, USB, Wi-Fi, Bluetooth, analog, FDT, firmware, calibration and service options alone, unless we ask you to and tell you how.
5. Restart Studio if it says a change needs it.

## Stop and check if

- The plates on the floor do not match the selected configuration.
- The wrong project, Subject or examination is selected.
- A plate was touched during tare.
- The person did something other than the prompt or the planned test.
- The recording was interrupted, has an unexpected contact, or you are not sure which trial it is.
- A report's details, table, graph, plate label, phase or AI statement does not match the saved examination.
- Studio asks for calibration, firmware, a database migration, licensing or another service step. Contact support.

## If something goes wrong

- **Studio does not start properly:** connect the FDT by USB-C before you start Studio. Close Studio, only when nothing is running, and open it again.
- **No signals, or unsteady signals:** stop before you record. Check the cables, that the plates are empty, that no cable pulls on a plate, and the configuration. Do not try to calibrate.
- **The wizard does not move on:** read the prompt and make the plates empty or the person still, as it asks. [The measurement wizard does not advance](/troubleshooting/measurement-wizard-does-not-advance/)
- **An examination is saved under the wrong project or Subject:** do not overwrite or share it. Keep it and note the mix-up.
- **The report does not generate:** check the internet connection, keep the examination, and try again from **View** once the current step has ended. [The report does not generate or open](/troubleshooting/report-does-not-generate/)
- **The report looks wrong:** do not use or share it. Keep the examination and the report, take screenshots, note the installed version and the exact message, and [contact support](/contact/).

Related: [Create or select a project and Subject](/apps/studio/project-and-subject/) · [The measurement wizard](/apps/studio/measurement-wizard/) · [Generate and save a report](/results/generate-and-save-a-report/)
