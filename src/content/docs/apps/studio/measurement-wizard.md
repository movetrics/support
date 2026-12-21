---
title: "The guided steps of each test"
description: "Every prompt Studio shows, test by test, what the person does at each step, how the recording starts and ends, and what Abort does."
sidebar:
  order: 7
---

Every test you start from a tile on **Home** runs as numbered steps on **Measure**: "Step 1/6", "Step 2/6" and so on. The current step shows in the instruction bar under the plots and, in large type, in the [Subject Display](/apps/studio/subject-display/). Studio moves to the next step by itself as soon as the person does what the step asks. In a Free Recording, you move it on with **Record** and **Stop**.

## Step 1 is always the tare

Every test starts with the same step: "Please wait until the system has completed the tare measurement before stepping onto the platform."

- Keep every plate empty and untouched.
- The status bar shows "Controller reset sent. Waiting 3 s", then a countdown.
- **Abort** is grey until the tare ends.

## Step 2 waits for steady standing

In the CMJ, Drop Jump and Balance tests, step 2 asks the person to step on and stand still. Studio moves on as soon as the reading is steady. The person keeps standing still, and you click nothing.

## Every prompt, test by test

### CMJ (6 steps)

| Step | Studio says | The person |
|---|---|---|
| 1/6 | "Please wait until the system has completed the tare measurement before stepping onto the platform." | Stays off the plates. |
| 2/6 | "Please step onto the platform for the system to measure your weight." | Steps on, one foot on each plate, and stands still. |
| 3/6 | "Ready for jump..." | Keeps still. The recording is running. |
| 4/6 | "Jump!" | Dips once and jumps straight up, then lands on the same spots. |
| 5/6 | "Wait few seconds before stepping out the platform" | Stands still on the plates. |
| 6/6 | "Exam finished." | Steps off. |

Newer versions of Studio count 7 steps for the CMJ. Follow the prompt on screen.

[Countermovement jump](/measure/countermovement-jump/)

### Drop Jump (6 steps)

| Step | Studio says | The person |
|---|---|---|
| 1/6 | "Please wait until the system has completed the tare measurement before stepping onto the platform." | Stays off the plates. |
| 2/6 | "Please step onto the platform for the system to measure your weight." | Steps on, one foot on each plate, and stands still. |
| 3/6 | "Please step down from the platform and prepare for drop jump" | Steps off and climbs onto the box. |
| 4/6 | "Jump!" | On your cue, steps off the box, lands with one foot on each plate, jumps straight up at once and lands again. |
| 5/6 | "Wait few seconds before stepping out the platform" | Stands still on the plates. |
| 6/6 | "Exam finished." | Steps off. |

Studio shows step 4 once the person is off the plates and waits there until they land, so nobody needs to rush. [Drop jump](/measure/drop-jump/)

### Balance (4 steps)

| Step | Studio says | The person |
|---|---|---|
| 1/4 | "Please wait until the system has completed the tare measurement before stepping onto the platform." | Stays off the plates. |
| 2/4 | "Please step onto the platform and stand still." | Steps on in the agreed stance and stands still. Studio starts the recording when the standing is steady. |
| 3/4 | "Recording..." | Keeps standing still. Studio ends the recording by itself. |
| 4/4 | "Exam finished." | Steps off when you say so. |

[Balance](/measure/balance/)

### Free Recording (4 steps)

| Step | Studio says | You and the person |
|---|---|---|
| 1/4 | "Please wait until the system has completed the tare measurement before stepping onto the platform." | The plates stay empty. |
| 2/4 | "Step onto the platform, then press Record to start recording." | The person steps on. You click **Record** at the planned start. |
| 3/4 | "Recording in progress. Press Stop to finish." | The person does the task. You click **Stop** at the planned end. |
| 4/4 | "Exam finished." | The status bar says "Recording complete — exam saved". |

[Free recording](/measure/free-recording/)

### Squat Jump, Gait and Sit-to-Stand

| Test | Steps | Step 2 says | How the recording starts |
|---|---|---|---|
| **Squat Jump** | 6 (older versions: 5) | "Please step onto the platform, assume the squat position and keep still. Recording will start automatically." | Studio starts it when the person holds the squat still |
| **Gait** | 3 | "Walk!" | Studio starts it as soon as the tare ends |
| **Sit-to-Stand** | 6 (older versions: 5) | "Please sit down on the chair and place your feet on the platform." | Studio starts it; **Record** stays grey |

From step 3 on, the person follows each prompt as it appears: [Squat jump](/measure/squat-jump/) · [Gait](/measure/gait/) · [Sit to stand](/measure/sit-to-stand/)

## How to tell that Studio is recording

[![The Measure tab during the recording of a balance test: the header shows Balance (1) and a running clock (2), the Subject Display says Step 3/4 — Recording... (3), the status bar says Recording started (4), and Abort is at the right (5).](/img/studio/measure-recording-balance.webp)](/img/studio/measure-recording-balance.webp)

1. The test name in the header flashes red.
2. The clock runs.
3. The step says what to do while Studio records, for example "Recording..." or "Ready for jump...".
4. The status bar says "Recording started".
5. **Abort** now ends the recording and saves it.

In a guided test, **Record** stays grey because Studio starts the recording itself.

## When the test ends

[![The Measure tab after a balance test: the clock has stopped at the recording length (1), View is the only active button in the Exam recorder (2), Record and Stop are grey (3), and Abort is grey (4).](/img/studio/measure-after-test.webp)](/img/studio/measure-after-test.webp)

1. The clock stops and shows the length of the recording.
2. **View** is the only active button. Click it to open the new examination.
3. **Record** and **Stop** are grey.
4. **Abort** is grey.

The status bar says "Validating exam, please wait…". If it then shows a message that starts with "Backend error", the examination is saved all the same.

After a Free Recording, **Record** and **View** are active and the status bar says "Recording complete — exam saved".

## The exam type in View

**View** names each saved examination's test in **Exam Details** › **Exam Type**:

| Test | Exam Type in View |
|---|---|
| **CMJ** | CMJ Analysis |
| **Drop Jump** | Drop Jump Analysis |
| **Balance** | Static Analysis |
| **Free Recording** | Free Run |

## The three buttons that end a test

| Button | Before the recording starts | During the recording |
|---|---|---|
| **Abort** | Goes back to **Home**. Nothing is saved. | Ends the recording, goes back to **Home** and **saves** the examination. |
| **Stop** (Free Recording) | Grey | Ends the recording and saves the examination. |
| **View** (in **Exam recorder**) | Leaves the test without recording and opens **View** on the newest examination. | Grey |

Studio does not ask before any of them. Opening **View** also switches the active Subject to the examination it shows, so select the Subject on **Home** again before the next test.

## Repeat the test if

- Anything touched a plate during the tare.
- The person moved when a step asked them to keep still.
- The person acted before the prompt, for example jumped at "Ready for jump..." instead of at "Jump!".
- You pressed **Abort** during a recording: that examination is saved, so write "aborted" in its notes in **View**.

## If a step does not move on

Read the prompt again and match the plates and the person to it: empty for the tare, standing still when asked, off the plates when the drop jump asks them to step down, in the squat for the squat jump. If it stays stuck, press **Abort**, check **Home**, and start once more. [A guided test does not move to the next step](/troubleshooting/measurement-wizard-does-not-advance/)

Related: [The Measure screen](/apps/studio/live-and-recording-views/) · [The Subject Display window](/apps/studio/subject-display/)
