---
title: "Probleme mit Movetrics Cloud"
description: "Anmeldecodes, Uploads, Live-Aufnahme im Browser und Seiten, die nicht laden."
sidebar:
  order: 13
---

Suchen Sie unten Ihr Symptom. Die meisten Probleme mit Cloud betreffen die Anmeldung, die Verbindung zum FDT im Browser oder Uploads.

## Anmeldung

**Der Anmeldecode kommt nicht an.** Sehen Sie im Spam-Ordner und in anderen Posteingangs-Tabs nach, prüfen Sie die E-Mail-Adresse und fordern Sie einen neuen Code an; nur der neueste gilt. Kommt keiner, hat die Adresse vielleicht noch keinen Zugang: [um Zugang bitten](/de/apps/cloud-sign-in/#zugang). Vielleicht muss Ihre IT E-Mails von movetrics.com zulassen. [Bei Movetrics Cloud anmelden](/de/apps/cloud-sign-in/)

**Der Code wird abgelehnt.** Ein Code gilt einmal und 10 Minuten lang. Fordern Sie einen neuen an.

## Messen im Browser

**Das FDT erscheint nicht.** Verwenden Sie Chrome, Edge oder Brave auf einem Desktop-Computer und verbinden Sie per USB-C-Kabel oder über Bluetooth. Schließen Sie die Movetrics-App auf Smartphones und Studio auf dem Computer und wählen Sie dann das FDT (Force Data Terminal), wenn der Browser fragt. [Das FDT wird nicht erkannt](/de/troubleshooting/fdt-not-detected/)

**„Dieser Browser erreicht die Platten nicht“.** Öffnen Sie die Seite in Chrome, Edge oder Brave auf einem Computer. Safari und alle Browser auf iPhone und iPad können sich nicht mit dem FDT verbinden.

**„Ein anderes Programm benutzt die Platten“ oder „Das FDT ist gerade belegt“.** Schließen Sie Movetrics Studio auf dem Computer und die Movetrics-App auf allen Smartphones. Capture macht von selbst weiter.

**„Die Platten werden in einem anderen Tab benutzt“.** Machen Sie in dem anderen Tab weiter, oder holen Sie die Platten hierher.

**„Das FDT kennt diesen Computer noch nicht“.** Das betrifft Bluetooth. Drücken Sie einmal die Reset-Taste des FDT und wählen Sie innerhalb von zwei Minuten **Jetzt versuchen**. Fragt der Computer, ob er koppeln soll, sagen Sie ja.

**„Bluetooth ist aus“, obwohl es eingeschaltet ist.** In Brave ist Bluetooth für Websites gesperrt, bis Sie es erlauben: [einmal einschalten](/de/apps/cloud-live-capture/#bluetooth-in-brave-einmal-einschalten). Öffnen Sie auf dem Mac auch **Systemeinstellungen > Datenschutz & Sicherheit > Bluetooth** und prüfen Sie, ob Ihr Browser dort eingeschaltet ist. Um sofort zu messen, nehmen Sie das Kabel.

**Das FDT fehlt in der Bluetooth-Liste.** Schalten Sie es ein und gehen Sie in seine Nähe. Solange ein anderes Gerät es über Bluetooth benutzt, erscheint es nicht.

**„Das FDT findet keine Platte“.** Prüfen Sie die Kabel zwischen FDT und Platten und schalten Sie das FDT dann mit leeren Platten aus und wieder ein.

**„Es fehlen Messwerte“ oder „Die Platten senden nichts mehr“.** Gehen Sie bei Bluetooth näher an das FDT, oder nehmen Sie das Kabel. Prüfen Sie beim Kabel die Stecker der Platten. [Lücken oder Sprünge in den Daten](/de/troubleshooting/gaps-in-the-data/)

**Eine Aufnahme ist nicht in der Cloud.** Aufnahmen bleiben in dem Browser, in dem sie entstanden sind, bis sie gesendet werden. Öffnen Sie Capture auf demselben Computer, im selben Browser und mit demselben Konto, suchen Sie dann die Aufnahme unter **Aufnahmen** und wählen Sie **Senden**. Steht dort **Bleibt auf diesem Computer**, kann sie nicht in die Cloud, zum Beispiel weil sie nur mit der Kamera entstanden ist: Speichern Sie sie als Datei.

## Hochladen und Importieren

**Ein Upload hängt.** Lassen Sie den Tab geöffnet, bis er abgeschlossen ist: Wird er geschlossen, geht eine noch nicht vollständig hochgeladene Datei verloren. Prüfen Sie Ihre Internetverbindung; große Dateien dauern länger.

**Ein Studio-Export stellt Fragen zur Einrichtung, erscheint als leere Aufnahme oder zeigt nur eine Platte.** Vermutlich haben Sie nur einen Teil des Exports hochgeladen. Laden Sie alle Dateien der Untersuchung zusammen hoch: die `-channels.csv`, ihre `-details.csv` und ihre `-configuration.csv`. Löschen Sie zuerst den früheren Import. [Aus Studio importieren](/de/apps/cloud-import-files/#aus-movetrics-studio)

**Eine importierte Datei wird abgelehnt.** Siehe [Dateien importieren](/de/apps/cloud-import-files/). Meinen Sie, das Format sollte funktionieren, senden Sie uns ein Beispiel ohne Namen.

## Ergebnisse und Seiten

**Ein Ergebnis fehlt oder sieht falsch aus.** Öffnen Sie die Aufnahme: Jedes Ergebnis nennt seine Methode und Version. Prüfen Sie den Test, die Person und das Plattenlayout. [Ein Ergebnis sieht nicht richtig aus](/de/troubleshooting/result-looks-implausible/)

**Bei einem älteren Standtest fehlt ein Schwankwert.** Wählen Sie auf der **Overview** der Aufnahme **Update the result**. Cloud lässt jetzt Rauschen sowie das Auf- und Absteigen weg und zeigt die Schwankung wieder, sobald das Ergebnis aktualisiert ist. [Ältere Ergebnisse aktualisieren](/de/apps/cloud-check-a-jump/#ältere-ergebnisse-aktualisieren)

**Eine Seite lädt nicht.** Laden Sie sie neu und versuchen Sie es dann in einem privaten Fenster (nur zum Ansehen von Ergebnissen, nicht zum Messen: Es behält keine Aufnahmen). Ist Movetrics Cloud für alle ausgefallen, wissen wir davon und arbeiten daran; schreiben Sie an [support@movetrics.com](mailto:support@movetrics.com), wenn es länger dauert.
