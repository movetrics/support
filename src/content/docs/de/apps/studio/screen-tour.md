---
title: "Movetrics Studio, der vollständige Leitfaden"
description: "Jeder Bildschirm in Studio in der Reihenfolge, in der Sie ihn verwenden, vom Anschließen der Kabel bis zum gespeicherten Bericht."
sidebar:
  order: 4
---

Movetrics Studio ist die Windows-Software für die Kraftmessplatten F1-3D und das FDT (Force Data Terminal). Diese Seite führt durch jeden Bildschirm in der Reihenfolge, in der Sie ihn verwenden. Sie erklärt die Bildschirme und die Reihenfolge der Arbeit. Sie prüft nicht die Berechnungen, Referenzbereiche, Testdefinitionen oder KI-Texte und sagt nicht, was ein Ergebnis für eine Person bedeutet.

![Platte 1 ist mit einem geschirmten Netzwerkkabel mit dem FDT (Force Data Terminal) verbunden, Platte 2 mit Platte 1 und so weiter. Das FDT ist per USB-C mit einem Computer oder per Bluetooth mit einem Telefon oder Tablet verbunden.](/img/diagrams/connect-plates.de.svg)

## Die sechs Reiter

- **Home**: Projekt, Plattenkonfiguration, Proband und Untersuchung auswählen.
- **Measure**: dem geführten Assistenten folgen oder die Live-Signale beobachten und aufnehmen.
- **Database**: Projekte, Konfigurationen, Layouts und Probandendatensätze verwalten.
- **View**: eine gespeicherte Untersuchung öffnen, wiedergeben, Werte ablesen und Notizen ergänzen.
- **Report**: einen Bericht prüfen und speichern, sobald er erstellt wurde.
- **Preferences**: Anzeigeoptionen ändern und die installierte Version finden.

![Home-Bildschirm von Movetrics Studio mit den sechs Hauptreitern und der Auswahl der Untersuchungen](/img/old/movetrics-support-v2-home-a2277cefe5fb.webp)

Home, Database, Measure, View und Preferences funktionieren offline. **Nur das Erstellen eines Berichts braucht eine Internetverbindung.** Diese Seite behandelt nicht, wie der Berichtsdienst Daten überträgt, speichert oder löscht.

![Home, Database, Measure, View und Preferences funktionieren offline. Nur Generate report braucht eine Internetverbindung. Ohne Verbindung bleibt die Messung gespeichert; versuchen Sie es später erneut.](/img/diagrams/studio-offline.de.svg)

## 1. Verbinden und starten

1. Verbinden Sie die Platte mit einem geschirmten Netzwerkkabel (Ethernet) mit dem FDT. Prüfen Sie, ob es fest sitzt.
2. Verbinden Sie das FDT mit einem USB-C-Kabel mit dem Computer. Tun Sie das, bevor Sie Studio starten.
3. Stellen Sie die Platten wie geplant auf und halten Sie sie leer, bis Studio etwas anderes verlangt.
4. Starten Sie Movetrics Studio. Nach einem kurzen Countdown erscheint die Live-Ansicht von Free Recording.
5. Für eine geführte Untersuchung wählen Sie **Home**.

## 2. Home: wählen, was Sie messen

1. Wählen Sie das Projekt.
2. Prüfen Sie die damit verknüpfte Plattenkonfiguration.
3. Wählen Sie den Probanden.
4. Wählen Sie eine Kachel für die Untersuchung: Countermovement Jump, Drop Jump, Squat Jump, Gait, Sit-to-Stand, Static/Balance oder Free Recording. Ihre Version kann eine andere Auswahl zeigen.
5. Prüfen Sie alle drei Auswahlen noch einmal, bevor Sie beginnen. Sie bestimmen, wo die Untersuchung gespeichert wird und welches Plattenlayout verwendet wird.

## 3. Database: Projekte, Plattenlayouts und Probanden

![Bildschirm Database zur Verwaltung von Projekten, Konfigurationen und Probandendatensätzen](/img/old/movetrics-support-v2-database-146f5839f902.webp)

Öffnen Sie **Database**, wenn ein Projekt oder Proband fehlt oder um das Plattenlayout zu prüfen.

1. Legen Sie ein Projekt nur an, wenn es noch nicht existiert.
2. Öffnen Sie die Liste der Konfigurationen und wählen Sie das gespeicherte Layout für Ihren Raum.
3. Vergleichen Sie Plattennummern, Positionen und Ausrichtung mit den Platten auf dem Boden. Plattennummern haben kein festes Links oder Rechts; das entscheidet die gespeicherte Konfiguration.
4. Suchen Sie nach dem Probanden, bevor Sie einen neuen anlegen. Geben Sie nur ein, was Sie brauchen.
5. Verknüpfen Sie Konfiguration und Probanden mit dem Projekt, wo Studio das anbietet.
6. Kehren Sie zu **Home** zurück und prüfen Sie die Auswahlen.

