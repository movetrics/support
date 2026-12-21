---
title: "Platten nullen (Tara)"
description: "Wann und wie Sie die Platten nullen, und warum das für jedes Ergebnis wichtig ist."
sidebar:
  order: 12
---

Der Nullabgleich (Tara) sagt den Kraftmessplatten: „Das ist nichts.“ Alles, was sie danach anzeigen, wird von diesem Punkt aus gemessen. Sorgfältiges Nullen ist die wichtigste Gewohnheit für saubere Daten.

## Wann Sie nullen

- **Wenn das FDT (Force Data Terminal) startet.** Es nullt die Platten selbst, also **schalten Sie es mit leeren Platten ein**.
- **Vor jedem Test.** Temperatur, ein bewegtes Kabel oder eine angestoßene Platte verschieben den Nullpunkt mit der Zeit leicht, deshalb beginnt jeder Test mit einem neuen Nullabgleich. Halten Sie die Platten leer, bis die Software meldet, dass er abgeschlossen ist.
- **Nachdem Sie eine Platte verschoben**, ein Kabel gewechselt oder etwas auf eine Platte gelegt und wieder heruntergenommen haben.

## So nullen Sie

1. Achten Sie darauf, dass niemand und nichts eine Platte berührt: keine Füße, Hände, Taschen, keine Kabel, die auf der Oberseite liegen, und keine Kiste, die am Rand lehnt.
2. Starten Sie den Nullabgleich.
   - **Movetrics Studio:** Er ist der erste Schritt jeder Untersuchung.
   - **Movetrics-App:** Er erfolgt automatisch, bevor die Daten beginnen. Um erneut zu nullen, öffnen Sie **Labor** und wählen Sie **Platten nullen**, dann **Jetzt nullen**.
   - **Movetrics Cloud:** Folgen Sie vor der Aufnahme den Schritten auf dem Bildschirm.
3. Halten Sie alles ruhig, bis die Software bestätigt, dass er abgeschlossen ist.
4. Prüfen Sie: Bei weiterhin leeren Platten zeigt jede Kraft etwa null an.

<div class="mt-shots not-content">
<figure><a href="/img/app/zero-plates_de.webp"><img src="/img/app/zero-plates_de.webp" alt="Der Dialog Platten nullen im Labor mit Abbrechen und Jetzt nullen." width="618" height="1338" loading="lazy" /></a><figcaption>Movetrics-App (Android): Labor, Platten nullen, dann Jetzt nullen</figcaption></figure>
</div>

## Nullabgleich ist keine Kalibrierung

Der Nullabgleich legt den Ausgangspunkt fest; die Kalibrierung legt die Skala fest, also wie vielen Newton ein Sensorsignal entspricht. Sie nullen, in Sekunden. Wir kalibrieren bei Auslieferung und bei jedem [TRU Check](/de/service/tru-check/), und Sie können in der App [mit Ihrem Körpergewicht kalibrieren](/de/service/calibration/#mit-dem-körpergewicht-kalibrieren). [Nullabgleich und Kalibrierung: der Unterschied](/de/hardware/tare-and-calibration/)

Wird er nicht abgeschlossen? Siehe [Der Nullabgleich (Tara) wird nicht abgeschlossen](/de/troubleshooting/tare-does-not-finish/).
