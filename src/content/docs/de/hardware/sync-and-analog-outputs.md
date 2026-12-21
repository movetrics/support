---
title: "Sync und Analogausgänge"
description: "Die Platten zusammen mit Motion Capture, EMG, Kameras oder den Analogeingängen eines Labors verwenden."
sidebar:
  order: 15
---

Das FDT (Force Data Terminal) arbeitet auf drei Wegen mit anderen Laborgeräten zusammen:

- **Sync In und Sync Out:** ein gemeinsames Triggersignal, damit sich Aufnahmen zeitlich zuordnen lassen.
- **Analogausgänge:** die Kräfte als Spannungen in das Aufnahmesystem Ihres Labors.
- **Digitale Übertragung:** die Daten über USB an Forschungssoftware wie Lab Streaming Layer, Python oder MATLAB.

## Sync In und Sync Out

Die drei 3,5-mm-Buchsen auf der Vorderseite des FDT, beschriftet mit Sync Out, Sync In 1 und Sync In 2, legen die Platten auf dieselbe Triggerleitung wie Ihr Motion-Capture-, EMG- oder Kamerasystem.

- **Sync In** nimmt den Trigger Ihres Systems als Logiksignal von 0 bis 5 V (TTL) an.
- **Sync Out** gibt das Signal unmittelbar mit 3,3 V weiter, sodass eine Triggerleitung durch das FDT zum nächsten Gerät läuft.
- Ein TTL-Eingang erkennt 3,3 V als „High“. Ist der Eingang des nächsten Geräts nur für 5 V spezifiziert, setzen Sie einen Pegelwandler in das Kabel.
- Verwenden Sie geschirmte Kabel und schließen Sie nur Logiksignale von 0 bis 5 V an. Höhere Spannungen können das FDT beschädigen und sind nicht durch die Garantie abgedeckt.

Die Verkabelung für Delsys, Noraxon, Qualisys, Vicon und andere Systeme, Schritt für Schritt: [movetrics.com: Kraftmessplatten mit EMG und Motion Capture verbinden](https://movetrics.com/de/emg-motion-capture-verbinden/). Wie Sie die Aufnahmen in Ihrem eigenen Code abgleichen: [developers.movetrics.com: record with EMG and cameras](https://developers.movetrics.com/start/emg-and-cameras/).

## Analogausgänge

Eine DB-25-Buchse auf der Rückseite liefert 16 Ausgänge mit ±10 V für die Platten 1 und 2. Ihr System liest sie mit seinem eigenen Takt, neben seinen Kameras oder seinem EMG, wie bei jeder analogen Kraftmessplatte. 0 V bedeutet keine Last, so wie beim letzten Nullabgleich festgelegt; lassen Sie die Platten daher leer, während das FDT startet. Um eine Spannung in einen Messwert umzurechnen, multiplizieren Sie sie mit den Einheiten pro Volt aus dieser Tabelle.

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

- Die Ausgänge führen Werte **nur, während das FDT Daten überträgt**, also während die App, Studio oder Cloud aufnimmt oder Live-Daten anzeigt.
- Sie aktualisieren bis zu 500-mal pro Sekunde und Platte.
- Ein Wert jenseits des Vollausschlags bleibt am Ende des Bereichs stehen. Bei einem schweren Heben bleibt das analoge Fz bei 8.000 N pro Platte stehen, auch wenn die Platte mehr misst; verwenden Sie dafür die digitalen Daten.
- **Fy und Mx** (A3, A5, A11, A13) haben das umgekehrte Vorzeichen zu dem, was Movetrics Studio anzeigt.
- Die CoP-Ausgänge zeigen 0 V, solange Fz unter 30 N liegt, und sie bewegen sich in Schritten von 1 cm. Für einen Druckmittelpunkt (CoP) auf den Millimeter lassen Sie Ihre Software ihn aus den Kräften und Momenten berechnen, oder verwenden Sie die digitalen Daten.
- Bei der F1-3D S wird Mz berechnet, nicht gemessen.
- In Ruhe kann ein Ausgang einige zehn Millivolt neben 0 V liegen. Um das zu entfernen, zeichnen Sie einige Sekunden mit leeren Platten auf, während das FDT überträgt, und ziehen Sie den Mittelwert jedes Kanals ab.
- Schließen Sie Eingänge mit 10 kΩ oder mehr Eingangswiderstand an.

### Timing der Analogausgänge

Die Analogwerte kommen mit einer kurzen Verzögerung bei Ihrem System an. Bei gleichen Einstellungen ist sie in jeder Aufnahme gleich, Sie messen sie also nur einmal:

1. Schließen Sie einen Schalter an einen weiteren Eingang desselben Aufnahmesystems an. Tippen Sie zehnmal mit einem Stab auf eine Platte, der diesen Schalter im Moment des Kontakts schließt.
2. Messen Sie die Zeit vom Schaltersignal bis zum Beginn der Kraft. Das ist Ihre Verzögerung.
3. Tragen Sie sie als Versatz in Ihrer Auswertung ein, oder verschieben Sie die Kraftkanäle um diesen Wert. Er bleibt gültig, solange Abtastrate und Filtereinstellungen gleich bleiben.

Diese Prüfung machen wir bei der Einrichtung mit Ihnen. Brauchen Sie Millisekundengenauigkeit, bitten Sie uns, den Tiefpassfilter des FDT für die Analogausgänge abzuschalten, und filtern Sie die Daten danach in Ihrer Software mit einem phasenfreien Filter. Die Werte für jede Einstellung finden Sie unter [movetrics.com: Timing der Analogausgänge](https://movetrics.com/de/emg-motion-capture-verbinden/).

Die Pinbelegung des Steckers erhalten Sie auf Anfrage unter [support@movetrics.com](mailto:support@movetrics.com). Die vollständige technische Beschreibung finden Sie unter [developers.movetrics.com: analog outputs](https://developers.movetrics.com/reference/23-analog-outputs/).

## Digitale Übertragung an Forschungssoftware

Über USB-C sendet das FDT 2.000 Messwerte pro Sekunde und Platte bei einer oder zwei Platten und 1.000 bei drei oder mehr. Jeder Messwert trägt einen Zeitstempel aus der Uhr des FDT, die für alle Platten gleich ist. Verwenden Sie für Labortiming USB, nicht Bluetooth.

Für Lab Streaming Layer (LabRecorder), Python, MATLAB und Ähnliches siehe [developers.movetrics.com](https://developers.movetrics.com/).
