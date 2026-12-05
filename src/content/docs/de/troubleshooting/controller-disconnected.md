---
title: "Studio meldet „Controller Disconnected“"
description: "Studio hat die Verbindung zum FDT verloren. Neu verbinden, prüfen, ob Daten ankommen, und Studio neu starten, wenn nicht."
sidebar:
  order: 3
---

Studio nennt das FDT (Force Data Terminal) den **Controller**. Diese Meldung bedeutet, dass Studio die USB-Verbindung zum FDT verloren hat, zum Beispiel weil sich das Kabel gelöst hat oder das FDT ausgeschaltet wurde oder in den Ruhezustand gegangen ist. Ihre gespeicherten Untersuchungen sind davon nicht betroffen.

[![Die Meldung Controller Disconnected: „The connection to the controller was lost: The I/O operation has been aborted because of either a thread exit or an application request. Please check the USB connection and press Reconnect, or close.“ Reconnect ist mit 1 markiert, Close mit 2.](/img/studio/message-controller-disconnected.webp)](/img/studio/message-controller-disconnected.webp)

1. **Reconnect** versucht, das FDT erneut zu verbinden.
2. **Close** schließt die Meldung, ohne neu zu verbinden.

## Neu verbinden

1. Halten Sie jede Kraftmessplatte leer.
2. Prüfen Sie, ob das FDT eingeschaltet ist und das USB-C-Kabel fest im FDT und im Computer steckt.
3. Klicken Sie auf **Reconnect**.
4. Prüfen Sie unter **Home** Projekt, Konfiguration und Proband und starten Sie dann den Test.
5. Prüfen Sie, ob der Nullabgleich (Tara) abgeschlossen wird und ForceZ steigt, wenn die Person aufsteigt. Dann steht die Verbindung wieder.

## Wenn nach Reconnect keine Daten kommen

Manchmal verschwindet die Meldung, aber die Linien bleiben flach oder der Nullabgleich wird nicht abgeschlossen. Starten Sie in dieser Reihenfolge neu:

1. Drücken Sie **Abort**, wenn ein Test geöffnet ist.
2. Klicken Sie oben rechts in Studio auf **Exit**.
3. Schalten Sie das FDT aus, warten Sie fünf Sekunden und schalten Sie es mit leeren Platten wieder ein.
4. Starten Sie Studio erneut und warten Sie, bis der Start abgeschlossen ist. Halten Sie die Platten leer.
5. Wählen Sie unter **Home** Projekt, Konfiguration und Proband erneut aus. Nach einem Neustart kann Studio einen anderen Probanden anzeigen.
6. Starten Sie den Test.

## Vorbeugen

- Verwenden Sie das mitgelieferte USB-C-Kabel, direkt am Computer eingesteckt, nicht über einen Hub.
- Lassen Sie das FDT während der ganzen Sitzung eingeschaltet und verbunden. [Das FDT wird nicht erkannt](/de/troubleshooting/fdt-not-detected/)

## Wenden Sie sich an den Support, wenn

die Meldung während einer Sitzung immer wieder erscheint oder Studio nach einem vollständigen Neustart weiterhin keine Daten zeigt. Notieren Sie die Uhrzeit, was Studio gerade tat, und die Studio-Version aus **Preferences** › **About**. [Support kontaktieren](/de/contact/)

Siehe auch: [Das FDT wird nicht erkannt](/de/troubleshooting/fdt-not-detected/) · [Der Nullabgleich (Tara) wird nicht abgeschlossen](/de/troubleshooting/tare-does-not-finish/)
