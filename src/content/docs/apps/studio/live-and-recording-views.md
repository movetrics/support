---
title: "The Measure screen"
description: "Every part of the Measure tab: live plots, plate tabs, axis controls, the 3D view, the Exam recorder and Abort."
sidebar:
  order: 8
---

**Measure** shows the live signals while a test runs. What you show, hide or zoom on screen never changes the stored measurement.

[![The Measure tab during a countermovement jump at step 2, with 15 numbered callouts.](/img/studio/measure.webp)](/img/studio/measure.webp)

1. **Test name**, for example CMJ or Free Recording. It flashes red while Studio records.
2. **Clock**: runs during the recording. Before a recording it still shows the length of the last one.
3. **Active Subject**: the person this examination is saved under.
4. **Platform 1**, **Platform 2**, **Combined**: which plate the plots show. "(Comb)" in a plot name means Combined.
5. **Force plots**: ForceX, ForceY and ForceZ in newtons (N).
6. **Moment plots**: MomentX, MomentY and MomentZ in newton-metres (Nm).
7. **Force axis controls**: ↑ and ↓ move the force scale, + and − zoom it, = fits it to the data.
8. **Moment axis controls**: the same for the moment plots.
9. **Time axis controls**: − shows more time, + shows less, = shows the whole recording.
10. **3D View**: the plates seen from above, with the centre of pressure (COP) and the force vector. [Read the 3D view](/apps/studio/3d-view/)
11. **Exam recorder**: **Record**, **Stop** and **View**.
12. **Instruction bar**: the current step, for example "Step 2/6 — Please step onto the platform for the system to measure your weight."
13. **Abort**: ends the test.
14. **Show**: tick or untick **Fx**, **Fy**, **Fz**, **Mx**, **My**, **Mz** and **3D** to show or hide each plot.
15. **Minimised Subject Display**: click it to bring the large instruction window back. [The Subject Display window](/apps/studio/subject-display/)

## Check the signals before the person steps on

1. With the plates empty after the tare, every line sits on 0 and stays flat.
2. The plots show a rolling live preview of the last 10 seconds. The small gap in each line is where the newest value is being drawn.
3. When the person steps on, ForceZ rises to about their body weight and settles while they stand still.
4. If lines jump while nothing touches the plates, stop and check the cables and the plates. [Empty plates show a force](/troubleshooting/empty-plates-show-force/)

## The Exam recorder

| Button | What it does |
|---|---|
| **Record** | Starts the recording in a **Free Recording**. In the guided tests it stays grey, because Studio starts the recording itself. |
| **Stop** | Ends a running recording and saves the examination. Active only while recording. |
| **View** | Opens **View** on the newest examination. Before a recording it leaves the test without recording. Active only while not recording. |

**Abort** (13) goes back to **Home** before the recording starts, and saves the examination if a recording is running. [The guided steps of each test](/apps/studio/measurement-wizard/)

## When the test ends

The clock stops at the length of the recording, and **View** is the only active button in the **Exam recorder**. Click **View** to open the new examination. After a Free Recording, **Record** stays active as well. [When the test ends](/apps/studio/measurement-wizard/#when-the-test-ends)

## Keep the screen quick

- Untick **3D** in **Show** (14) if the screen reacts slowly. [3D view is slow or blank](/troubleshooting/3d-view-slow-or-blank/)
- Choose **Platform 1** or **Platform 2** (4) to check that each plate takes the load you expect.
- Watch the person as well as the lines. A clean line is not proof that the task was done right.

Related: [The guided steps of each test](/apps/studio/measurement-wizard/) · [Free recording](/measure/free-recording/)
