---
title: "Understand the report layout, tables and graphs"
description: "Read a Movetrics report in a consistent order and detect internal mismatches before using its contents."
sidebar:
  order: 4
---

Read a Movetrics report in a consistent order and detect internal mismatches before using its contents.

## Applies to

Report sections vary by examination and customer build. This guide explains how to review the report, not how to calculate or validate each metric.

![Report review moving from examination details to tables, graphs, and AI-assisted text](/img/old/movetrics-support-v2-report-layout-daa6011dd77f.webp)

Report review order

![Generated report shown in the Report tab](/img/old/movetrics-support-v2-studio-report-view-0232c07d4f92.webp)

Report tab overview

![Sanitized report pages showing examination context, tables, graphs, and report sections](/img/old/movetrics-support-v2-studio-report-details-d2bd25adedc5.webp)

Report content details

## Before you begin

- Open the saved examination in **View** and the matching report in **Report**.
- Have the examiner notes and test conditions available.
- Confirm the recorded trial passed the quality review.

## Steps

1. Start with the examination details. Confirm the Subject, protocol, date and time, and other displayed context match the saved trial.
2. Read the metrics table row by row. For each value, check its name, unit, and whether it belongs to the selected protocol.
3. Treat each platform label according to the selected configuration; do not assume a fixed left/right assignment.
4. Review each graph title, axis label, unit, legend, and visible event order.
5. Compare table values and descriptions with the visible shape and timing of the saved trace where this is possible.
6. Read displayed ranges or colours only as software-provided comparison displays. Do not treat them as established reference populations or decision limits unless separate approved documentation defines them.
7. Read the AI-assisted text last, after reviewing the measured content.
8. Remove or reject any statement that conflicts with the table, graph, protocol, notes, or observed task.
9. Record any inconsistency and stop use of the affected report until it is resolved.

## You should now see

The report identity, table, graphs, and text describe the same examination without an unexplained conflict.

## Stop or repeat when

- A value lacks a clear name or unit.
- Platform assignment, event order, graph, table, or description conflicts with the saved examination.
- A displayed comparison is presented more strongly than its approved documentation supports.

## If it does not work

Return to **View** and compare the original examination. Do not repair the PDF manually or choose the most convenient of two conflicting values. Preserve both the examination and report for review.

## Related guides

- [AI-Assisted text: mandatory review and limitations](/results/ai-text-review/)
- [What Movetrics results can and cannot tell you](/results/what-results-can-and-cannot-tell-you/)
