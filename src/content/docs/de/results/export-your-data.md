---
title: "Daten exportieren"
description: "Rohdaten und Ergebnisse aus der App, aus Studio und aus Cloud herausholen, als CSV, C3D, PDF und MP4."
sidebar:
  order: 6
---

Ihre Daten gehören Ihnen. Messen, die Kernberechnungen und der Export von Rohdaten brauchen nie ein Abonnement, und jede Aufnahme behält ihre Rohdaten. Die Tabelle zeigt, wie Sie aus jedem Programm exportieren; die Abschnitte darunter helfen Ihnen, ein Format zu wählen.

| Aus | Formate | So geht's |
|---|---|---|
| Movetrics Studio | CSV, C3D, PDF-Bericht | Wählen Sie in **View** eine oder mehrere Untersuchungen, klicken Sie auf **CSV** oder **C3D** und wählen Sie einen Ordner. Der PDF-Bericht hat eine eigene Speichern-Schaltfläche. Ein CSV-Export erzeugt mehrere Dateien: Bewahren Sie sie zusammen auf (siehe unten). [Exportieren, importieren und löschen in Studio](/de/apps/studio/export-import-delete/) |
| Movetrics-App | CSV, Diagramm als PNG, alles als ZIP | Öffnen Sie die Aufnahme, wählen Sie **Aufnahme teilen** und dann **Daten als CSV**, **Diagramm als Bild (PNG)** oder **Alles als ZIP**. Unter **Team** teilt **Als CSV teilen** die Tabelle. |
| Movetrics Cloud | Ergebnis als PDF, CSV mit jedem Kennwert, die Originaldatei, das Movetrics-Format, die C3D Ihres Kamerasystems mit den Platten | Öffnen Sie die Aufnahme, klicken Sie auf **Download** und wählen Sie **Result as PDF**, **Numbers as CSV**, **Original file** (genau wie hochgeladen), **Movetrics format** (das bereinigte Signal, Ereignisse und Ergebnisse, für andere Software) oder **With your camera's C3D**. [Platten in die C3D-Datei eines Kamerasystems einfügen](/de/results/combine-with-camera-c3d/) |
| Capture (Messen im Browser) | PDF-Bericht, Excel-Datei, CSV, Rohdaten als ZIP | Öffnen Sie die Aufnahme unter **Aufnahmen** und wählen Sie **Bericht (PDF)** oder **Herunterladen**. C3D: Senden Sie die Aufnahme an die Cloud und laden Sie sie dort herunter. [Mit Capture im Browser messen](/de/apps/cloud-live-capture/) |

<div class="mt-shots not-content">
<figure><a href="/img/app/share-recording_de.webp"><img src="/img/app/share-recording_de.webp" alt="Das Fenster Aufnahme teilen: Daten als CSV, Diagramm als Bild (PNG) und Alles als ZIP." width="618" height="1338" loading="lazy" /></a><figcaption>Movetrics-App (Android): Aufnahme teilen</figcaption></figure>
</div>

## Welches Format wofür

- **CSV** öffnet sich in Excel, Numbers, Google Sheets, Python, MATLAB und R. Es hat eine Spalte pro Kanal und eine Zeile pro Messwert, mit der Zeit. Aus Studio erhalten Sie eine `-channels.csv` mit den Werten, eine `-details.csv` mit den Angaben zur Untersuchung und in neueren Studio-Versionen eine `-configuration.csv` mit der Anordnung der Platten.
- **C3D** ist das Standardformat von Bewegungsanalyse-Software wie OpenSim und Visual3D. Wenn Sie zusätzlich Marker mit einem Kamerasystem aufnehmen, fügt Cloud Ihre Platten in dessen C3D ein. [Platten in die C3D-Datei eines Kamerasystems einfügen](/de/results/combine-with-camera-c3d/)
- **PDF** ist ein Bericht, den Sie mit einer Person teilen. [Berichte und Dateien sicher teilen](/de/results/export-pdf-safely/)
- **MP4** ist das Video, sofern Sie eines aufgenommen haben.

## Einheiten und Achsen

Kräfte in Newton (N), Momente in Newtonmetern (N·m), Druckmittelpunkt (CoP) in Metern ab der Plattenmitte, Zeit in Sekunden nach der eigenen Uhr des FDT (Force Data Terminal). Gingen unterwegs Daten verloren, behalten die Rohdaten die Lücke. Movetrics Cloud und Capture können eine sehr kurze Lücke für ein Ergebnis oder eine C3D-Datei überbrücken und weisen darauf hin. Details für Analysten: [Namen, Einheiten und Achsen](https://developers.movetrics.com/concepts/units-and-axes/).

## Excel, Python, MATLAB

Um eine Tabelle mit einem Klick zu aktualisieren oder mit den Daten in eigenen Skripten zu arbeiten, siehe [developers.movetrics.com](https://developers.movetrics.com/).
