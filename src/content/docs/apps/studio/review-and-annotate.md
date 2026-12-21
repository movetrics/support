---
title: "Review an examination in View"
description: "Open a saved examination, replay it, read exact values, add the examiner and notes, and save them."
sidebar:
  order: 9
---

Use **View** straight after recording, before you make a report or export data.

[![The View tab with 16 numbered callouts: exam list, toolbar, details, examiner, notes, Generate report, plate tabs, plots, axis controls, values, playback, time controls, 3D view, COP, 3D controls and Show checkboxes.](/img/studio/view.webp)](/img/studio/view.webp)

1. **Exams**: every saved examination, newest first, as date, time and Subject.
2. **Toolbar**: delete, export CSV, export C3D, import, save notes. [See below](#the-toolbar-next-to-the-list)
3. **Exam Details**: Subject, start date and time, duration, exam type, configuration and project.
4. **Examinator**: the person who ran the test.
5. **Notes**: free text about the setup and anything that went differently.
6. **Generate report**: makes the report for the selected examination (needs internet).
7. **Platform 1**, **Platform 2**, **Combined**: which plate the plots show.
8. **Plots**: ForceX, ForceY, ForceZ, and further down MomentX, MomentY, MomentZ. Scroll the plot area to see the moments.
9. **Force axis controls**: ↑ ↓ move, + − zoom, = fit.
10. **Time and values**: the time at the red cursor, and the forces (N) and moments (Nm) at that moment.
11. **Play** and **time slider**: ▶ plays and pauses; drag the slider to any moment.
12. **Time axis controls**: ← and → move along the time, + and − zoom in and out, = shows the whole recording.
13. **3D View**: the plates, the force vector and the centre of pressure. [Read the 3D view](/apps/studio/3d-view/)
14. **COP**: the centre of pressure at the cursor, in millimetres. It shows "—" when nobody is on the plates.
15. **3D controls**: **Reset view**, **Zoom**, **Pitch X**, **Roll Y**, **Yaw Z**, **Show COP path**, **Show axes**, **Show vectors**.
16. **Show**: tick or untick **Fx**, **Fy**, **Fz**, **Mx**, **My**, **Mz** and **3D** to show or hide each plot.

## Check an examination

1. Open **View** and click the examination in **Exams** (1). The status bar says "Exam loaded — ready for playback".
2. Check every line of **Exam Details** (3) against what you planned. **Exam Type** names the test, for example **CMJ Analysis** or **Static Analysis** for Balance. [Exam types](/apps/studio/measurement-wizard/#the-exam-type-in-view)
3. Click ▶ (11) to replay in real time. Click it again to pause.
4. Drag the slider (11) to a moment you want to read. The values (10) and the COP (14) update.
5. Choose **Platform 1** or **Platform 2** (7) to check that each plate took the foot you expect.
6. To look closer, use + on the time axis (12), then ← and → to move. Click = to see the whole recording again.

A usable force curve shows what you saw: quiet standing, the movement, and steady standing at the end.

:::caution[Selecting an examination changes the active Subject]
The person of the examination you select becomes the active Subject, in the header and on **Home**. Before the next test, open **Home** and select the right Subject again.
:::

## Add the examiner and notes

[![The View tab with the Examinator field and the notes filled in, and the Unsaved Changes question with Save, Discard and Cancel.](/img/studio/view-unsaved-notes.webp)](/img/studio/view-unsaved-notes.webp)

1. Click into **Examinator** (1) and type the examiner, for example a staff code.
2. Click into the notes box (2) and write the setup, the instructions, and anything that went differently.
3. Click **Save Notes**, the last button in the toolbar. Studio confirms "Changes saved successfully."

If you select another examination before saving, Studio asks "You have unsaved changes on this exam. Do you want to save them?" (3). Click **Save** to keep your text, **Discard** to drop it, or **Cancel** to stay on the examination.

Notes never change the recorded signal.

## The toolbar next to the list

[![The toolbar next to the Exams list, numbered 1 to 5: delete, CSV export, C3D export, import and save notes.](/img/studio/view-exam-toolbar.webp)](/img/studio/view-exam-toolbar.webp)

1. **Delete**: deletes the selected examination. [Delete an examination](/apps/studio/export-import-delete/#delete-an-examination)
2. **Export** (CSV): saves the examination as CSV files.
3. **Export to C3D**: saves it as a C3D file.
4. **Import Exam**: adds an exam from a Studio CSV export.
5. **Save Notes**: saves the examiner and notes.

[Export, import and delete](/apps/studio/export-import-delete/)

## Stop and check if

- The Subject, exam type or configuration in **Exam Details** is wrong.
- The force curve, the plate under each foot or the standing weight does not make sense.
- The notes would include personal details nobody needs.

Do not make a report from a trial you are unsure of. Keep the examination and note why in its notes.

Related: [Decide whether a trial is usable](/results/decide-whether-a-trial-is-usable/) · [Generate and save a report](/results/generate-and-save-a-report/)
