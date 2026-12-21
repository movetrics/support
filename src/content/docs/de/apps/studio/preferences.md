---
title: "Preferences, Einstellung für Einstellung"
description: "Jede Einstellung im Tab Preferences von Studio: was sie bewirkt, ihr üblicher Wert und wann Sie sie ändern."
sidebar:
  order: 13
---

**Preferences** enthält die Einstellungen von Studio. Jede Änderung wirkt erst nach einem Neustart: Klicken Sie auf **Exit**, halten Sie die Platten leer und starten Sie Studio erneut.

[![Der Tab Preferences mit neun nummerierten Markierungen: Neustart-Hinweis, Sprache, OpenGL, serieller Port, USB, Filtereinstellungen, Funk- und Analogverbindungen, GUI-Optionen und About.](/img/studio/preferences.webp)](/img/studio/preferences.webp)

1. **WARNING**: „Changes to the settings below will require a restart of the program to take effect.“
2. **Language**
3. **OpenGL hardware support**
4. **Serial** › **Port**
5. **USB**
6. **Filter settings**
7. **WiFi**, **Bluetooth**, **Analogic**
8. **GUI**-Optionen
9. **About**: die installierte Studio-Version

## Sprache

Wählen Sie **English**, **Deutsch**, **Español de España**, **Français** oder **Italiano** und starten Sie Studio neu.

## Verbindungen

| Einstellung | Üblicher Wert | Bedeutung |
|---|---|---|
| **USB** › **Enable** | Angehakt, nicht änderbar | Studio spricht über USB-C mit dem FDT. |
| **Serial** › **Port** | Der Port des FDT, zum Beispiel COM3 | Der Windows-Port des verbundenen FDT. Er ist ausgefüllt, wenn das FDT verbunden ist; ohne FDT ist die Liste leer. |
| **WiFi** › **Enable** | Aus | Lassen Sie es aus, es sei denn, wir bitten Sie um eine Änderung. |
| **Bluetooth** › **Enable** | Aus | Lassen Sie es aus, es sei denn, wir bitten Sie um eine Änderung. |
| **Analogic** › **Enable** | Aus | Lassen Sie es aus, es sei denn, wir bitten Sie um eine Änderung. |
| **OpenGL hardware support** › **Enable** | Aus | Lässt Studio mit der Grafikkarte des Computers zeichnen. Lassen Sie es aus, es sei denn, wir bitten Sie um eine Änderung. |

## Filtereinstellungen

Jeder Test hat seine eigene Abtastrate und Grenzfrequenz.

| Test | Samples rate | Cutoff |
|---|---|---|
| CMJ, Drop Jump (DJ), Squat Jump (SJ), Gang, Aufstehen vom Stuhl (STS) | 1000 sps | 200 Hz |
| Balance | 2000 sps | 200 Hz |
| Free | 500 sps | 50 Hz |

Das sind die üblichen Werte.

- **Samples rate**: wie viele Werte Studio pro Sekunde aufzeichnet (sps). Auswahl: 250, 500, 1000 oder 2000 sps.
- **Cutoff**: die Grenzfrequenz des Tiefpassfilters. Signalanteile, die schneller sind als die Grenzfrequenz, werden geglättet. Auswahl: 10, 20, 30, 50, 100 oder 200 Hz.
- **Reset** (×): setzt die Zeile dieses Tests auf die üblichen Werte zurück.

Ändern Sie diese Werte nur, wenn Ihr Protokoll andere verlangt, und verwenden Sie für alle Untersuchungen, die Sie vergleichen möchten, dieselben Werte. Notieren Sie jede Änderung in den Notizen der Untersuchung.

## GUI-Optionen

| Option | Üblicher Wert | Funktion |
|---|---|---|
| **Enable tooltips** | An | Zeigt eine kurze Beschriftung, wenn Sie die Maus über eine Schaltfläche halten. |
| **Use decimal points instead of commas** | An | Zeigt Zahlen als 1.5 statt 1,5. |
| **Plot with lines instead of dots** | An | Zeichnet die Signale als Linien. |
| **Display subject window** | An | Öffnet bei jedem Test das Subject Display. [Das Fenster Subject Display](/de/apps/studio/subject-display/) |
| **3D view in subject window** | An | Zeigt die Platten im Subject Display. |

## About

**About** zeigt den Programmnamen, die installierte Version und NUR Engineering GmbH. Nennen Sie uns die Version, wenn Sie sich an den Support wenden. [Installierte Versionen finden](/de/apps/studio/find-installed-versions/)

Siehe auch: [Erste Schritte mit Movetrics Studio](/de/apps/studio/start-here/) · [Fragen und Antworten zu Studio](/de/apps/studio/faq/)
