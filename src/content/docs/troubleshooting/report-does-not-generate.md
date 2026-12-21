---
title: "The report does not generate or open"
description: "What each report message means, how to try again from the saved examination, and when to contact us."
sidebar:
  order: 10
---

**Generate report** sends the selected examination to the Movetrics report service, so it needs the internet. Everything else in Studio works offline, and the examination stays saved whatever happens to the report. Never repeat a measurement because a report failed.

## Read the status bar first

After you click **Generate report**, Studio shows what happened in the status bar at the bottom left.

[![The View tab after Generate report: the Generate report button is marked 1 and the status bar message "Backend error: SSL handshake failed: The certificate has expired" is marked 2.](/img/studio/report-certificate-error.webp)](/img/studio/report-certificate-error.webp)

| Message | What it means | What to do |
|---|---|---|
| "Backend error: SSL handshake failed: The certificate has expired" | The report service's security certificate has expired. The problem is on our side, not on your computer. | Nothing on your computer needs fixing. [Contact support](/contact/) and try again once we confirm it is fixed. |
| Any other "Backend error" | Studio reached the report service, and the service returned an error. | Try once more. If it happens again, send support the exact text. |
| Nothing happens, or no **Report** opens | Studio did not reach the report service, most often because the computer is offline. | Check the internet connection and try once more. |

### The same message right after a test

If the status bar on **Measure** shows the same "Backend error" message right after a guided test, the examination is still saved. Click **View** to open it. [When the test ends](/apps/studio/measurement-wizard/#when-the-test-ends)

## Try again

1. Wait until the current attempt has ended. Do not start a test or close Studio meanwhile.
2. Check that the computer is online.
3. In **View**, click the examination once. **Generate report** is grey while several examinations are selected.
4. Click **Generate report** once and wait.
5. When **Report** opens, check that it belongs to the selected examination and save it with **Save the current report to a file**.

## Contact support if

- The same message returns after one more try.
- The report opens but does not match the selected examination.

Send the exact status bar message, the time, the exam type and the Studio version from **Preferences** › **About**. Cover the Subject's name in any screenshot.

![Home, Database, Measure, View and Preferences work offline. Only Generate report needs an internet connection. Without a connection the examination stays saved; try again later.](/img/diagrams/studio-offline.svg)

Related: [Generate and save a report](/results/generate-and-save-a-report/) · [Prepare a useful support request](/contact/prepare-a-support-request/)