Der Konfigurationseditor hat auch ein Kalibrierungsfenster. Es ist für den Service gedacht, nicht für einen normalen Arbeitsschritt; lassen Sie es unverändert. [Nullabgleich und Kalibrierung: der Unterschied](/de/hardware/tare-and-calibration/)

## 4. Measure: eine geführte Untersuchung durchführen

![Bildschirm Measure mit Live-Diagrammen für Kraft und Moment, Anzeigesteuerung und dem Bereich für den strukturierten Ablauf](/img/old/movetrics-support-v2-measure-83fafd0412f1.webp)

1. Wählen Sie auf **Home** die Kachel der Untersuchung. Studio öffnet **Measure** und startet den Assistenten.
2. Folgen Sie jeder Anweisung auf dem Bildschirm. Manche Schritte haben auch Audio.
3. Halten Sie während des Nullabgleichs (Tara) jede Platte leer und unberührt.
4. Bitten Sie die Person erst dann, aufzusteigen, stillzustehen, sich zu bewegen, zu warten oder abzusteigen, wenn die Anweisung es sagt.
5. Beobachten Sie die Live-Signale, aber nehmen Sie eine gut aussehende Kurve nicht als Beweis dafür, dass der Test richtig ausgeführt wurde.
6. Lassen Sie den Assistenten abschließen und die Untersuchung speichern.

Die genauen Schritte hängen von der Untersuchung ab; jeder Test hat eine eigene Seite unter Messungen, beginnend mit [Vor jeder Messung](/de/measure/before-every-measurement/).

## 5. Free Recording: für jede andere Aufgabe

1. Wählen Sie **Free Recording** auf **Home** oder verwenden Sie die Live-Ansicht, die sich beim Start von Studio öffnet.
2. Legen Sie vor der Aufnahme Aufgabe, Aufbau, Anweisung, Start, Ende und Gründe für eine Wiederholung fest.
3. Wählen Sie **Platform 1**, **Platform 2** oder **Combined** für die Anzeige.
4. Blenden Sie **Fx**, **Fy**, **Fz**, **Mx**, **My**, **Mz**, **3D** oder COP nach Bedarf ein oder aus.
5. Verwenden Sie Zoom und Zurücksetzen, um genauer hinzusehen. Sie ändern nur die Ansicht; sie sagen Ihnen nicht, ob ein Versuch gut ist.
6. Starten Sie die Aufnahme, wenn alles bereit ist, und stoppen Sie zum geplanten Ende.
7. Schreiben Sie so viel in die Notizen, dass jemand anderes versteht, was Sie aufgenommen haben.

## 6. View: die gespeicherte Untersuchung prüfen

![Bildschirm View mit Liste der Untersuchungen, Details, Wiedergabesteuerung, Werten, Diagrammen und Notizen](/img/old/movetrics-support-v2-review-ad25d226349a.webp)

1. Öffnen Sie **View**. Die letzte Untersuchung kann sich von selbst öffnen.
2. Prüfen Sie Projekt, Proband, Art der Untersuchung, Datum und Uhrzeit, Dauer und Konfiguration.
3. Tragen Sie den Untersucher ein oder prüfen Sie ihn, und schreiben Sie kurze, sachliche Notizen.
4. Gehen Sie die Aufnahme mit Wiedergabe und Pause, Zeitschieberegler, Zoom und Zurücksetzen durch.
5. Wählen Sie **Combined** oder eine Platte, um deren Kanäle zu sehen.
6. Die angezeigten genauen Werte gelten nur für die aktuelle Zeitposition.
7. Notieren Sie alles, was anders lief: eine Unterbrechung, Hilfe durch jemanden, einen unerwarteten Kontakt oder warum Sie wiederholen.
8. Erstellen oder teilen Sie einen Bericht erst, nachdem eine qualifizierte Person entschieden hat, dass die Untersuchung für ihren Zweck geeignet ist.

## 7. Den Bericht erstellen

1. Lassen Sie die Untersuchung in **View** ausgewählt.
2. Verbinden Sie den Computer mit dem Internet.
3. Wählen Sie **Generate report**.
4. Warten Sie. Studio zeigt an, dass der Bericht erstellt wird, und reagiert möglicherweise nicht, bis er fertig ist.
5. **Report** öffnet sich, wenn er fertig ist.
6. Schlägt es fehl, behalten Sie die Untersuchung, prüfen Sie die Internetverbindung und versuchen Sie es erneut aus **View**. Ein Problem mit dem Bericht bedeutet nie, dass Sie die Messung wiederholen müssen.

## 8. Report: prüfen und speichern

![Reiter Report mit dem erstellten Bericht, Navigation, Zoom und Speichern-Steuerung](/img/old/movetrics-support-v2-studio-report-view-0232c07d4f92.webp)

