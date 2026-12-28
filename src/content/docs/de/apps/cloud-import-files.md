---
title: "Dateien importieren"
description: "Aufnahmen aus Movetrics Studio, der App oder von Kraftmessplatten anderer Hersteller in Movetrics Cloud übernehmen."
sidebar:
  order: 13
---

Movetrics Cloud liest Aufnahmen von Movetrics und von den meisten anderen Kraftmessplatten:

- Texttabellen: CSV, TSV, TXT und andere Textexporte
- Excel: XLS und XLSX
- C3D

1. Öffnen Sie Movetrics Cloud und wählen Sie oben **Upload** (oder ziehen Sie die Dateien auf die Seite).
2. Wählen Sie eine oder mehrere Dateien aus.
3. Prüfen Sie, was Cloud erkannt hat: die Platten, die Kanäle, die Einheiten und die Abtastrate. Achsen und Vorzeichen legt Cloud anhand der Kräfte fest, wenn physikalisch nur eine Lesart passt, und fragt Sie nur, was die Datei nicht verrät. Wo möglich, empfiehlt Cloud die richtige Antwort; wählen Sie diese, sofern Sie es nicht besser wissen. Fragt Cloud nach der Krafteinheit, zeigt jede Option, was die stehende Person in dieser Einheit wiegen würde, zum Beispiel „Newtons (N), standing load 66 kg“; wählen Sie die Option mit dem tatsächlichen Gewicht der Person.
4. Ordnen Sie die Aufnahme einer Person und einem Test zu.

Cloud erkennt die Exporte der Kraftmessplatten-Software mehrerer anderer Hersteller und liest deren Platten, Seiten und Druckmittelpunkt. Auf dem Tab **Graphs** zeigen Dateien mit zwei Platten jeden Fuß, wenn die Datei angibt, welche Platte links und welche rechts war, und sonst **Plate 1** und **Plate 2**.

## Wenn eine Datei beschädigte Zeilen hat

Manche Exporte verschieben Zeichen über die Kommas hinweg, sodass einige Zeilen nicht mehr lesbar sind. Enthält die Datei eine eigene Summe (zum Beispiel eine Gesamtkraft neben der linken und rechten Spalte), setzt Cloud jede beschädigte Zeile nur dann wieder ein, wenn genau eine Lesart zu dieser Summe passt. Zeilen, die Cloud nicht prüfen kann, werden weggelassen, und der Tab **Graphs** sagt, wie viele Zeilen repariert wurden und warum Lücken bleiben.

Hat eine Datei eines anderen Herstellers nach einem früheren Import kein Ergebnis, Lücken oder keinen Druckmittelpunkt gezeigt, laden Sie sie erneut hoch: Cloud liest sie jetzt besser.

## Wenn eine Datei abgelehnt wird

- Manche Hersteller speichern in ihren Dateien rohe Sensorwerte, die nur ihre eigene Kalibrierungsdatei in Newton umrechnen kann. Cloud lehnt solche Dateien ab und nennt den Grund. Exportieren Sie die Datei stattdessen in Newton aus der Software des Herstellers.
- Wenn ein Format, das Sie brauchen, nicht erkannt wird, senden Sie uns eine Beispieldatei (ohne Namen) an [support@movetrics.com](mailto:support@movetrics.com).

## Aus Movetrics Studio

Ein CSV-Export aus Studio schreibt je Untersuchung mehrere Dateien, die alle mit demselben Namen beginnen. Laden Sie sie zusammen hoch, dann liest Cloud sie als eine Aufnahme:

1. Exportieren Sie die Untersuchung in Studio als CSV. [Aus Studio exportieren](/de/apps/studio/export-import-delete/#als-csv-exportieren)
2. Wählen Sie in Cloud **Upload** und markieren Sie **alle Dateien dieser Untersuchung** auf einmal: die `-channels.csv` und dazu die `-details.csv` sowie die `-configuration.csv`, falls Ihr Studio eine geschrieben hat.
3. Cloud fasst sie zu einer Aufnahme zusammen und stellt keine Fragen zur Einrichtung. Die Abtastrate liest Cloud aus den Dateien, die Anordnung der Platten aus der `-configuration.csv`.

- Es spielt keine Rolle, an welchen Anschlüssen des FDT die Platten hingen.
- Mit der `-configuration.csv` zeigt ein Paar F1-3D-S-Platten auf dem Tab **Graphs** jeden Fuß.
- Laden Sie eine `-details.csv` oder `-configuration.csv` allein hoch, weist Cloud Sie darauf hin, sie mit ihrer `-channels.csv` hochzuladen.
- Hat eine früher importierte Studio-Aufnahme Fragen zur Einrichtung gestellt oder zeigt sie nur eine Platte, laden Sie sie mit allen Dateien erneut hoch.

Auch der C3D-Export von Studio lässt sich importieren.

## Aus der Movetrics-App

In der Movetrics-App laden Sie Aufnahmen in Cloud hoch, wann Sie möchten.

Ist ein Sprung importiert, lesen Sie [Einen Sprung in Cloud prüfen und korrigieren](/de/apps/cloud-check-a-jump/).
