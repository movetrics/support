---
title: "Fragen und Antworten zu Studio"
description: "Klare Antworten auf die häufigsten Fragen zu Movetrics Studio, vom Fenster, das den Bildschirm verdeckt, bis zum Probanden, der sich von selbst ändert."
sidebar:
  order: 2
  label: Fragen und Antworten
---

Nutzen Sie die Suche Ihres Browsers (Strg+F) oder die Suche oben. Jede Antwort verweist auf den ausführlichen Artikel.

## Studio starten

### Warum öffnet Studio mit Measure und einer Free Recording?
So startet Studio. Wenige Sekunden nach dem Startbild öffnet es eine **Free Recording** unter **Measure** und nullt die Platten. Halten Sie die Platten leer, während Studio startet. Für einen geführten Test drücken Sie **Abort** und wählen den Test unter **Home**.

### Warum ist der Tab Measure grau?
**Measure** ist nur aktiv, während eine Untersuchung läuft. Starten Sie eine mit einer Kachel unter **Home**.

### Was ist das Fenster mit dem großen Text, das meinen Bildschirm verdeckt?
Das ist das **Subject Display**: die Anweisungen und die Platten, groß dargestellt für die Person, die getestet wird. Stellen Sie es auf einen zweiten Bildschirm, der zu ihr zeigt, oder minimieren Sie es. [Das Fenster Subject Display](/de/apps/studio/subject-display/)

### Welche Kachel ist welcher Test?

[![Die acht Untersuchungskacheln unter Home, nummeriert von 1 bis 8 in zwei Reihen zu vier.](/img/studio/home-exam-tiles.webp)](/img/studio/home-exam-tiles.webp)

| Kachel | Test | In der Kopfzeile als |
|---|---|---|
| 1 | Countermovement Jump | **CMJ** |
| 2 | Drop Jump | **Drop Jump** |
| 3 | Squat Jump | **Squat Jump** |
| 4 | Gang | **Gait** |
| 5 | Aufstehen vom Stuhl | **Sit-to-Stand** |
| 6 | Gleichgewicht | **Balance** |
| 7 | Freie Aufnahme | **Free Recording** |
| 8 | Keine Funktion | Ein Klick bewirkt nichts. |

### Ich habe auf eine Kachel geklickt, und nichts ist passiert.
Klicken Sie noch einmal. Hatte ein anderes Fenster den Fokus, zum Beispiel das Subject Display, holt der erste Klick nur das Studio-Fenster nach vorne.

### Studio meldet „Movetrics Studio è già in esecuzione!“
Studio ist schon geöffnet, und Windows wollte es ein zweites Mal starten. Die Meldung ist immer italienisch, egal welche Sprache Sie verwenden. Klicken Sie auf **OK** und dann in der Windows-Taskleiste auf die Schaltfläche von Movetrics Studio, um das offene Fenster zurückzuholen. [Studio meldet, dass es bereits läuft](/de/troubleshooting/studio-already-running/)

### Was ist der „controller“ in den Meldungen von Studio?
Das FDT (Force Data Terminal). Meldungen wie „Controller not connected“ bedeuten, dass Studio das FDT nicht erreicht. [Das FDT wird nicht erkannt](/de/troubleshooting/fdt-not-detected/)

### Studio hat sich ohne Rückfrage geschlossen.
**Exit** und das × oben rechts im Fenster schließen Studio sofort. Gespeicherte Untersuchungen bleiben erhalten. Klicken Sie unter **View** auf **Save Notes**, bevor Sie Studio schließen.

## Projekte und Probanden

