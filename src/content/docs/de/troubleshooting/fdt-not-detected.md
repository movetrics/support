---
title: "Das FDT wird nicht erkannt"
description: "Studio, die Mac-App, ein Android-Gerät oder der Browser findet das FDT über USB-C nicht."
sidebar:
  order: 3
---

Gehen Sie die Punkte der Reihe nach durch und testen Sie nach jedem Schritt.

1. **Ist das FDT eingeschaltet und wach?** Prüfen Sie, ob sein Ein/Aus-Schalter auf Ein steht. Nach 5 Minuten ohne Verbindung wechselt das FDT (Force Data Terminal) in den Ruhezustand; schalten Sie es bei leeren Kraftmessplatten aus und wieder ein, um es zu wecken. Lässt es sich nicht einschalten, laden Sie es: [Das FDT schaltet sich nicht ein oder lädt nicht](/de/troubleshooting/fdt-does-not-switch-on-or-charge/).
2. **Ist ein anderes Gerät verbunden?** Schließen Sie die Movetrics-App auf Smartphones und Tablets, schließen Sie Studio und jeden anderen Browser-Tab mit Movetrics Cloud. Nur ein Gerät kann das FDT gleichzeitig verwenden.
3. **Liegt es am Kabel?** Verwenden Sie das mitgelieferte USB-C-Kabel, direkt am Computer eingesteckt, nicht über einen Hub. Viele USB-C-Kabel übertragen nur Strom. Probieren Sie einen anderen USB-Anschluss.
4. **In der richtigen Reihenfolge neu starten.** Schließen Sie die Software, schalten Sie das FDT aus, warten Sie fünf Sekunden, schalten Sie es bei leeren Platten ein und öffnen Sie dann die Software.
5. **Windows (Studio):** Beim ersten Mal installiert Windows einen USB-Treiber für das FDT; warten Sie, bis das abgeschlossen ist. Im Geräte-Manager erscheint das FDT, solange es verbunden ist, unter **Anschlüsse (COM & LPT)** als serieller USB-Anschluss. Wird es mit einem Warnzeichen angezeigt, ziehen Sie den Stecker, warten Sie und stecken Sie ihn bei bestehender Internetverbindung wieder ein, damit Windows den Treiber laden kann.
6. **Browser (Cloud):** Verwenden Sie Chrome, Edge oder Firefox auf einem Desktop-Computer; Safari und Browser auf iPhone oder iPad können keine USB-Geräte verwenden. Wenn der Browser fragt, wählen Sie das FDT in der Liste und erlauben Sie den Zugriff. Haben Sie vorher auf „Abbrechen“ geklickt, starten Sie die Verbindung erneut.
7. **Android:** Das Smartphone oder Tablet muss USB OTG unterstützen. Erlauben Sie der Movetrics-App, das USB-Gerät zu verwenden, wenn Android fragt. Viele Smartphones können das FDT nicht lange mit Strom versorgen; laden Sie es vorher.
8. **Mac:** Verwenden Sie einen USB-C-Anschluss direkt am Mac und erlauben Sie der Movetrics-App den Zugriff, wenn macOS fragt.

## Was Studio ohne FDT zeigt

Studio nennt das FDT **controller**.

- Das Symbol am rechten Ende der Statusleiste von Studio zeigt ein Fragezeichen, solange Studio kein FDT hat, und Akkubalken, sobald es eines hat.
- **Preferences** › **Serial** › **Port** zeigt den Port des FDT, zum Beispiel COM3, und ist ohne FDT leer.
- Ein Klick auf eine Testkachel unter **Home** zeigt eine Meldung mit dem Titel „Critical Error“: „Measure features require registration and controller connected“. Verbinden Sie das FDT; ist es verbunden und die Meldung bleibt, ist die Lizenz von Studio nicht aktiviert. [Softwarelizenz](/de/buying/software-licence-and-updates/)

[![Die Meldung „Measure features require registration and controller connected“.](/img/studio/message-measure-requires-registration.webp)](/img/studio/message-measure-requires-registration.webp)

- **Calibrate** im Konfigurationseditor zeigt „Controller not connected. Please connect the controller before calibration.“

[![Die Meldung „Controller not connected. Please connect the controller before calibration.“](/img/studio/message-controller-not-connected.webp)](/img/studio/message-controller-not-connected.webp)

Starten Sie Studio nach dem Verbinden des FDT mit leeren Kraftmessplatten neu.

Bricht die Verbindung ab, während Studio geöffnet ist, zeigt Studio „Controller Disconnected“. [Studio meldet „Controller Disconnected“](/de/troubleshooting/controller-disconnected/)

## Immer noch nicht gefunden

Notieren Sie den Computer, sein Betriebssystem, die Software und ihre Version, was das FDT beim Einschalten tut und ob der Geräte-Manager (Windows) es anzeigt. [Wenden Sie sich dann an den Support](/de/contact/).
