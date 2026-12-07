---
title: "Sync und Analogausgänge"
description: "Die Platten zusammen mit Motion Capture, EMG, Kameras oder den Analogeingängen eines Labors verwenden."
sidebar:
  order: 15
---

Das FDT (Force Data Terminal) bietet zwei Wege, mit anderen Laborgeräten zusammenzuarbeiten.

## Sync In und Sync Out

Drei 3,5-mm-Buchsen auf der Vorderseite des FDT, beschriftet mit Sync Out, Sync In 1 und Sync In 2; TTL-Logikpegel, 3,3 V High. Sie teilen einen Trigger mit dem Rest Ihres Labors, zum Beispiel Motion Capture, EMG oder einem Kamerasystem: Sync In nimmt einen Trigger von einem anderen System an, Sync Out gibt einen weiter. Wie Sie Aufnahmen aus mehreren Systemen zeitlich abgleichen, wird Schritt für Schritt unter [developers.movetrics.com: record with EMG and cameras](https://developers.movetrics.com/start/emg-and-cameras/) erklärt.

- Verwenden Sie geschirmte Kabel und schließen Sie nur Signale mit TTL-Pegel an. Höhere Spannungen können das FDT beschädigen und sind nicht durch die Garantie abgedeckt.
- Prüfen Sie den Triggerpegel des anderen Systems. Braucht es 5 V, fragen Sie uns vorher.

## Analogausgänge

Eine DB-25-Buchse mit 16 Ausgängen, ±10 V, für die Kraftmessplatten 1 und 2. 0 V entspricht keiner Last; um den Wert zu erhalten, multiplizieren Sie die Spannung mit den Einheiten pro Volt.

| Platte 1 | Platte 2 | Signal | Vollausschlag bei ±10 V | Einheiten pro Volt |
|---|---|---|---|---|
| A1 | A9 | Fz | ±8.000 N | 800 N |
| A2 | A10 | Fx | ±2.000 N | 200 N |
| A3 | A11 | Fy | ±2.000 N | 200 N |
| A4 | A12 | Mz | ±720 N·m | 72 N·m |
| A5 | A13 | Mx | ±720 N·m | 72 N·m |
| A6 | A14 | My | ±720 N·m | 72 N·m |
| A7 | A15 | CoP x | ±15 cm | 1,5 cm |
| A8 | A16 | CoP y | ±30 cm | 3 cm |

Gut zu wissen, bevor Sie sie aufzeichnen:

- Die Ausgänge führen Werte **nur, während das FDT Daten überträgt**, also während eine App, Studio oder Cloud aufnimmt oder Live-Daten anzeigt.
- Sie aktualisieren bis zu 500-mal pro Sekunde und Platte, und ein Wert jenseits des Vollausschlags bleibt am Ende des Bereichs stehen. Bei einem schweren Heben bleibt Fz am Analogausgang bei 8.000 N pro Platte stehen, auch wenn die Platte mehr misst; verwenden Sie dafür die digitalen Daten.
- **Fy und Mx** (A3, A5, A11, A13) haben das umgekehrte Vorzeichen zu dem, was Movetrics Studio anzeigt.
- Die CoP-Ausgänge zeigen 0 V, solange Fz unter 30 N liegt, und sie bewegen sich in Schritten von 1 cm. Für einen feiner aufgelösten Druckmittelpunkt (CoP) verwenden Sie die digitalen Daten.
- Jedes FDT kann in Ruhe einige zehn Millivolt neben null liegen. Zeichnen Sie einige Sekunden mit leeren Platten und übertragendem FDT auf und ziehen Sie den Mittelwert jedes Kanals ab.
- Schließen Sie Eingänge mit 10 kΩ oder mehr Eingangswiderstand an.
- Für ein Timing auf die Millisekunde verwenden Sie den digitalen Datenstrom mit Sync In, nicht die Analogausgänge: Die Analogwerte kommen etwas nach der Kraft heraus.

Die Pinbelegung des Steckers erhalten Sie auf Anfrage unter [support@movetrics.com](mailto:support@movetrics.com). Die vollständige technische Beschreibung finden Sie unter [developers.movetrics.com: analog outputs](https://developers.movetrics.com/reference/23-analog-outputs/).

## Digitale Übertragung an Forschungssoftware

Für Lab Streaming Layer (LabRecorder), Python, MATLAB und Ähnliches siehe [developers.movetrics.com](https://developers.movetrics.com/).
