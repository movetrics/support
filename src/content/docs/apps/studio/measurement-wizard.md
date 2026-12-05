---
title: "The guided steps of each test"
description: "What Studio shows at each step, how many steps each test has, how the recording starts, and what Abort does."
sidebar:
  order: 7
---

Every test you start from a tile on **Home** runs as numbered steps on **Measure**: "Step 1/6", "Step 2/6" and so on. The current step shows in the instruction bar under the plots and, in large type, in the [Subject Display](/apps/studio/subject-display/).

## Step 1 is always the tare

Every test starts with the same step: "Please wait until the system has completed the tare measurement before stepping onto the platform."

- Keep every plate empty and untouched.
- The status bar shows "Controller reset sent. Waiting 3 s", then a countdown.
- **Abort** is grey until the tare ends.

## Step 2 and how each test records

| Test (header) | Steps | Step 2 says | How the recording starts |
|---|---|---|---|
| **CMJ** | 6 | "Please step onto the platform for the system to measure your weight." | Studio starts it; **Record** stays grey |
| **Drop Jump** | 6 | "Please step onto the platform for the system to measure your weight." | Studio starts it; **Record** stays grey |
| **Squat Jump** | 5 | "Please step onto the platform, assume the squat position and keep still. Recording will start automatically." | Studio starts it when the person holds the squat |
| **Gait** | 3 | "Walk!" | Already running: recording starts as soon as the tare ends |
| **Sit-to-Stand** | 5 | "Please sit down on the chair and place your feet on the platform." | Studio starts it; **Record** stays grey |
| **Balance** | 4 | "Please step onto the platform and stand still." | Studio starts it; **Record** stays grey |
| **Free Recording** | 4 | "Step onto the platform, then press Record to start recording." | You click **Record**, then **Stop** |

From step 3 on, follow each prompt as it appears. Each test page has the setup and the cue: [CMJ](/measure/countermovement-jump/) · [Drop jump](/measure/drop-jump/) · [Squat jump](/measure/squat-jump/) · [Gait](/measure/gait/) · [Sit to stand](/measure/sit-to-stand/) · [Balance](/measure/balance/) · [Free recording](/measure/free-recording/)

## How to tell that Studio is recording

[![The Measure tab during a gait recording: the header shows Gait and a running clock, Record is grey, Stop is active, the instruction bar says Walk!, and Abort is at the right.](/img/studio/measure-recording.webp)](/img/studio/measure-recording.webp)

1. The header shows the test name.
2. The clock runs.
3. **Record** is grey.
4. **Stop** is active.
5. The instruction bar shows the current step.
6. **Abort** ends the test.

In a Free Recording, step 2 looks like this until you click **Record** (1):

[![The bottom of the Measure tab in a Free Recording at step 2: Record is active, Stop is grey, the instruction bar says Step 2/4, and Abort is at the right.](/img/studio/measure-free-step2.webp)](/img/studio/measure-free-step2.webp)

## The three buttons that end a test

| Button | Before the recording starts | During the recording |
|---|---|---|
| **Abort** | Goes back to **Home**. Nothing is saved. | Ends the recording and **saves** the examination ("Recording complete — exam saved"). |
| **Stop** (Free Recording) | Grey | Ends the recording and saves the examination. |
| **View** (in **Exam recorder**) | Leaves the test without recording and opens **View** on the newest examination. | Grey |

Studio does not ask before any of them. Opening **View** also switches the active Subject to the examination it shows, so select the Subject on **Home** again before the next test.

## Repeat the test if

- Anything touched a plate during the tare.
- The person moved when a step asked them to keep still.
- The prompt did not match what the person was doing.
- You pressed **Abort** during a recording: that examination is saved, so write "aborted" in its notes in **View**.

## If a step does not move on

Read the prompt again and match the plates and the person to it: empty for the tare, standing still when asked, in the squat for the squat jump. If it stays stuck, press **Abort**, check **Home**, and start once more. [The measurement wizard does not advance](/troubleshooting/measurement-wizard-does-not-advance/)

Related: [The Measure screen](/apps/studio/live-and-recording-views/) · [The Subject Display window](/apps/studio/subject-display/)