1. Prüfen Sie, ob Proband und Untersuchung zur gespeicherten Untersuchung passen.
2. Gehen Sie durch, was der Bericht zeigt: Glossar, Namen der Kennwerte, Werte, Einheiten, Tabellen, Diagrammtitel, Achsen, Legenden, Plattenbezeichnungen, COP-Ansichten und Phasenbezeichnungen.
3. Behandeln Sie alle Werte und Bereiche als das, was die Software berechnet hat. Dieser Leitfaden prüft sie nicht.
4. Lesen Sie den KI-Text zuletzt. Prüfen Sie jede Aussage anhand der Werte, Diagramme, Konfiguration und Ihrer Notizen.
5. Entfernen Sie Text, der falsch, unbelegt, medizinisch oder zu sicher ist oder nicht zur Situation passt, oder verwenden Sie ihn nicht.
6. Speichern Sie das PDF mit der Speichern-Steuerung dort, wo Ihre Organisation Berichte aufbewahrt.
7. Befolgen Sie die Regeln Ihrer Organisation zu Zugriff, Aufbewahrung und Weitergabe, bevor Sie es an jemanden senden.

## 9. Preferences: wenig ändern

![Bildschirm Preferences mit den Bereichen für Oberfläche, Verbindung und About](/img/old/movetrics-support-v2-preferences-31f61b9f0623.webp)

1. Öffnen Sie **Preferences** nur, wenn keine Messung und kein Bericht läuft.
2. Ändern Sie Anzeigeoptionen wie Tooltips, Dezimalstellen oder Diagrammdarstellung nur, wenn Sie wissen, was sie bewirken, und Ihr Standort es erlaubt.
3. Unter **About** finden Sie die installierte Studio-Version für eine Support-Anfrage.
4. Lassen Sie Optionen für seriellen Anschluss, USB, WLAN, Bluetooth, Analog, FDT, Firmware, Kalibrierung und Service unverändert, außer wir bitten Sie darum und sagen Ihnen, wie.
5. Starten Sie Studio neu, wenn es meldet, dass eine Änderung das erfordert.

## Halten Sie an und prüfen Sie, wenn

- die Platten auf dem Boden nicht zur gewählten Konfiguration passen.
- das falsche Projekt, der falsche Proband oder die falsche Untersuchung gewählt ist.
- während des Nullabgleichs eine Platte berührt wurde.
- die Person etwas anderes getan hat als die Anweisung oder der geplante Test vorsah.
- die Aufnahme unterbrochen wurde, einen unerwarteten Kontakt enthält oder Sie nicht sicher sind, welcher Versuch es ist.
- Angaben, Tabelle, Diagramm, Plattenbezeichnung, Phase oder KI-Aussage eines Berichts nicht zur gespeicherten Untersuchung passen.
- Studio nach Kalibrierung, Firmware, einer Datenbankmigration, Lizenzierung oder einem anderen Service-Schritt fragt. Wenden Sie sich an den Support.

## Wenn etwas schiefgeht

- **Studio startet nicht richtig:** Verbinden Sie das FDT per USB-C, bevor Sie Studio starten. Schließen Sie Studio, nur wenn nichts läuft, und öffnen Sie es erneut.
- **Keine oder unruhige Signale:** Halten Sie an, bevor Sie aufnehmen. Prüfen Sie die Kabel, ob die Platten leer sind, ob ein Kabel an einer Platte zieht, und die Konfiguration. Versuchen Sie nicht zu kalibrieren.
- **Der Assistent geht nicht weiter:** Lesen Sie die Anweisung und sorgen Sie dafür, dass die Platten leer sind oder die Person stillsteht, wie verlangt. [Der Messassistent geht nicht weiter](/de/troubleshooting/measurement-wizard-does-not-advance/)
- **Eine Untersuchung ist unter dem falschen Projekt oder Probanden gespeichert:** Überschreiben oder teilen Sie sie nicht. Behalten Sie sie und notieren Sie die Verwechslung.
- **Der Bericht wird nicht erstellt:** Prüfen Sie die Internetverbindung, behalten Sie die Untersuchung und versuchen Sie es erneut aus **View**, sobald der aktuelle Schritt beendet ist. [Der Bericht wird nicht erstellt oder öffnet sich nicht](/de/troubleshooting/report-does-not-generate/)
- **Der Bericht sieht falsch aus:** Verwenden oder teilen Sie ihn nicht. Behalten Sie Untersuchung und Bericht, machen Sie Screenshots, notieren Sie die installierte Version und die genaue Meldung und [wenden Sie sich an den Support](/de/contact/).

Verwandt: [Projekt und Probanden anlegen oder auswählen](/de/apps/studio/project-and-subject/) · [Dem Messassistenten folgen](/de/apps/studio/measurement-wizard/) · [Bericht erstellen und speichern](/de/results/generate-and-save-a-report/)
