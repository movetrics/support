---
title: "Ein- und Ausschalten"
description: "Die richtige Reihenfolge zum Starten und Beenden, damit der Nullabgleich stimmt und keine Aufnahme verloren geht."
sidebar:
  order: 8
---

## Einschalten

1. Prüfen Sie, dass die Kraftmessplatten leer und angeschlossen sind und nicht kippeln.
2. Stellen Sie den Ein/Aus-Schalter des FDT (Force Data Terminal) auf **ein**. Warten Sie einige Sekunden, bis es bereit ist.
3. Öffnen Sie die App, Studio oder Cloud und verbinden Sie sich.
4. Prüfen Sie bei weiterhin leeren Platten, dass jede Kraft etwa null anzeigt. Wenn nicht, [nullen Sie die Platten](/de/hardware/zero-the-plates/).

:::tip[Warum leer?]
Die Platten setzen beim Start ihren Nullpunkt (Tara). Steht in diesem Moment jemand auf einer Platte, wird dieses Gewicht zur neuen „Null“, und jeder spätere Messwert ist um diesen Betrag zu niedrig.
:::

## Ausschalten

1. Beenden und speichern Sie die Aufnahme. Lassen Sie laufende Exporte, Uploads oder Berichte fertig werden.
2. Schließen Sie die App oder Studio, oder trennen Sie die Verbindung in Cloud.
3. Stellen Sie den Ein/Aus-Schalter des FDT auf **aus**.
4. Ziehen Sie Kabel nur ab, wenn das FDT aus ist, und ziehen Sie am Stecker, nicht am Kabel.

## Ruhezustand

Nach 5 Minuten ohne verbundene App, und wenn es nicht aufnimmt, geht das FDT in den Ruhezustand: Es schaltet die Platten ab, um seinen Akku zu schonen. Eine geöffnete, verbundene Movetrics-App hält es wach.

Um es über USB-C zu wecken, bauen Sie aus Ihrer Software eine Verbindung auf. Über Bluetooth, oder wenn es nicht antwortet, stellen Sie den Ein/Aus-Schalter bei leeren Platten auf aus und wieder auf ein: Die Platten führen beim Start einen neuen Nullabgleich durch.

## Wenn etwas nicht mehr reagiert

Schließen Sie zuerst die App und öffnen Sie sie erneut. Reagiert das FDT selbst nicht, stellen Sie den Ein/Aus-Schalter auf aus, warten Sie fünf Sekunden und stellen Sie ihn wieder auf ein. Die Reset-Taste startet das FDT ebenfalls neu, aber einmaliges Drücken öffnet auch die Bluetooth-Kopplung, und zweimaliges Drücken innerhalb von zehn Sekunden lässt das FDT alle gekoppelten Telefone vergessen. Verwenden Sie sie deshalb nur, wenn Sie das wirklich wollen.
