---
title: "Der Bildschirm Measure"
description: "Jeder Teil des Tabs Measure: Live-Diagramme, Platten-Tabs, Achsensteuerung, 3D-Ansicht, Exam recorder und Abort."
sidebar:
  order: 8
---

**Measure** zeigt die Live-Signale, während ein Test läuft. Was Sie auf dem Bildschirm ein- oder ausblenden oder vergrößern, ändert die gespeicherte Messung nie.

[![Der Tab Measure während eines Countermovement Jump bei Schritt 2, mit 15 nummerierten Markierungen.](/img/studio/measure.webp)](/img/studio/measure.webp)

1. **Name des Tests**, zum Beispiel CMJ oder Free Recording. Er blinkt rot, während Studio aufnimmt.
2. **Uhr**: läuft während der Aufnahme. Vor einer Aufnahme zeigt sie noch die Länge der letzten.
3. **Aktiver Proband**: die Person, unter der diese Untersuchung gespeichert wird.
4. **Platform 1**, **Platform 2**, **Combined**: welche Platte die Diagramme zeigen. „(Comb)“ im Diagrammnamen bedeutet Combined.
5. **Kraftdiagramme**: ForceX, ForceY und ForceZ in Newton (N).
6. **Momentdiagramme**: MomentX, MomentY und MomentZ in Newtonmeter (Nm).
7. **Achsensteuerung Kraft**: ↑ und ↓ verschieben die Kraftskala, + und − vergrößern bzw. verkleinern sie, = passt sie an die Daten an.
8. **Achsensteuerung Moment**: dasselbe für die Momentdiagramme.
9. **Zeitachse**: − zeigt mehr Zeit, + weniger, = die ganze Aufnahme.
10. **3D View**: die Platten von oben, mit dem Druckmittelpunkt (CoP) und dem Kraftvektor. [Die 3D-Ansicht lesen](/de/apps/studio/3d-view/)
11. **Exam recorder**: **Record**, **Stop** und **View**.
12. **Anweisungsleiste**: der aktuelle Schritt, zum Beispiel „Step 2/6 — Please step onto the platform for the system to measure your weight.“
13. **Abort**: beendet den Test.
14. **Show**: **Fx**, **Fy**, **Fz**, **Mx**, **My**, **Mz** und **3D** an- oder abhaken, um jedes Diagramm ein- oder auszublenden.
15. **Minimiertes Subject Display**: Klicken Sie darauf, um das große Anweisungsfenster zurückzuholen. [Das Fenster Subject Display](/de/apps/studio/subject-display/)

## Die Signale prüfen, bevor die Person aufsteigt

1. Mit leeren Kraftmessplatten nach dem Nullabgleich liegt jede Linie auf 0 und bleibt flach.
2. Die Diagramme zeigen eine fortlaufende Live-Vorschau der letzten 10 Sekunden. Die kleine Lücke in jeder Linie ist die Stelle, an der der neueste Wert gezeichnet wird.
3. Steigt die Person auf, steigt ForceZ auf etwa ihr Körpergewicht und beruhigt sich, während sie stillsteht.
4. Springen Linien, obwohl nichts die Platten berührt, halten Sie an und prüfen Kabel und Platten. [Leere Platten zeigen eine Kraft](/de/troubleshooting/empty-plates-show-force/)

## Der Exam recorder

| Schaltfläche | Funktion |
|---|---|
| **Record** | Startet die Aufnahme in einer **Free Recording**. In den geführten Tests bleibt sie grau, weil Studio die Aufnahme selbst startet. |
| **Stop** | Beendet eine laufende Aufnahme und speichert die Untersuchung. Nur während der Aufnahme aktiv. |
| **View** | Öffnet **View** mit der neuesten Untersuchung. Vor einer Aufnahme verlässt es den Test ohne Aufnahme. Nur aktiv, solange nicht aufgenommen wird. |

**Abort** (13) kehrt vor Beginn der Aufnahme zu **Home** zurück und speichert die Untersuchung, wenn eine Aufnahme läuft. [Die geführten Schritte jedes Tests](/de/apps/studio/measurement-wizard/)

## Wenn der Test endet

Die Uhr bleibt auf der Länge der Aufnahme stehen, und **View** ist die einzige aktive Schaltfläche im **Exam recorder**. Klicken Sie auf **View**, um die neue Untersuchung zu öffnen. Nach einer Free Recording bleibt auch **Record** aktiv. [Wenn der Test endet](/de/apps/studio/measurement-wizard/#wenn-der-test-endet)

## Den Bildschirm flüssig halten

- Haken Sie unter **Show** (14) **3D** ab, wenn der Bildschirm träge reagiert. [3D-Ansicht langsam oder leer](/de/troubleshooting/3d-view-slow-or-blank/)
- Wählen Sie **Platform 1** oder **Platform 2** (4), um zu prüfen, ob jede Platte die erwartete Last trägt.
- Beobachten Sie die Person ebenso wie die Linien. Eine saubere Linie beweist nicht, dass die Aufgabe richtig ausgeführt wurde.

Siehe auch: [Die geführten Schritte jedes Tests](/de/apps/studio/measurement-wizard/) · [Freie Aufnahme](/de/measure/free-recording/)
