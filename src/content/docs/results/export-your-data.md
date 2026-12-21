---
title: "Export your data"
description: "Get your raw data and results out of the app, Studio and Cloud, in CSV, C3D, PDF and MP4."
sidebar:
  order: 6
---

Your data is yours. Measuring, core calculations and exporting raw data never need a subscription, and every recording keeps its raw data.

| From | Formats | How |
|---|---|---|
| Movetrics Studio | CSV, C3D, PDF report | In **View**, select one or more examinations and click the **CSV** or **C3D** button; files go to the folder you pick. A CSV export creates a `-channels.csv` with the values, a `-details.csv` with the examination details and, in newer Studio versions, a `-configuration.csv` with the plate layout. Keep them together. The report has its own save button. [Export, import and delete in Studio](/apps/studio/export-import-delete/) |
| The Movetrics app | CSV, chart as PNG, everything as ZIP | Open the recording, choose **Share recording**, then **Data as CSV**, **Chart as image (PNG)** or **Everything as ZIP**. In **Team**, **Share as CSV** shares the table. |
| Movetrics Cloud | PDF result, CSV of every measure, the original file, the Movetrics format, your camera system's C3D with the plates added | Open the recording, click **Download** and choose **Result as PDF**, **Numbers as CSV**, **Original file** (exactly as uploaded), **Movetrics format** (the clean signal, events and results, for other software) or **With your camera's C3D**. [Add your plates to a camera system's C3D](/results/combine-with-camera-c3d/) |

## Which format for what

- **CSV** opens in Excel, Numbers, Google Sheets, Python, MATLAB and R. One column per channel, one row per sample, with the time.
- **C3D** is the standard file of motion-analysis software such as OpenSim and Visual3D. If you also record markers with a camera system, Cloud can put your plates into that system's C3D. [Add your plates to a camera system's C3D](/results/combine-with-camera-c3d/)
- **PDF** is a report to share with a person. [Share reports and files safely](/results/export-pdf-safely/)
- **MP4** is the video, where you recorded one.

## Units and axes

Forces in newtons (N), moments in newton-metres (N·m), centre of pressure in metres from the plate centre, time in seconds from the FDT's own clock. A gap in the stream is kept visible, never filled in. Details for analysts: [Names, units and axes](https://developers.movetrics.com/concepts/units-and-axes/).

## Excel, Python, MATLAB

For spreadsheets refreshed with one click, or for scripts, see [developers.movetrics.com](https://developers.movetrics.com/).
