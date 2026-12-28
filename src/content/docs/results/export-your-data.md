---
title: "Export your data"
description: "Get your raw data and results out of the app, Studio and Cloud, in CSV, C3D, PDF and MP4."
sidebar:
  order: 6
---

Your data is yours. Measuring, the core calculations and exporting raw data never need a subscription, and every recording keeps its raw data. The table shows how to export from each program; the sections below help you choose a format.

| From | Formats | How |
|---|---|---|
| Movetrics Studio | CSV, C3D, PDF report | In **View**, select one or more examinations, click the **CSV** or **C3D** button and pick a folder. The PDF report has its own save button. A CSV export makes several files: keep them together (see below). [Export, import and delete in Studio](/apps/studio/export-import-delete/) |
| Movetrics app | CSV, chart as PNG, everything as ZIP | Open the recording, choose **Share recording**, then **Data as CSV**, **Chart as image (PNG)** or **Everything as ZIP**. In **Team**, **Share as CSV** shares the table. |
| Movetrics Cloud | PDF result, CSV of every measure, the original file, the Movetrics format, your camera system's C3D with the plates added | Open the recording, click **Download** and choose **Result as PDF**, **Numbers as CSV**, **Original file** (exactly as uploaded), **Movetrics format** (the clean signal, events and results, for other software) or **With your camera's C3D**. [Add your plates to a camera system's C3D](/results/combine-with-camera-c3d/) |
| Capture (measuring in the browser) | PDF report, Excel workbook, CSV, raw data as ZIP | Open the recording under **Recordings**, then choose **Report (PDF)** or **Download**. C3D: send the recording to Cloud and download it there. [Measure in the browser with Capture](/apps/cloud-live-capture/) |

<div class="mt-shots not-content">
<figure><a href="/img/app/share-recording_en.webp"><img src="/img/app/share-recording_en.webp" alt="The Share recording sheet: Data as CSV, Chart as image (PNG) and Everything as ZIP." width="618" height="1338" loading="lazy" /></a><figcaption>Movetrics app (Android): Share recording</figcaption></figure>
</div>

## Which format for what

- **CSV** opens in Excel, Numbers, Google Sheets, Python, MATLAB and R. It has one column per channel and one row per sample, with the time. From Studio you get a `-channels.csv` with the values, a `-details.csv` with the examination details and, in newer Studio versions, a `-configuration.csv` with the plate layout.
- **C3D** is the standard file of motion-analysis software such as OpenSim and Visual3D. If you also record markers with a camera system, Cloud can put your plates into that system's C3D. [Add your plates to a camera system's C3D](/results/combine-with-camera-c3d/)
- **PDF** is a report to share with a person. [Share reports and files safely](/results/export-pdf-safely/)
- **MP4** is the video, where you recorded one.

## Units and axes

Forces are in newtons (N), moments in newton-metres (N·m), centre of pressure in metres from the plate centre and time in seconds from the FDT's own clock. If data were lost on the way, the raw data keep the gap. Movetrics Cloud and Capture may bridge a very short gap for a result or a C3D file, and say so. Details for analysts: [Names, units and axes](https://developers.movetrics.com/concepts/units-and-axes/).

## Excel, Python, MATLAB

To refresh a spreadsheet with one click, or to work with the data in your own scripts, see [developers.movetrics.com](https://developers.movetrics.com/).
