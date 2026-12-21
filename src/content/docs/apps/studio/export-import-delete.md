---
title: "Export, import and delete examinations"
description: "Save examinations as CSV or C3D files, know exactly which files you get, export several at once, import a Studio CSV, and delete an examination."
sidebar:
  order: 12
---

You export, import and delete examinations in **View**, with the buttons in the toolbar next to the **Exams** list.

[![The toolbar next to the Exams list, numbered 1 to 5: delete, CSV export, C3D export, import and save notes.](/img/studio/view-exam-toolbar.webp)](/img/studio/view-exam-toolbar.webp)

1. **Delete**
2. **Export** (CSV)
3. **Export to C3D**
4. **Import Exam**
5. **Save Notes**

## Export as CSV

1. In **View**, click the examination in **Exams**.
2. Click **Export** (2), the button marked CSV.
3. **Select Export Folder** opens, always starting in your Windows user folder. Go to the folder where you keep exports and click **Select Folder**.
4. Studio confirms "Successfully exported 1 exam(s) to:" followed by the folder.

A CSV export creates these files for each examination:

| File | Contains |
|---|---|
| `…-channels.csv` | The measured values over time: one row per sample. |
| `…-details.csv` | The examination details, as shown under **Exam Details** in **View**. |
| `…-configuration.csv` | The plates: which plates, where they stood and which way they faced. Newer Studio versions write it; older ones write only the first two files. |

All names start with the examination's date and time, then the Subject's name, for example `2026-12-05_00_42_00_000_-_A-07_Demo-channels.csv`. Using codes instead of names for Subjects keeps names out of your file names.

[![Three exported files in a folder: one C3D file and two CSV files, ending in -channels.csv and -details.csv.](/img/studio/export-files.webp)](/img/studio/export-files.webp)

CSV files open in Excel, Python, MATLAB and R. Units and axes: [Export your data](/results/export-your-data/#units-and-axes)

## Export as C3D

1. Click the examination in **Exams**.
2. Click **Export to C3D** (3).
3. Choose the folder and click **Select Folder**.

You get one `.c3d` file with the same name, for motion-analysis software.

## Export several examinations at once

[![The View tab with two examinations selected in the list, the CSV and C3D buttons marked, Exam Details empty and Generate report grey.](/img/studio/view-multiselect.webp)](/img/studio/view-multiselect.webp)

1. Hold Ctrl and click each examination you want (1).
2. Click **Export** or **Export to C3D** (2).
3. Choose the folder. Studio confirms how many examinations it exported.

While several examinations are selected, **Exam Details** stays empty (3) and **Generate report** is grey (4). Click one examination to see its details again.

## Import an examination

1. Click **Import Exam** (4).
2. **Select CSV Exam File to Import** opens. It lists only files ending in `-channels.csv`, the files a Studio CSV export creates.
3. Select the file and click **Open**.

Keep all files of an export together in one folder. To bring an examination into Movetrics Cloud, upload all its files at once. [Import files into Cloud](/apps/cloud-import-files/#from-movetrics-studio)

## Delete an examination

1. Export the examination first if you need it later.
2. Click the examination in **Exams**.
3. Click **Delete** (1).

Delete only examinations you are sure you do not need, for example a trial recorded by mistake. Follow your organisation's rules for keeping and deleting records. [Delete your data](/results/delete-your-data/)

## Keep exports safe

Exported files contain measured data and the Subject's name or code. Store them where your organisation keeps such data, and share them only as its rules allow. [Share reports and files safely](/results/export-pdf-safely/)

Related: [Export your data](/results/export-your-data/) · [Review an examination in View](/apps/studio/review-and-annotate/)
