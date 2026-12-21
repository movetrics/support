---
title: "Untersuchungen exportieren, importieren und löschen"
description: "Untersuchungen als CSV oder C3D speichern, genau wissen, welche Dateien entstehen, mehrere auf einmal exportieren, eine Studio-CSV importieren und eine Untersuchung löschen."
sidebar:
  order: 12
---

Sie exportieren, importieren und löschen Untersuchungen unter **View**, mit den Schaltflächen in der Werkzeugleiste neben der Liste **Exams**.

[![Die Werkzeugleiste neben der Liste Exams, nummeriert von 1 bis 5: löschen, CSV-Export, C3D-Export, importieren und Notizen speichern.](/img/studio/view-exam-toolbar.webp)](/img/studio/view-exam-toolbar.webp)

1. **Delete**
2. **Export** (CSV)
3. **Export to C3D**
4. **Import Exam**
5. **Save Notes**

## Als CSV exportieren

1. Klicken Sie unter **View** in **Exams** auf die Untersuchung.
2. Klicken Sie auf **Export** (2), die Schaltfläche mit der Aufschrift CSV.
3. **Select Export Folder** öffnet sich und beginnt immer in Ihrem Windows-Benutzerordner. Gehen Sie in den Ordner, in dem Sie Exporte ablegen, und klicken Sie auf **Select Folder**.
4. Studio bestätigt „Successfully exported 1 exam(s) to:“ und nennt den Ordner.

Ein CSV-Export erzeugt je Untersuchung diese Dateien:

| Datei | Inhalt |
|---|---|
| `…-channels.csv` | Die Messwerte über die Zeit: eine Zeile je Messpunkt. |
| `…-details.csv` | Die Angaben zur Untersuchung, wie unter **Exam Details** in **View**. |
| `…-configuration.csv` | Die Platten: welche Platten, wo sie standen und in welche Richtung sie zeigten. Neuere Studio-Versionen schreiben sie; ältere schreiben nur die ersten beiden Dateien. |

Alle Namen beginnen mit Datum und Uhrzeit der Untersuchung, dann folgt der Name des Probanden, zum Beispiel `2026-12-05_00_42_00_000_-_A-07_Demo-channels.csv`. Mit Kürzeln statt Namen für Probanden bleiben Namen aus Ihren Dateinamen heraus.

[![Drei exportierte Dateien in einem Ordner: eine C3D-Datei und zwei CSV-Dateien, die auf -channels.csv und -details.csv enden.](/img/studio/export-files.webp)](/img/studio/export-files.webp)

CSV-Dateien öffnen sich in Excel, Python, MATLAB und R. Einheiten und Achsen: [Daten exportieren](/de/results/export-your-data/)

## Als C3D exportieren

1. Klicken Sie in **Exams** auf die Untersuchung.
2. Klicken Sie auf **Export to C3D** (3).
3. Wählen Sie den Ordner und klicken Sie auf **Select Folder**.

Sie erhalten eine `.c3d`-Datei mit demselben Namen, für Bewegungsanalyse-Software.

## Mehrere Untersuchungen auf einmal exportieren

[![Der Tab View mit zwei ausgewählten Untersuchungen in der Liste, markierten Schaltflächen CSV und C3D, leerem Exam Details und grauem Generate report.](/img/studio/view-multiselect.webp)](/img/studio/view-multiselect.webp)

1. Halten Sie Strg gedrückt und klicken Sie auf jede gewünschte Untersuchung (1).
2. Klicken Sie auf **Export** oder **Export to C3D** (2).
3. Wählen Sie den Ordner. Studio bestätigt, wie viele Untersuchungen es exportiert hat.

Solange mehrere Untersuchungen ausgewählt sind, bleibt **Exam Details** leer (3) und **Generate report** grau (4). Klicken Sie auf eine Untersuchung, um ihre Angaben wieder zu sehen.

## Eine Untersuchung importieren

1. Klicken Sie auf **Import Exam** (4).
2. **Select CSV Exam File to Import** öffnet sich. Es listet nur Dateien, die auf `-channels.csv` enden, also die Dateien eines CSV-Exports von Studio.
3. Wählen Sie die Datei und klicken Sie auf **Open**.

Bewahren Sie alle Dateien eines Exports zusammen in einem Ordner auf. Um eine Untersuchung in Movetrics Cloud zu übernehmen, laden Sie alle ihre Dateien auf einmal hoch. [Dateien in Cloud importieren](/de/apps/cloud-import-files/#aus-movetrics-studio)

## Untersuchung löschen

1. Exportieren Sie die Untersuchung vorher, wenn Sie sie später brauchen.
2. Klicken Sie in **Exams** auf die Untersuchung.
3. Klicken Sie auf **Delete** (1).

Löschen Sie nur Untersuchungen, die Sie sicher nicht brauchen, zum Beispiel einen versehentlich aufgenommenen Versuch. Halten Sie sich an die Regeln Ihrer Organisation zum Aufbewahren und Löschen. [Ihre Daten löschen](/de/results/delete-your-data/)

## Exporte sicher aufbewahren

Exportierte Dateien enthalten Messdaten und den Namen oder das Kürzel des Probanden. Legen Sie sie dort ab, wo Ihre Organisation solche Daten aufbewahrt, und geben Sie sie nur weiter, wie es ihre Regeln erlauben. [Berichte und Dateien sicher weitergeben](/de/results/export-pdf-safely/)

Siehe auch: [Daten exportieren](/de/results/export-your-data/) · [Untersuchung unter View prüfen](/de/apps/studio/review-and-annotate/)
