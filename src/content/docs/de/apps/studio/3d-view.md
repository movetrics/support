---
title: "Die 3D-Ansicht lesen"
description: "Was die 3D-Ansicht zeigt, wie Sie den Druckmittelpunkt lesen und wie Sie die Ansicht vergrößern, kippen und drehen."
sidebar:
  order: 11
---

Die **3D View** steht rechts neben den Diagrammen unter **Measure** und **View**. Sie zeigt die Kraftmessplatten von oben, wo die Last liegt (der Druckmittelpunkt, CoP) und in welche Richtung die Kraft zeigt.

[![Die 3D-Ansicht mit neun nummerierten Markierungen: Richtungsangaben, Plattennummern, Eckmarkierung der Platte, Kraftvektor und CoP, CoP-Anzeige, Reset view, Zoom, die Drehknöpfe Pitch, Roll und Yaw sowie die Anzeige-Kästchen.](/img/studio/view-3d.webp)](/img/studio/view-3d.webp)

1. **Front**, **Back**, **Left**, **Right**: die Richtungen des Raums, wie in der Plattenkonfiguration festgelegt.
2. **Plattennummern**: 1, 2 und so weiter, passend zur Konfiguration.
3. **Rote Ecke**: die Bezugsecke der Platte. Gleichen Sie sie mit der Markierung auf der echten Platte ab.
4. **Kraftvektor und CoP**: die gelbe Linie ist der Kraftvektor; das violette + markiert den Druckmittelpunkt.
5. **COP**: der Druckmittelpunkt in Millimetern. Er zeigt „—“, solange niemand auf den Platten steht, zum Beispiel in der Flugphase eines Sprungs.
6. **Reset view**: zurück zur geraden Ansicht von oben.
7. **Zoom**: Schieber nach oben ziehen, um die Ansicht zu vergrößern.
8. **Pitch X**, **Roll Y**, **Yaw Z**: einen Drehknopf seitlich ziehen, um die Ansicht zu kippen oder zu drehen.
9. **Show COP path**, **Show axes**, **Show vectors**: die Bahn des CoP, die Achsen und die Kraftlinie ein- oder ausblenden.

## Der CoP-Bahn folgen

1. Wählen Sie unter **View** die Untersuchung und klicken Sie auf ▶, oder ziehen Sie den Zeitschieber.
2. Lassen Sie **Show COP path** angehakt. Die Bahn wird während der Wiedergabe gezeichnet.
3. Ziehen Sie **Zoom** nach oben, um kleine Bewegungen des CoP zu sehen. Unten die Bahn eines Countermovement Jump, vergrößert.

[![Die 3D-Ansicht, vergrößert auf eine Platte, mit der CoP-Bahn als dünne Linie und dem Kraftvektor.](/img/studio/view-3d-zoomed.webp)](/img/studio/view-3d-zoomed.webp)

## Die Ansicht kippen und drehen

1. Ziehen Sie **Pitch X** seitlich, um die Platten zu Ihnen zu kippen.
2. Ziehen Sie **Yaw Z** seitlich, um sie zu drehen.
3. Klicken Sie auf **Reset view**, um zur Ansicht von oben zurückzukehren.

[![Die 3D-Ansicht, mit Pitch X gekippt und mit Yaw Z gedreht, zeigt die Platten von der Seite.](/img/studio/view-3d-tilted.webp)](/img/studio/view-3d-tilted.webp)

Ziehen in der Ansicht selbst bewegt sie nicht; nutzen Sie die Drehknöpfe.

## Gut zu wissen

- Die Ansicht ändert nur, was Sie sehen. Sie ändert nie die gespeicherten Daten.
- Reagiert der Bildschirm träge, entfernen Sie in der Statusleiste unter **Show** den Haken bei **3D**. [3D-Ansicht langsam oder leer](/de/troubleshooting/3d-view-slow-or-blank/)
- Der CoP ist ein Messwert; was er für eine Person bedeutet, beurteilt die Fachperson. [Was Ergebnisse aussagen können und was nicht](/de/results/what-results-can-and-cannot-tell-you/)

Siehe auch: [Untersuchung unter View prüfen](/de/apps/studio/review-and-annotate/) · [Platten positionieren und ausrichten](/de/hardware/position-and-orient-the-plates/)
