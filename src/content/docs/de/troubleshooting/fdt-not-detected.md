---
title: "Das FDT wird nicht erkannt"
description: "Studio, die Mac-App, ein Android-Gerät oder der Browser findet das FDT über USB-C nicht."
sidebar:
  order: 3
---

Verwenden Sie diese Seite, wenn Studio, die Mac-App, ein Android-Gerät oder der Browser das FDT (Force Data Terminal) über ein USB-C-Kabel nicht findet. Gehen Sie die Schritte der Reihe nach durch und testen Sie nach jedem.

## In dieser Reihenfolge

1. **Ist das FDT eingeschaltet und wach?** Prüfen Sie, ob sein Ein/Aus-Schalter auf Ein steht. Nach 5 Minuten ohne Verbindung wechselt es in den Ruhezustand; schalten Sie es bei leeren Platten aus und wieder ein, um es zu wecken. Lässt es sich nicht einschalten, siehe [Das FDT schaltet sich nicht ein oder lädt nicht](/de/troubleshooting/fdt-does-not-switch-on-or-charge/).
2. **Nutzt ein anderes Gerät es?** Schließen Sie die Movetrics-App auf Smartphones und Tablets, schließen Sie Studio und jeden Browser-Tab mit Movetrics Cloud. Nur ein Gerät kann das FDT gleichzeitig nutzen.
3. **Richtige Buchse, richtiges Kabel?** Das FDT hat hinten drei USB-C-Buchsen: Verwenden Sie die mit der Aufschrift **PC / COM**. Verwenden Sie das mitgelieferte USB-C-Kabel, direkt am Computer eingesteckt, nicht über einen Hub. Viele USB-C-Kabel übertragen nur Strom. Probieren Sie einen anderen USB-Anschluss.
4. **In der richtigen Reihenfolge neu starten.** Schließen Sie die Software, schalten Sie das FDT aus, warten Sie fünf Sekunden, schalten Sie es bei leeren Platten ein und öffnen Sie dann die Software.
5. **Windows (Studio):** Beim ersten Mal installiert Windows einen USB-Treiber für das FDT; warten Sie, bis das abgeschlossen ist. Solange es verbunden ist, erscheint das FDT im Geräte-Manager unter **Anschlüsse (COM & LPT)** als serieller USB-Anschluss. Trägt es ein Warnzeichen, ziehen Sie den Stecker, warten und stecken Sie ihn bei bestehender Internetverbindung wieder ein, damit Windows den Treiber laden kann.
6. **Browser (Cloud):** Verwenden Sie Chrome, Edge oder Firefox auf einem Desktop-Computer. Safari und Browser auf iPhone oder iPad können keine USB-Geräte nutzen. Wenn der Browser fragt, wählen Sie das FDT und erlauben Sie den Zugriff. Haben Sie vorher auf **Abbrechen** geklickt, starten Sie die Verbindung erneut.
7. **Android:** Das Smartphone oder Tablet muss USB OTG unterstützen. Erlauben Sie der Movetrics-App, das USB-Gerät zu verwenden, wenn Android fragt. Viele Smartphones können das FDT nicht lange mit Strom versorgen; laden Sie es vorher.
8. **Mac:** Verwenden Sie einen USB-C-Anschluss direkt am Mac und erlauben Sie der Movetrics-App den Zugriff, wenn macOS fragt.

## Was Studio ohne FDT zeigt

Studio nennt das FDT **controller**. Ohne Gerät sehen Sie diese Zeichen:

- Ein Fragezeichen am rechten Ende der Statusleiste statt Akkubalken.
- **Preferences** › **Serial** › **Port** ist leer. Mit FDT zeigt es dessen Port, zum Beispiel COM3.
- Ein Klick auf eine Testkachel unter **Home** zeigt „Critical Error“: „Measure features require registration and controller connected“. Verbinden Sie das FDT. Ist es verbunden und die Meldung bleibt, ist Ihre Studio-Lizenz nicht aktiviert. [Softwarelizenz](/de/buying/software-licence-and-updates/)

[![Die Meldung „Measure features require registration and controller connected“.](/img/studio/message-measure-requires-registration.webp)](/img/studio/message-measure-requires-registration.webp)

- **Calibrate** im Konfigurationseditor zeigt „Controller not connected. Please connect the controller before calibration.“

[![Die Meldung „Controller not connected. Please connect the controller before calibration.“](/img/studio/message-controller-not-connected.webp)](/img/studio/message-controller-not-connected.webp)

Starten Sie Studio nach dem Verbinden des FDT mit leeren Platten neu. Bricht die Verbindung ab, während Studio geöffnet ist, sehen Sie „Controller Disconnected“. [Studio meldet „Controller Disconnected“](/de/troubleshooting/controller-disconnected/)

## Immer noch nicht gefunden

[Wenden Sie sich an den Support](/de/contact/) mit Computer und Betriebssystem, Software und Version, was das FDT beim Einschalten tut und ob der Windows-Geräte-Manager es anzeigt.
