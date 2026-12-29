---
title: "Check and correct a jump in Cloud"
description: "See the checks beside a countermovement jump in Movetrics Cloud, move its start, take-off or landing by hand, and update older results."
sidebar:
  order: 13.5
---

For every countermovement jump, Movetrics Cloud finds the start of the movement, the take-off and the landing itself, and shows checks that tell you whether the recording can be trusted. If a time is off, you can move it, and every result of the jump is worked out again.

## Read the checks

1. Open the recording in Movetrics Cloud and choose the **Graphs** tab.
2. Scroll to **Checks on this jump**. Each row shows a value, its limit, and **Passes** or **Look**.

| Check | What it compares |
|---|---|
| Height from the push and from the time in the air | Two independent ways to the same jump height. A larger gap points to a start that was not still, a drifting zero, a landing off the plate, or a landing with bent knees. |
| Standing still before the jump | How still the person stood while Cloud read the body weight. Every result depends on that weight. |
| Force in the air | An empty plate should read zero. An offset shifts every force by the same amount. |
| Body weight after landing | The same person should weigh the same before and after the jump. |
| Take-off and landing timing across contact thresholds | Take-off and landing found at 1, 5, 10 and 20 N should agree. |
| Samples per second | The recording's sampling rate. |

A check that does not pass changes no number. It tells you where to look. The most common causes are that the person did not stand still before the jump, or that something was on a plate when it was zeroed; [Find your problem](/troubleshooting/start-here/) lists more. If the recording itself is not usable, record the jump again; see [Decide whether a trial is usable](/results/decide-whether-a-trial-is-usable/).

## Move the start, take-off or landing

You can do this on a countermovement jump that starts with the person standing still, if you can edit the recording.

1. On the **Graphs** tab, under **Phases of the jump**, choose **Move the phases**.
2. Enter the start, the take-off or the landing in seconds, as they stand under the curve. For fine steps, click into a field and use the up and down arrow keys: one press moves it 1 ms, with Shift 10 ms.
3. Choose **Save and work it out again**. To leave without saving, choose **Cancel**.

Braking and propulsion are not moved by hand: they follow from the force, so Cloud works them out again from your new times. Each time you moved shows the detected time beside it ("found … s"), and the detected times are kept. To undo your change, choose **Back to the detected times**.

Cloud refuses times that cannot be right, and says why: for example, the start must come before the take-off, and it cannot lie inside the still stand that weighs the person.

## Update older results

When Movetrics measures a recording better than it did when it was first analysed, its **Overview** shows "Movetrics measures this better now."

1. Choose **See what changes** to read what the update changes.
2. Choose **Update the result**. The file and your notes stay; only the numbers are worked out again.
3. Workspace owners and admins can choose **Update all older recordings** to update the rest of the workspace.

Compare a person's results over time only after you have updated the older ones. An update can change what a number means. For example, the peak force of a squat jump or drop jump is now the highest force before take-off; the landing force is a value of its own.

Related: [Import files](/apps/cloud-import-files/) · [What results can and cannot tell you](/results/what-results-can-and-cannot-tell-you/) · [A result does not look right](/troubleshooting/result-looks-implausible/) · [Why is my jump height lower than before?](/results/jump-height-lower-than-before/)
