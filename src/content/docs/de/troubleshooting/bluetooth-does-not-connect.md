---
title: "Bluetooth verbindet nicht"
description: "Die Movetrics-App findet das FDT nicht, koppelt nicht oder verliert die Verbindung."
sidebar:
  order: 2
---

Verwenden Sie diese Seite, wenn die Movetrics-App das FDT (Force Data Terminal) nicht findet, nicht koppelt oder die Verbindung immer wieder verliert. Versuchen Sie nach jedem Schritt erneut zu verbinden.

## In dieser Reihenfolge

1. **FDT an und in der Nähe.** Schalten Sie es ein und halten Sie das Smartphone oder Tablet innerhalb weniger Meter, ohne große Gegenstände dazwischen. Nach 5 Minuten ohne Nutzung geht das FDT in den Ruhezustand: Schalten Sie es aus und wieder ein.
2. **Bluetooth und Berechtigungen.** Bluetooth ist eingeschaltet, und die Movetrics-App darf es verwenden. Unter Android braucht sie auch „Geräte in der Nähe“ (bei älteren Android-Versionen „Standort“). Prüfen Sie das in den Einstellungen des Smartphones unter Apps, Movetrics, Berechtigungen.
3. **Kein anderes Gerät im Weg.** Das FDT verbindet sich immer nur mit einem Gerät. Schließen Sie die Movetrics-App auf anderen Smartphones und Tablets und schließen Sie Studio oder Cloud auf Computern, die über USB verbunden sind.
4. **Das richtige FDT.** Jedes FDT erscheint als **Movetrics-BLE** (die Android-App zeigt **F1-3D** und vier Zeichen). Haben Sie mehrere, schalten Sie die anderen aus und verbinden Sie sich in der App auf der **Startseite** erneut.
5. **Koppeln.** Ein Smartphone, das noch nie verbunden war, muss gekoppelt werden: Drücken Sie **einmal die Reset-Taste** des FDT, verbinden Sie sich innerhalb von zwei Minuten und bestätigen Sie **Koppeln**. Das FDT merkt sich drei Geräte; wenn Sie ein viertes koppeln, vergisst es das älteste. [Verbindung über Bluetooth](/de/hardware/bluetooth/)
6. **Eine veraltete Kopplung.** Führt das Smartphone Movetrics-BLE als gekoppelt, die App kann es aber nicht verwenden, entfernen Sie es in den Bluetooth-Einstellungen des Smartphones („Dieses Gerät ignorieren“), drücken Sie einmal die Reset-Taste und koppeln Sie neu.
7. **Beide neu starten.** Schließen Sie die App vollständig, schalten Sie Bluetooth aus und wieder ein, schalten Sie das FDT aus und wieder ein und öffnen Sie dann die App.
8. **Ganz von vorn beginnen.** Zweimaliges Drücken der Reset-Taste innerhalb von zehn Sekunden lässt das FDT alle Geräte vergessen. Entfernen Sie dann Movetrics-BLE auf jedem Smartphone und koppeln Sie jedes erneut, eines pro Tastendruck.

## Meldungen in der Android-App

Die App sagt auf der **Startseite** in Rot, was fehlt.

<div class="mt-shots not-content">
<figure><a href="/img/app/bluetooth-off_de.webp"><img src="/img/app/bluetooth-off_de.webp" alt="Startseite mit der Meldung: Bluetooth einschalten, dann noch einmal versuchen." width="618" height="864" loading="lazy" /></a><figcaption>Bluetooth einschalten, dann erneut auf Verbinden tippen</figcaption></figure>
<figure><a href="/img/app/cannot-connect_de.webp"><img src="/img/app/cannot-connect_de.webp" alt="Startseite mit der Meldung: Verbindung zum F1-3D nicht möglich. Noch einmal versuchen." width="618" height="864" loading="lazy" /></a><figcaption>FDT mit leeren Platten aus- und einschalten, näher herangehen, erneut versuchen</figcaption></figure>
</div>

:::caution
Drücken Sie die Reset-Taste nicht während einer Aufnahme: Sie startet das FDT neu und beendet die Aufnahme.
:::

## Die Verbindung bricht während einer Aufnahme ab

- Bringen Sie das Smartphone näher heran und halten Sie Personen und Metall aus der Strecke zwischen Smartphone und FDT.
- Lassen Sie die App geöffnet und den Bildschirm eingeschaltet. Manche Smartphones unterbrechen Bluetooth für Apps im Hintergrund; schalten Sie deshalb den Energiesparmodus für die Movetrics-App aus.
- Bricht sie weiter ab, verwenden Sie ein USB-C-Kabel, wo Ihr Gerät das unterstützt.

## Funktioniert es immer noch nicht?

[Wenden Sie sich an den Support](/de/contact/) mit Smartphone-Modell und Systemversion, App-Version und dem genauen Wortlaut auf dem Bildschirm.
