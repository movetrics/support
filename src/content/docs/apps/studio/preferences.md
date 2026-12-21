---
title: "Preferences, setting by setting"
description: "Every setting on Studio's Preferences tab: what it does, its usual value, and when to change it."
sidebar:
  order: 13
---

**Preferences** holds Studio's settings. Every change takes effect only after a restart: click **Exit**, keep the plates empty, and start Studio again.

[![The Preferences tab with nine numbered callouts: restart warning, language, OpenGL, serial port, USB, filter settings, wireless and analog connections, GUI options and About.](/img/studio/preferences.webp)](/img/studio/preferences.webp)

1. **Warning**: "Changes to the settings below will require a restart of the program to take effect."
2. **Language**
3. **OpenGL hardware support**
4. **Serial** › **Port**
5. **USB**
6. **Filter settings**
7. **WiFi**, **Bluetooth**, **Analogic**
8. **GUI** options
9. **About**: the installed Studio version

## Language

Choose **English**, **Deutsch**, **Español de España**, **Français** or **Italiano**, then restart Studio.

## Connections

| Setting | Usual value | What it is |
|---|---|---|
| **USB** › **Enable** | Ticked, cannot be changed | Studio talks to the FDT over USB-C. |
| **Serial** › **Port** | The FDT's port, for example COM3 | The Windows port of the connected FDT. It is filled in when the FDT is connected; the list is empty when it is not. |
| **WiFi** › **Enable** | Off | Leave it off unless we ask you to change it. |
| **Bluetooth** › **Enable** | Off | Leave it off unless we ask you to change it. |
| **Analogic** › **Enable** | Off | Leave it off unless we ask you to change it. |
| **OpenGL hardware support** › **Enable** | Off | Lets Studio draw with the computer's graphics card. Leave it off unless we ask you to change it. |

## Filter settings

Each test has its own sample rate and filter cutoff.

| Test | Samples rate | Cutoff |
|---|---|---|
| CMJ, drop jump (DJ), squat jump (SJ), gait, sit to stand (STS) | 1000 sps | 200 Hz |
| Balance | 2000 sps | 200 Hz |
| Free | 500 sps | 50 Hz |

These are the usual values.

- **Samples rate**: how many values Studio records per second (sps). Choices: 250, 500, 1000 or 2000 sps.
- **Cutoff**: the frequency of the low-pass filter. Signal faster than the cutoff is smoothed away. Choices: 10, 20, 30, 50, 100 or 200 Hz.
- **Reset** (×): puts that test's row back to its usual values.

Change these only when your protocol asks for a different value, and use the same values for every examination you want to compare. Note any change in the examination's notes.

## GUI options

| Option | Usual value | What it does |
|---|---|---|
| **Enable tooltips** | On | Shows a short label when you hold the mouse over a button. |
| **Use decimal points instead of commas** | On | Shows numbers as 1.5 instead of 1,5. |
| **Plot with lines instead of dots** | On | Draws the signals as lines. |
| **Display subject window** | On | Opens the Subject Display with every test. [The Subject Display window](/apps/studio/subject-display/) |
| **3D view in subject window** | On | Shows the plates in the Subject Display. |

## About

**About** shows the program name, the installed version and NUR Engineering GmbH. Give us the version when you contact support. [Find the installed versions](/apps/studio/find-installed-versions/)

Related: [Start here with Movetrics Studio](/apps/studio/start-here/) · [Studio questions and answers](/apps/studio/faq/)
