---
title: "Plattenkonfiguration wählen und prüfen"
description: "Den Konfigurationseditor öffnen, jeden Teil davon lesen, die Anordnung mit dem Boden abgleichen, eine Konfiguration verknüpfen und die Anordnung aus dem FDT importieren."
sidebar:
  order: 6
---

Die Plattenkonfiguration sagt Studio, wie viele Kraftmessplatten Sie nutzen, wo jede liegt und in welche Richtung sie zeigt. Plattennummern haben kein festes Links oder Rechts: Die Konfiguration entscheidet. Jedes Projekt ist mit einer Konfiguration verknüpft.

## Den Konfigurationseditor öffnen

1. Öffnen Sie **Database** und klicken Sie auf das Projekt.
2. Klicken Sie auf **Edit** neben **Configuration**. Der Editor öffnet sich rechts.

[![Der Konfigurationseditor mit 11 nummerierten Markierungen: Konfigurationsliste, Kettensymbol, Konfigurations-Werkzeugleiste, Anordnungs-Werkzeugleiste, Konfigurationsname, Bodenraster, ausgewählte Platte, Platform Info, Channels, Calibrate und Floor side.](/img/studio/configuration-editor.webp)](/img/studio/configuration-editor.webp)

1. **Configurations**: alle gespeicherten Anordnungen.
2. **Kettensymbol**: markiert die Konfiguration, die mit dem aktuellen Projekt verknüpft ist.
3. **Konfigurations-Werkzeugleiste**: anlegen, speichern, klonen, verknüpfen, Verknüpfung lösen, löschen, schließen (siehe Tabelle unten).
4. **Anordnungs-Werkzeugleiste**: Werkzeuge zum Platzieren und Anordnen der Platten (siehe Tabelle unten).
5. **Configuration Name**.
6. **Boden**: ein Raster von oben, mit **Front**, **Back**, **Left** und **Right**.
7. **Platte**: grau, wenn nicht ausgewählt, gelb, wenn ausgewählt. Der rote Punkt markiert die Bezugsecke der Platte.
8. **Platform Info**: für die gewählte Platte ihre ID, Position, Ausrichtung (zum Beispiel N), Typ, Größe und **Thickness**.
9. **Channels**: die Signale, die von dieser Platte aufgezeichnet werden (**Force X/Y/Z**, **Moment X/Y/Z**, **Sync**).
10. **Calibrate**: nur für den Movetrics-Service. [Siehe unten](#calibrate-ist-für-den-movetrics-service)
11. **Floor side**: die Größe des Bodenrasters, zum Beispiel 2 m.

Ein Klick auf eine andere Konfiguration in der Liste (1) zeigt sie nur an. Das Projekt bleibt mit der Konfiguration mit dem Kettensymbol verknüpft, bis Sie auf **Link to current project** klicken.

## Die Werkzeugleisten

| Konfigurations-Werkzeugleiste | Funktion |
|---|---|
| **Create new configuration** (+) | Beginnt mit einem leeren Boden |
| **Save configuration** | Speichert die angezeigte Anordnung |
| **Clone configuration** | Kopiert die angezeigte Anordnung |
| **Link to current project** | Macht die angezeigte Anordnung zur Konfiguration des Projekts |
| **Unlink from project** | Löst die Verknüpfung |
| **Delete configuration** | Löscht die angezeigte Anordnung |
| **Close this window** (×) | Schließt den Editor; fragt vorher, wenn sich etwas geändert hat |

| Anordnungs-Werkzeugleiste | Funktion |
|---|---|
| **Reset tool** (Pfeil) | Der normale Zeiger: Platten auswählen und verschieben |
| **Move all platforms to top-left corner** | Schiebt die Anordnung in die Ecke |
| **Single platform** (1), **Double platform** (2), **Combo platform** (3), **Quad platform** (4) | Platziert diesen Plattentyp |
| **Custom platform** | Klicken zum Platzieren; Umschalt gedrückt halten und ziehen, um die Größe zu ändern |
| **Delete platform** | Entfernt die gewählte Platte |
| **Snap to Grid** | Richtet Platten am Raster aus |
| **Import platform layout from connected controller** | Liest die Platten aus dem FDT |

## Die Anordnung mit dem Boden abgleichen

1. Klicken Sie im Bodenraster auf jede Platte. **Platform Info** zeigt ihre Nummer, Position und Ausrichtung.
2. Vergleichen Sie jede Plattennummer mit der Platte auf dem Boden.
3. Vergleichen Sie die rote Ecke mit der Markierung auf jeder echten Platte.
4. Notieren Sie bei Tests mit einem Fuß auf jeder Platte, welche Platte welchen Fuß trägt.
5. Prüfen Sie beim Gang die Gehrichtung gegen **Front** und **Back**.

Passt es nicht, wählen Sie die passende Konfiguration oder verschieben die echten Platten. [Platten positionieren und ausrichten](/de/hardware/position-and-orient-the-plates/)

## Eine Konfiguration mit dem Projekt verknüpfen

1. Klicken Sie in der Liste (1) auf die Konfiguration.
2. Klicken Sie auf **Link to current project**. Das Kettensymbol wandert zu ihr.
3. Schließen Sie den Editor. Wenn Sie **Database** verlassen, klicken Sie auf **Save**, um das Projekt zu speichern.

## Die Anordnung aus dem FDT importieren

Bei verbundenem FDT platziert **Import platform layout from connected controller** die Platten, die das FDT meldet.

1. Klicken Sie auf **Create new configuration** (+) für einen leeren Boden, oder öffnen Sie die Anordnung, die ersetzt werden soll.
2. Klicken Sie auf **Import platform layout from connected controller** (die letzte Schaltfläche der Anordnungs-Werkzeugleiste).
3. Liegen schon Platten auf dem Boden, warnt Studio, dass sie ersetzt werden:

[![Die Warnung Import from controller: Der Boden enthält bereits Platten, und der Import ersetzt sie. Schaltflächen Yes und No.](/img/studio/configuration-import-warning.webp)](/img/studio/configuration-import-warning.webp)

4. Klicken Sie auf **Yes**, um sie zu ersetzen, oder auf **No**, um die Anordnung zu behalten.
5. Studio bestätigt, zum Beispiel „2 platform(s) imported from controller.“
6. Tippen Sie einen **Configuration Name**, gleichen Sie die Positionen mit dem Boden ab und klicken Sie auf **Save configuration**.

## Wenn Studio nach ungespeicherten Änderungen fragt

Schließen Sie den Editor nach einer Änderung, erscheint „The configuration '…' has unsaved changes. Do you want to save before closing?“ Studio kann das auch fragen, wenn Sie nur Platten angeklickt oder die Liste durchgesehen haben.

- **Save** behält die Anordnung so, wie sie auf dem Bildschirm steht.
- **Discard** verwirft die Änderungen. Wählen Sie es immer, wenn Sie die Anordnung nicht ändern wollten.
- **Cancel** kehrt zum Editor zurück.

## Calibrate ist für den Movetrics-Service

In Studio übernimmt Movetrics die Kalibrierung, bei der Auslieferung und bei jedem TRU Check. Das Fenster **Platform Calibration** hat Schaltflächen, die ändern, wie eine Platte ihr Sensorsignal in Kraft umrechnet; es gehört daher nicht zur normalen Nutzung.

[![Das Fenster Platform Calibration mit Schaltflächen je Achse für Force X, Y und Z und drei Live-Diagrammen.](/img/studio/calibration-window.webp)](/img/studio/calibration-window.webp)

Wenn Sie es versehentlich öffnen, schließen Sie es mit seinem ×, ohne etwas anderes zu drücken, und sagen Sie uns Bescheid, wenn Sie unsicher sind. [Nullabgleich und Kalibrierung, der Unterschied](/de/hardware/tare-and-calibration/)

Siehe auch: [Platten positionieren und ausrichten](/de/hardware/position-and-orient-the-plates/) · [Projekt und Proband anlegen oder auswählen](/de/apps/studio/project-and-subject/)
