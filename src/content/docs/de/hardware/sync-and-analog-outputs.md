---
title: "Sync und Analogausgänge"
description: "Die Platten zusammen mit Motion Capture, EMG, Kameras oder den Analogeingängen eines Labors verwenden."
sidebar:
  order: 15
---

Das FDT (Force Data Terminal) bietet zwei Wege, mit anderen Laborgeräten zusammenzuarbeiten.

## Sync In und Sync Out

Drei 3,5-mm-Buchsen auf der Vorderseite des FDT, beschriftet mit Sync Out, Sync In 1 und Sync In 2. Sie bringen die Platten auf dieselbe Triggerleitung wie den Rest Ihres Labors, zum Beispiel Motion Capture, EMG oder ein Kamerasystem.

- **Sync In** nimmt den Trigger Ihres Systems als Logiksignal von 0 bis 5 V (TTL) an.
- **Sync Out** gibt diesen Pegel unmittelbar mit 3,3 V weiter, so wie er ankommt. Eine Triggerleitung läuft durch das FDT zum nächsten Gerät.
- 3,3 V ist ein gültiger High-Pegel für TTL-Eingänge. Ist der Eingang des nächsten Geräts nur für 5 V spezifiziert, setzen Sie einen Pegelwandler in das Kabel.
- Verwenden Sie geschirmte Kabel und schließen Sie nur Logiksignale von 0 bis 5 V an. Höhere Spannungen können das FDT beschädigen und sind nicht durch die Garantie abgedeckt.

Die Verkabelung für Delsys, Noraxon, Qualisys, Vicon und andere Systeme, Schritt für Schritt: [movetrics.com: Kraftmessplatten mit EMG und Motion Capture verbinden](https://movetrics.com/de/emg-motion-capture-verbinden/). Wie Sie die Aufnahmen in Ihrem eigenen Code abgleichen: [developers.movetrics.com: record with EMG and cameras](https://developers.movetrics.com/start/emg-and-cameras/).

## Analogausgänge

Eine DB-25-Buchse mit 16 Ausgängen, ±10 V, für die Kraftmessplatten 1 und 2. Ihr System tastet sie mit seinem eigenen Takt ab, neben seinen Kameras oder seinem EMG, wie bei jeder analogen Kraftmessplatte. 0 V ist der Nullpunkt, der beim Einschalten oder beim Nullen gesetzt wird; lassen Sie die Platten daher leer, während das FDT startet. Um den Wert zu erhalten, multiplizieren Sie die Spannung mit den Einheiten pro Volt.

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
- Die CoP-Ausgänge zeigen 0 V, solange Fz unter 30 N liegt, und sie bewegen sich in Schritten von 1 cm. Für einen Druckmittelpunkt (CoP) auf den Millimeter lassen Sie Ihre Software ihn aus den Kräften und Momenten berechnen, oder verwenden Sie die digitalen Daten.
- Bei der F1-3D S wird Mz berechnet, nicht gemessen.
- Jedes FDT kann in Ruhe einige zehn Millivolt neben null liegen. Zeichnen Sie einige Sekunden mit leeren Platten und übertragendem FDT auf und ziehen Sie den Mittelwert jedes Kanals ab.
- Schließen Sie Eingänge mit 10 kΩ oder mehr Eingangswiderstand an.

### Timing der Analogausgänge

Die Analogwerte erreichen Ihr System mit einer kurzen Verzögerung, die bei gleichen Einstellungen in jeder Aufnahme gleich ist. Entfernen Sie sie einmal:

1. Tippen Sie zehnmal mit einem Stab auf eine Platte, der einen Schalter schließt; der Schalter ist an einen Eingang desselben Aufnahmesystems angeschlossen.
2. Lesen Sie die Zeit von der Schalterflanke bis zum Kraftanstieg ab. Das ist Ihre Verzögerung.
3. Tragen Sie sie als Versatz in Ihrer Auswertung ein, oder verschieben Sie die Kraftkanäle um diesen Wert. Er gilt für jede Aufnahme, solange Übertragungsrate und Filter gleich bleiben.

Diese Prüfung machen wir bei der Einrichtung mit Ihnen. Für Arbeit auf die Millisekunde bitten Sie uns, die Analogausgänge ohne den Tiefpassfilter des FDT einzustellen, und filtern Sie danach in Ihrer eigenen Software mit einem phasenfreien Filter. Das FDT sendet außerdem den Pegel von Sync In mit den Analogwerten jedes Frames, sodass eine Triggerflanke denselben Weg nimmt wie die Kräfte und sich die Verzögerung aufhebt. Die Werte für jede Einstellung finden Sie unter [movetrics.com: Timing der Analogausgänge](https://movetrics.com/de/emg-motion-capture-verbinden/).

Die Pinbelegung des Steckers erhalten Sie auf Anfrage unter [support@movetrics.com](mailto:support@movetrics.com). Die vollständige technische Beschreibung finden Sie unter [developers.movetrics.com: analog outputs](https://developers.movetrics.com/reference/23-analog-outputs/).

## Digitale Übertragung an Forschungssoftware

Über USB-C überträgt das FDT 2.000 Messwerte pro Sekunde und Platte bei einer oder zwei Platten, und 1.000 bei drei oder mehr. Jeder Messwert trägt den Zeitstempel des FDT, eine Uhr für alle Platten. Verwenden Sie für Labortiming USB, nicht Bluetooth.

Für Lab Streaming Layer (LabRecorder), Python, MATLAB und Ähnliches siehe [developers.movetrics.com](https://developers.movetrics.com/).
