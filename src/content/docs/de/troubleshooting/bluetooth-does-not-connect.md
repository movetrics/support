---
title: "Bluetooth verbindet nicht"
description: "Die Movetrics-App findet das FDT nicht, koppelt nicht oder verliert die Verbindung."
sidebar:
  order: 2
---

Testen Sie nach jedem Schritt.

1. **FDT an, in der Nähe.** Schalten Sie das FDT (Force Data Terminal) ein und halten Sie das Smartphone im Abstand von wenigen Metern, ohne große Gegenstände dazwischen.
2. **Bluetooth und Berechtigungen.** Bluetooth ist eingeschaltet. Die Movetrics-App darf Bluetooth verwenden; unter Android außerdem „Geräte in der Nähe“ (ältere Versionen: Standort). Prüfen Sie das in den Einstellungen des Smartphones unter Apps, Movetrics, Berechtigungen.
3. **Kein anderes Gerät im Weg.** Das FDT spricht immer nur mit einem Gerät. Schließen Sie die Movetrics-App auf anderen Smartphones und Tablets und schließen Sie Studio oder Cloud auf Computern, die über USB verbunden sind.
4. **Das richtige FDT.** Jedes FDT erscheint als Movetrics-BLE. Haben Sie mehrere, schalten Sie die anderen aus und verbinden Sie sich dann in der App auf der **Startseite** erneut.
5. **Koppeln.** Ein neues Smartphone muss gekoppelt werden: Drücken Sie **einmal die Reset-Taste** des FDT, verbinden Sie sich innerhalb von zwei Minuten und bestätigen Sie dann „Koppeln“. Das FDT merkt sich drei Geräte; wenn Sie ein viertes koppeln, vergisst es das älteste. Drücken Sie die Reset-Taste nicht während einer Aufnahme: Sie startet das FDT neu. [Verbindung über Bluetooth](/de/hardware/bluetooth/)
6. **Eine veraltete Kopplung.** Zeigt das Smartphone Movetrics-BLE als gekoppelt an, die App kann es aber nicht verwenden, entfernen Sie Movetrics-BLE in den Bluetooth-Einstellungen des Smartphones („Dieses Gerät ignorieren“), drücken Sie einmal die Reset-Taste und koppeln Sie erneut.
7. **Beide neu starten.** Schließen Sie die App vollständig, schalten Sie Bluetooth aus und wieder ein, schalten Sie das FDT aus und wieder ein und öffnen Sie dann die App.
8. **Ganz von vorn beginnen.** Zwei Drücke auf die Reset-Taste innerhalb von zehn Sekunden lassen das FDT alle Geräte vergessen. Entfernen Sie dann Movetrics-BLE auf jedem Smartphone und koppeln Sie jedes erneut, eines pro Tastendruck.

## Die Verbindung bricht während einer Aufnahme ab

- Bringen Sie das Smartphone näher heran und halten Sie die Strecke zwischen Smartphone und FDT frei von Personen und Metall.
- Lassen Sie die App während der Aufnahme geöffnet und den Bildschirm eingeschaltet; manche Smartphones unterbrechen Bluetooth für Apps im Hintergrund. Schalten Sie den Energiesparmodus für die Movetrics-App aus.
- Bricht sie weiter ab, verwenden Sie USB-C, wo Ihr Gerät es unterstützt.

## Funktioniert es immer noch nicht?

Notieren Sie das Smartphone-Modell und die Systemversion, die App-Version und genau, was die App meldet, und [wenden Sie sich an den Support](/de/contact/).
