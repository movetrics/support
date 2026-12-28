---
title: "Import files"
description: "Bring recordings from Movetrics Studio, the app, or force plates from other makers into Movetrics Cloud."
sidebar:
  order: 13
---

Movetrics Cloud reads recordings from Movetrics and from most other force plates:

- Text tables: CSV, TSV, TXT and other text exports
- Excel: XLS and XLSX
- C3D

1. Open Movetrics Cloud and choose **Upload** at the top (or drag files onto the page).
2. Pick one or more files.
3. Check what Cloud recognised: the plates, the channels, the units and the sampling rate. Cloud settles axes and signs from the forces when only one reading makes physical sense, and asks you only what the file cannot tell. It recommends the right answer where it can; choose that one unless you know better. If Cloud asks for the force unit, each option shows what the standing person would weigh in that unit, for example "Newtons (N), standing load 66 kg"; pick the one that gives the person's real weight.
4. Assign the recording to a person and a test.

Cloud recognises the exports of several other makers' force plate software and reads their plates, sides and centre of pressure. On the **Graphs** tab, two-plate files show each foot where the file says which plate was left and which was right, and **Plate 1** and **Plate 2** where it does not.

## If a file has damaged rows

Some exports move characters across the commas, so a few rows no longer read. Where the file carries its own total (for example a total force beside the left and right columns), Cloud puts each damaged row back only if exactly one reading matches that total. Rows it cannot check are left out, and the **Graphs** tab says how many were repaired and why any gaps remain.

If a file from another maker showed no result, gaps, or no pressure point after an earlier import, upload it again: Cloud now reads it better.

## If a file is refused

- Some makers' files store raw sensor counts that only their own calibration file can turn into newtons. Cloud refuses those and says why; export the file in newtons from the maker's software instead.
- Send us an example file at [support@movetrics.com](mailto:support@movetrics.com) (with names removed) if a format you need is not recognised.

## From Movetrics Studio

A Studio CSV export writes several files for each examination, all starting with the same name. Upload them together, and Cloud reads them as one recording:

1. In Studio, export the examination as CSV. [Export from Studio](/apps/studio/export-import-delete/#export-as-csv)
2. In Cloud, choose **Upload** and select **all files of that examination** at once: the `-channels.csv` and, next to it, the `-details.csv` and the `-configuration.csv` if your Studio wrote one.
3. Cloud groups them into one recording and asks no setup questions. It reads the sampling rate from the files and the plate layout from `-configuration.csv`.

- It does not matter which FDT ports the plates were connected to.
- With the `-configuration.csv`, a pair of F1-3D S plates shows each foot on the **Graphs** tab.
- If you upload a `-details.csv` or `-configuration.csv` on its own, Cloud says to upload it with its `-channels.csv`.
- If a Studio recording you imported earlier asked setup questions or shows only one plate, upload it again with all its files.

Studio's C3D export imports as well.

## From the Movetrics app

In the Movetrics app, upload recordings to Cloud when you choose.

Once a jump is imported, see [Check and correct a jump in Cloud](/apps/cloud-check-a-jump/).