### Warum fehlt mein neuer Proband in der Liste unter Home?
Home zeigt nur die Probanden, die mit dem gewählten Projekt verknüpft sind, und ein neuer Proband wird nicht von selbst verknüpft. Öffnen Sie unter **Database** die Probandenverwaltung, wählen Sie den Probanden, klicken Sie auf **Link to current project** und speichern Sie das Projekt, wenn Studio fragt. [Proband anlegen und verknüpfen](/de/apps/studio/project-and-subject/#proband-anlegen)

### Warum hat sich der Proband unter Home von selbst geändert?
Wenn Sie unter **View** eine Untersuchung auswählen, wird deren Proband zum aktiven Probanden, in der Kopfzeile und unter **Home**. Das passiert auch, wenn die Schaltfläche **View** im **Exam recorder** den Tab **View** öffnet. Öffnen Sie vor dem nächsten Test **Home** und wählen Sie den richtigen Probanden erneut.

### Warum wählt Studio nach einem Neustart einen anderen Probanden?
Nach dem Start zeigt **Home** das erste Projekt der Liste und den Probanden, der mit diesem Projekt gespeichert ist (**Database** › **Project Details** › **Subject**). Wählen Sie vor dem ersten Test das Projekt und den Probanden, die Sie brauchen.

### Wie gebe ich ein Geburtsdatum ein?
Klicken Sie auf den Pfeil rechts neben **Birth Date**, um den Kalender zu öffnen. Klicken Sie auf das Jahr und tippen Sie es ein, klicken Sie auf den Monat und wählen Sie ihn aus der Liste, dann klicken Sie auf den Tag. Tippen im Datumsfeld selbst ändert das Datum nicht. [Proband anlegen](/de/apps/studio/project-and-subject/#proband-anlegen)

### Was bedeuten die Kettensymbole in den Listen?
Ein Kettensymbol markiert die Probanden oder die Konfiguration, die mit dem aktuellen Projekt verknüpft sind.

### Warum ist Show Exams grau?
Der gewählte Proband hat noch keine Untersuchungen.

### Eine Untersuchung wurde unter dem falschen Probanden gespeichert. Kann ich sie verschieben?
Studio hat keine Funktion, um eine Untersuchung einem anderen Probanden zuzuordnen. Behalten Sie sie, notieren Sie die Verwechslung in ihren Notizen unter **View**, klicken Sie auf **Save Notes** und [wenden Sie sich an den Support](/de/contact/).

## Messen

### Warum kann ich nicht auf Record klicken?
In den geführten Tests (CMJ, Drop Jump, Squat Jump, Gang, Aufstehen vom Stuhl, Gleichgewicht) steuert Studio die Aufnahme selbst, daher bleibt **Record** grau. Nur in einer **Free Recording** klicken Sie selbst auf **Record** und **Stop**. [Die geführten Schritte](/de/apps/studio/measurement-wizard/)

### Die Gang-Aufnahme hat begonnen, bevor die Person losging.
Bei **Gait** beginnt die Aufnahme, sobald der Nullabgleich endet, und der Bildschirm zeigt „Step 2/3 — Walk!“. Bitten Sie die Person bei dieser Anweisung, über die Platten zu gehen.

### Was macht Abort?
Vor Beginn der Aufnahme bricht **Abort** den Test ab und kehrt zu **Home** zurück; nichts wird gespeichert. Während einer Aufnahme beendet **Abort** sie und speichert die Untersuchung; die Statusleiste meldet „Recording complete — exam saved“. Studio fragt in keinem der Fälle nach.

### Warum zeigt die Uhr eine Zeit, bevor ich etwas aufgenommen habe?
Die Uhr behält die Länge der letzten Aufnahme, bis die nächste beginnt.

### Was bedeutet „(Comb)“ hinter einem Diagrammnamen?
**Combined**: die Platten zusammen. Wählen Sie über den Diagrammen **Platform 1** oder **Platform 2**, um eine Platte allein zu sehen.

### Warum hat die laufende Linie eine Lücke?
Vor der Aufnahme zeigen die Diagramme eine fortlaufende Live-Vorschau der letzten 10 Sekunden. Die Lücke ist die Stelle, an der der neueste Wert gezeichnet wird.

## Prüfen und exportieren

### Eine leere Platte zeigt unter View große Ausschläge.
Die Diagramme skalieren auf die Daten. Steht niemand auf den Platten, schrumpft die Skala auf wenige Newton, sodass normales elektrisches Rauschen groß aussieht. Lesen Sie die Achsenwerte.

### Studio fragt „You have unsaved changes on this exam.“
Sie haben den Untersucher oder die Notizen geändert und eine andere Untersuchung gewählt. Klicken Sie auf **Save**, um die Änderungen zu behalten, auf **Discard**, um sie zu verwerfen, oder auf **Cancel**, um zu bleiben. Klicken Sie nach dem Tippen auf **Save Notes**, dann kommt die Frage nicht.

### Wie exportiere ich mehrere Untersuchungen auf einmal?
Halten Sie Strg gedrückt und klicken Sie in der Liste auf jede Untersuchung, dann auf **CSV** oder **C3D**. [Exportieren, importieren und löschen](/de/apps/studio/export-import-delete/)

### Welche Dateien erzeugt ein Export?
Ein CSV-Export erzeugt zwei oder drei Dateien: eine auf `-channels.csv` mit den Messwerten, eine auf `-details.csv` mit den Angaben zur Untersuchung und bei neueren Studio-Versionen eine auf `-configuration.csv` mit dem Plattenlayout. Ein C3D-Export erzeugt eine `.c3d`-Datei. [Exportieren, importieren und löschen](/de/apps/studio/export-import-delete/)

### Warum ist Generate report grau?
Es ist mehr als eine Untersuchung ausgewählt. Wählen Sie eine.

### Generate report scheitert mit „SSL handshake failed: The certificate has expired“.
Der Berichtsdienst hat ein Problem auf unserer Seite. Ihre Untersuchung ist sicher. Wiederholen Sie die Messung nicht; [wenden Sie sich an den Support](/de/contact/) und versuchen Sie es später erneut. [Der Bericht wird nicht erstellt](/de/troubleshooting/report-does-not-generate/)

## Einstellungen

### Ich habe eine Einstellung geändert, und nichts ist passiert.
Änderungen unter **Preferences** wirken erst nach einem Neustart. Klicken Sie auf **Exit**, halten Sie die Platten leer und starten Sie Studio erneut.

### Wie ändere ich die Sprache von Studio?
**Preferences** › **Language** › English, Deutsch, Español de España, Français oder Italiano wählen › Studio neu starten. [Preferences](/de/apps/studio/preferences/)

### Wofür ist die Schaltfläche Calibrate?
In Studio übernimmt Movetrics die Kalibrierung, bei der Auslieferung und bei jedem TRU Check. Wenn Sie **Platform Calibration** versehentlich öffnen, schließen Sie es mit seinem ×, ohne etwas anderes zu drücken. [Plattenkonfiguration](/de/apps/studio/plate-configuration/#calibrate-ist-für-den-movetrics-service)

Siehe auch: [Erste Schritte mit Movetrics Studio](/de/apps/studio/start-here/) · [Problem finden](/de/troubleshooting/start-here/)
