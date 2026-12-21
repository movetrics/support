---
title: "Studio questions and answers"
description: "Clear answers to the Movetrics Studio questions people ask most, from the window that covers the screen to the Subject that changes by itself."
sidebar:
  order: 2
  label: Questions and answers
---

Use your browser's find (Ctrl+F) or the search at the top. Each answer links to the full article.

## Starting Studio

### Why does Studio open on Measure with a Free Recording?
That is how Studio starts. A few seconds after the start screen, it opens a **Free Recording** on **Measure** and zeros (tares) the plates. Keep the plates empty while Studio starts. To run a guided test, press **Abort** and choose the test on **Home**.

### Why is the Measure tab grey?
**Measure** is only active while an examination is running. Start one with a tile on **Home**.

### What is the window with the big text that covers my screen?
It is the **Subject Display**: the instructions and the plates, shown large for the person being tested. Put it on a second screen that faces them, or minimise it. [The Subject Display window](/apps/studio/subject-display/)

### Which tile is which test?

[![The eight examination tiles on Home, numbered 1 to 8 in two rows of four.](/img/studio/home-exam-tiles.webp)](/img/studio/home-exam-tiles.webp)

| Tile | Test | Shown in the header as |
|---|---|---|
| 1 | Countermovement jump | **CMJ** |
| 2 | Drop jump | **Drop Jump** |
| 3 | Squat jump | **Squat Jump** |
| 4 | Gait | **Gait** |
| 5 | Sit to stand | **Sit-to-Stand** |
| 6 | Balance | **Balance** |
| 7 | Free recording | **Free Recording** |
| 8 | No function | Clicking it does nothing. |

### I clicked a tile and nothing happened.
Click it once more. When another window had the focus, for example the Subject Display, the first click only brings the Studio window to the front.

### Studio says "Movetrics Studio è già in esecuzione!"
Studio is already open, and Windows tried to start it a second time. The message is in Italian whatever language you use. Click **OK**, then click the Movetrics Studio button in the Windows taskbar to bring the open window back. [Studio says it is already running](/troubleshooting/studio-already-running/)

### What is the "controller" in Studio's messages?
The FDT (Force Data Terminal). Messages such as "Controller not connected" mean Studio cannot reach the FDT. [The FDT is not detected](/troubleshooting/fdt-not-detected/)

### Studio closed without asking me.
**Exit** and the × in the window's top-right corner close Studio straight away. Saved examinations stay saved. Click **Save Notes** in **View** before you close Studio.

## Projects and Subjects

### Why is my new Subject not in the Subject list on Home?
Home lists only the Subjects linked to the selected project, and a new Subject is not linked by itself. In **Database**, open the Subject manager, select the Subject, click **Link to current project**, and save the project when Studio asks. [Create and link a Subject](/apps/studio/project-and-subject/#create-a-subject)

### Why did the Subject on Home change by itself?
Selecting an examination in **View** makes that examination's Subject the active Subject, in the header and on **Home**. This also happens when the Exam recorder's **View** button opens **View**. Before the next test, open **Home** and select the right Subject again.

### Why does Studio select a different Subject after a restart?
After a start, **Home** shows the first project in the list and the Subject saved with that project (**Database** › **Project Details** › **Subject**). Select the project and Subject you need before the first test.

### How do I enter a birth date?
Click the arrow at the right of **Birth Date** to open the calendar. Click the year and type it, click the month and pick it from the list, then click the day. Typing into the date field itself does not change it. [Create a Subject](/apps/studio/project-and-subject/#create-a-subject)

### What do the chain-link icons in the lists mean?
A chain link marks the Subjects or the configuration linked to the current project.

### Why is Show Exams grey?
The selected Subject has no examinations yet.

### An examination was saved under the wrong Subject. Can I move it?
Studio has no control to move an examination to another Subject. Keep it, write the mix-up into its notes in **View**, click **Save Notes**, and [contact support](/contact/).

## Measuring

### Why can't I click Record?
In the guided tests (CMJ, drop jump, squat jump, gait, sit to stand, balance), Studio runs the recording itself, so **Record** stays grey. You click **Record** and **Stop** yourself only in a **Free Recording**. [The guided steps](/apps/studio/measurement-wizard/)

### The gait recording started before the person moved.
In **Gait**, recording starts as soon as the tare ends, and the screen shows "Step 2/3 — Walk!". Ask the person to walk across the plates on that prompt.

### What does Abort do?
Before the recording starts, **Abort** cancels the test and goes back to **Home**; nothing is saved. During a recording, **Abort** ends it and saves the examination; the status bar says "Recording complete — exam saved". Studio does not ask before either.

### Why does the clock show a time before I have recorded anything?
The clock keeps the length of the last recording until the next recording starts.

### What does "(Comb)" mean after a plot name?
**Combined**: the plates together. Choose **Platform 1** or **Platform 2** above the plots to see one plate on its own.

### Why is there a gap in the moving line?
Before recording, the plots show a rolling live preview of the last 10 seconds. The gap is where the newest value is being drawn.

## Reviewing and exporting

### An empty plate shows big spikes in View.
The plots scale to fit the data. With nobody on the plates, the scale shrinks to a few newtons, so normal electrical noise looks large. Read the axis values.

### Studio asks "You have unsaved changes on this exam."
You changed the examiner or the notes and selected another examination. Click **Save** to keep the changes, **Discard** to drop them, or **Cancel** to stay. Click **Save Notes** after typing to avoid the question.

### How do I export several examinations at once?
Hold Ctrl and click each examination in the list, then click **CSV** or **C3D**. [Export, import and delete](/apps/studio/export-import-delete/)

### Which files does an export create?
A CSV export creates two or three files: one ending in `-channels.csv` with the measured values, one ending in `-details.csv` with the examination details and, in newer Studio versions, one ending in `-configuration.csv` with the plate layout. A C3D export creates one `.c3d` file. [Export, import and delete](/apps/studio/export-import-delete/)

### Why is Generate report grey?
More than one examination is selected. Select one.

### Generate report fails with "SSL handshake failed: The certificate has expired".
The report service has a problem on our side. Your examination is safe. Do not repeat the measurement; [contact support](/contact/) and try again later. [The report does not generate](/troubleshooting/report-does-not-generate/)

## Settings

### I changed a setting and nothing happened.
Changes in **Preferences** take effect after a restart. Click **Exit**, keep the plates empty, and start Studio again.

### How do I change Studio's language?
**Preferences** › **Language** › choose English, Deutsch, Español de España, Français or Italiano › restart Studio. [Preferences](/apps/studio/preferences/)

### What is the Calibrate button for?
In Studio, calibration is done by Movetrics, at delivery and at every TRU Check. If you open **Platform Calibration** by mistake, close it with its × without pressing anything else. [Plate configuration](/apps/studio/plate-configuration/#calibrate-is-for-movetrics-service)

Related: [Start here with Movetrics Studio](/apps/studio/start-here/) · [Find your problem](/troubleshooting/start-here/)
