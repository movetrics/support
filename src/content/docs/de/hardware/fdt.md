---
title: "FDT (Force Data Terminal)"
description: "Vorder- und Rückseite des FDT: Leuchte, Schalter, Taste und Anschlüsse, und wofür sie jeweils da sind."
sidebar:
  order: 3
---

Das FDT (Force Data Terminal) ist das Gerät zwischen Ihren Kraftmessplatten und Ihrem Computer, Smartphone oder Tablet. Es verbindet und versorgt die Platten, liest sie alle mit einem gemeinsamen Takt aus und sendet die Daten weiter. Es ist 27 × 21 × 14 cm groß, wiegt 1,75 kg und läuft mit seinem Akku oder dem 12-V-Netzteil.

## Vorderseite

<img src="/img/fdt/fdt-front.jpg" alt="Vorderseite des FDT: oben links die Statusleuchte, oben rechts die Reset-Taste, in der Mitte der Anschluss Force Plate Input, unten drei Buchsen: Sync Out, Sync In 1 und Sync In 2." width="450" />

| Teil | Wofür es da ist |
|---|---|
| **Statusleuchte** (Status) | Leuchtet, solange das FDT eingeschaltet ist. Sonst zeigt sie nichts an. |
| **Reset-Taste** (oben rechts) | Startet das FDT neu. Einmaliges Drücken öffnet außerdem für zwei Minuten die Bluetooth-Kopplung für ein neues Smartphone oder Tablet. Drücken Sie sie nie während eines Tests: Das beendet die Aufnahme. [Bluetooth](/de/hardware/bluetooth/) |
| **Force Plate Input** | Das Plattenkabel zu Platte 1 (RJ45). Daten und Strom über ein geschirmtes Netzwerkkabel; mit 25 m getestet. |
| **Sync Out, Sync In 1, Sync In 2** | 3,5-mm-Buchsen für ein gemeinsames Triggersignal mit anderen Laborgeräten. Ein Sync In nimmt Logikpegel von 0 bis 5 V an (TTL); Sync Out gibt das Signal mit 3,3 V weiter. [Sync und Analogausgänge](/de/hardware/sync-and-analog-outputs/) |

## Rückseite

<img src="/img/fdt/fdt-back.jpg" alt="Rückseite des FDT: oben links der rote Ein/Aus-Schalter (Power), oben rechts der Anschluss Analog Out, links drei Anschlüsse mit den Aufschriften Wi-Fi, Service und PC / COM, unten rechts die Buchse Power Input (12 V) und ein QR-Code zu support.movetrics.com." width="450" />

| Teil | Wofür es da ist |
|---|---|
| **Ein/Aus-Schalter** (Power) | Ein Schalter mit zwei Stellungen, ein (I) und aus (O). |
| **Analog Out** (DB-25) | Analogausgänge, ±10 V, für Platte 1 und 2. [Sync und Analogausgänge](/de/hardware/sync-and-analog-outputs/) |
| **PC / COM** | Das USB-C-Kabel zu Ihrem Computer, Mac oder Android-Gerät: Daten, und Laden über das angeschlossene Gerät. |
| **Power Input** (12 V) | Das mitgelieferte 12-V-Netzteil, zum Laden und für lange Messungen. |
| **Wi-Fi** und **Service** | Für uns. Lassen Sie sie frei, außer wir bitten Sie darum. |
| **QR-Code** | Öffnet diese Support-Website. |

## Verbindungen

- **USB-C** zu Movetrics Studio unter Windows, zur Movetrics-App auf einem Mac, zu Movetrics Cloud in Chrome, Edge oder Brave oder zu einem Android-Gerät mit USB OTG.
- **Bluetooth LE** zur Movetrics-App auf einem Smartphone oder Tablet oder zu Movetrics Cloud in Chrome, Edge oder Brave auf einem Computer, immer nur ein Gerät.

**Nutzen Sie immer nur eine Verbindung.** Während ein Gerät aufnimmt, kann ein anderes die Datenübertragung nicht übernehmen. Schließen Sie die App auf dem Smartphone, bevor Sie am Computer aufnehmen, und umgekehrt.

## Gut zu wissen

- Das FDT liest alle Platten mit einem gemeinsamen Takt aus und versieht jeden Messwert mit einem Zeitstempel auf 0,1 ms genau, sodass die Signale von links und rechts exakt übereinanderliegen.
- Mit einer oder zwei Platten sendet das FDT 2.000 Messwerte pro Sekunde von jeder; mit drei oder mehr 1.000.
- Nach 5 Minuten ohne verbundene App, und wenn es nicht aufnimmt, geht das FDT in den Ruhezustand: Es schaltet die Platten ab, um seinen Akku zu schonen. Eine geöffnete, verbundene Movetrics-App hält es wach. Über USB-C weckt es ein Verbindungsaufbau aus Ihrer Software. Über Bluetooth, oder wenn es nicht antwortet, schalten Sie es mit leeren Platten aus und wieder ein.
- Firmware-Updates sind signiert und starten in einem Testmodus: Startet eine neue Version nicht richtig, kehrt das FDT von selbst zur vorherigen zurück. [Updates](/de/service/software-and-firmware-updates/)

Siehe auch: [Akku und Laden](/de/hardware/battery-and-charging/) · [Platten verbinden](/de/hardware/connect-plates-and-fdt/)
