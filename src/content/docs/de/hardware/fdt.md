---
title: "FDT (Force Data Terminal)"
description: "Die Anschlüsse, Tasten und Verbindungen des FDT, und wofür sie jeweils da sind."
sidebar:
  order: 3
---

Das FDT (Force Data Terminal) verbindet Ihre Kraftmessplatten, versorgt sie mit Strom, stellt alle Messwerte auf einen gemeinsamen Takt und sendet die Daten an Ihren Computer, Ihr Telefon oder Tablet. Es ist 27 × 21 × 14 cm groß, wiegt 1,75 kg und läuft mit seinem Akku oder dem 12-V-Netzteil.

## Anschlüsse, Schalter und Taste

| Teil | Wofür es da ist |
|---|---|
| **Ein/Aus-Schalter** | Ein Schalter mit zwei Stellungen, ein und aus. |
| **RJ45 (Platten)** | Das Plattenkabel. Ein Anschluss für alle Platten: Daten und Strom über ein geschirmtes Kabel, bis 25 m. |
| **USB-C** | Ihr Computer, Mac oder Android-Gerät: Daten, und Laden über das angeschlossene Gerät. |
| **12-V-Buchse** | Das mitgelieferte 12-V-Netzteil, zum Laden und für lange Messungen. |
| **Reset-Taste** | Startet das FDT neu. Einmaliges Drücken öffnet außerdem für zwei Minuten die Bluetooth-Kopplung für ein neues Telefon oder Tablet. [Bluetooth](/de/hardware/bluetooth/) |
| **Sync In, Sync Out** | 3,5-mm-Buchsen für einen gemeinsamen Trigger mit anderen Laborgeräten (TTL, 3,3 V). [Sync und Analogausgänge](/de/hardware/sync-and-analog-outputs/) |
| **Analogausgang (DB-25)** | 16 Analogausgänge, ±10 V, für Platte 1 und 2. [Sync und Analogausgänge](/de/hardware/sync-and-analog-outputs/) |
| **Micro-USB** | Ein Serviceanschluss für uns. Lassen Sie ihn frei. |

## Verbindungen

- **USB-C** zu Movetrics Studio unter Windows, zur Movetrics-App auf einem Mac, zu Movetrics Cloud in Chrome, Edge oder Firefox oder zu einem Android-Gerät mit USB OTG.
- **Bluetooth LE** zur Movetrics-App auf einem Telefon oder Tablet, immer nur ein Gerät.

**Nutzen Sie immer nur eine Verbindung.** Während ein Gerät aufnimmt, kann ein anderes die Datenübertragung nicht übernehmen. Schließen Sie die App auf dem Telefon, bevor Sie am Computer aufnehmen, und umgekehrt.

## Gut zu wissen

- Das FDT erfasst alle Platten mit einem gemeinsamen Takt, mit Zeitstempeln in Schritten von 0,1 ms, sodass links und rechts exakt übereinanderliegen.
- Mit einer oder zwei Platten überträgt das FDT 2.000 Messwerte pro Sekunde und Platte; mit drei oder mehr 1.000.
- Nach 5 Minuten ohne verbundene App, und wenn es nicht aufnimmt, geht das FDT in den Ruhezustand: Es schaltet die Platten ab, um seinen Akku zu schonen. Eine geöffnete, verbundene Movetrics-App hält es wach. Über USB-C weckt es ein Verbindungsaufbau aus Ihrer Software. Über Bluetooth, oder wenn es nicht antwortet, schalten Sie es mit leeren Platten aus und wieder ein.
- Firmware-Updates sind signiert und starten in einem Testmodus: Startet eine neue Version nicht richtig, kehrt das FDT von selbst zur vorherigen zurück. [Updates](/de/service/software-and-firmware-updates/)

Siehe auch: [Akku und Laden](/de/hardware/battery-and-charging/) · [Platten verbinden](/de/hardware/connect-plates-and-fdt/)
