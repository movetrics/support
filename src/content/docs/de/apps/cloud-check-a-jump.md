---
title: "Einen Sprung in Cloud prüfen und korrigieren"
description: "Die Prüfungen neben einem Countermovement-Jump in Movetrics Cloud lesen, Start, Absprung oder Landung von Hand verschieben und ältere Ergebnisse aktualisieren."
sidebar:
  order: 13.5
---

Bei jedem Countermovement-Jump findet Movetrics Cloud den Beginn der Bewegung, den Absprung und die Landung selbst und zeigt Prüfungen, an denen Sie sehen, ob die Aufnahme verlässlich ist. Liegt ein Zeitpunkt daneben, können Sie ihn verschieben, und jedes Ergebnis des Sprungs wird neu berechnet.

## Die Prüfungen lesen

1. Öffnen Sie die Aufnahme in Movetrics Cloud und wählen Sie den Tab **Graphs**.
2. Scrollen Sie zu **Checks on this jump**. Jede Zeile zeigt einen Wert, seine Grenze und **Passes** oder **Look**.

| Prüfung | Was sie vergleicht |
|---|---|
| Height from the push and from the time in the air | Zwei voneinander unabhängige Wege zur selben Sprunghöhe. Eine größere Abweichung deutet auf einen Start, bei dem die Person nicht ruhig stand, einen wandernden Nullpunkt, eine Landung neben der Platte oder eine Landung mit gebeugten Knien. |
| Standing still before the jump | Wie ruhig die Person stand, während Cloud das Körpergewicht gelesen hat. Jedes Ergebnis hängt von diesem Gewicht ab. |
| Force in the air | Eine leere Platte sollte null anzeigen. Ein Versatz verschiebt jede Kraft um denselben Betrag. |
| Body weight after landing | Dieselbe Person sollte vor und nach dem Sprung gleich viel wiegen. |
| Take-off and landing timing across contact thresholds | Absprung und Landung, gefunden bei 1, 5, 10 und 20 N, sollten übereinstimmen. |
| Samples per second | Die Abtastrate der Aufnahme. |

Eine Prüfung, die nicht besteht, ändert keine Zahl. Sie zeigt Ihnen, wo Sie hinschauen sollten. Die häufigsten Ursachen: Die Person stand vor dem Sprung nicht ruhig, oder beim Nullen war etwas auf einer Platte. Weitere Ursachen finden Sie unter [Ihr Problem finden](/de/troubleshooting/start-here/). Ist die Aufnahme selbst nicht brauchbar, nehmen Sie den Sprung erneut auf; siehe [Entscheiden, ob ein Versuch verwendbar ist](/de/results/decide-whether-a-trial-is-usable/).

## Start, Absprung oder Landung verschieben

Das geht bei einem Countermovement-Jump, der damit beginnt, dass die Person ruhig steht, wenn Sie die Aufnahme bearbeiten dürfen.

1. Wählen Sie auf dem Tab **Graphs** unter **Phases of the jump** die Schaltfläche **Move the phases**.
2. Geben Sie den Start, den Absprung oder die Landung in Sekunden ein, so wie sie unter der Kurve stehen. Für feine Schritte klicken Sie in ein Feld und verwenden die Pfeiltasten nach oben und unten: ein Druck verschiebt den Zeitpunkt um 1 ms, mit Umschalt um 10 ms.
3. Wählen Sie **Save and work it out again**. Um ohne Speichern abzubrechen, wählen Sie **Cancel**.

Bremsen und Abdruck verschieben Sie nicht von Hand: Sie ergeben sich aus der Kraft, daher berechnet Cloud sie aus Ihren neuen Zeitpunkten neu. Neben jedem verschobenen Zeitpunkt steht der erkannte ("found … s"), und die erkannten Zeitpunkte bleiben erhalten. Um Ihre Änderung zurückzunehmen, wählen Sie **Back to the detected times**.

Cloud lehnt Zeitpunkte ab, die nicht stimmen können, und nennt den Grund: zum Beispiel muss der Start vor dem Absprung liegen, und er darf nicht in dem ruhigen Stand liegen, in dem die Person gewogen wird.

## Ältere Ergebnisse aktualisieren

Wenn Movetrics eine Aufnahme inzwischen besser auswertet als bei der ersten Auswertung, zeigt ihre **Overview** "Movetrics measures this better now."

1. Wählen Sie **See what changes**, um zu lesen, was die Aktualisierung ändert.
2. Wählen Sie **Update the result**. Die Datei und Ihre Notizen bleiben; nur die Zahlen werden neu berechnet.
3. Inhaber und Administratoren des Workspace können **Update all older recordings** wählen, um die übrigen Aufnahmen des Workspace zu aktualisieren.

Vergleichen Sie die Ergebnisse einer Person über die Zeit erst, wenn Sie die älteren aktualisiert haben. Eine Aktualisierung kann ändern, was eine Zahl bedeutet. Zum Beispiel ist die Spitzenkraft eines Squat Jumps oder Drop Jumps jetzt die höchste Kraft vor dem Absprung; die Landekraft ist ein eigener Wert.

Verwandt: [Dateien importieren](/de/apps/cloud-import-files/) · [Was Movetrics-Ergebnisse aussagen können und was nicht](/de/results/what-results-can-and-cannot-tell-you/) · [Ein Ergebnis sieht nicht richtig aus](/de/troubleshooting/result-looks-implausible/) · [Warum ist meine Sprunghöhe niedriger als früher?](/de/results/jump-height-lower-than-before/)
