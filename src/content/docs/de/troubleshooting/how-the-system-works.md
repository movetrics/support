---
title: "So funktioniert das System: Ursachen finden"
description: "Finden Sie die Ursache eines Problems, das kein anderer Artikel beschreibt: die Kette vom Boden bis zum Ergebnis, was immer gelten muss, und schnelle Tests, die die Ursache eingrenzen."
sidebar:
  order: 14
---

Verwenden Sie diese Seite, wenn kein anderer Artikel zu Ihrem Problem passt oder seine Schritte nicht geholfen haben. Sie erklärt, wie das System funktioniert, damit Sie, eine Technikerin oder ein Techniker oder Ihr KI-Assistent die Ursache finden können. Bekannte Probleme lösen Sie schneller über [Ihr Problem finden](/de/troubleshooting/start-here/).

Jede Prüfung auf dieser Seite ist ungefährlich und leicht rückgängig zu machen. Öffnen Sie nie eine Kraftmessplatte oder das FDT (Force Data Terminal), und lassen Sie **Calibrate** in Studio unberührt.

## Die Kette vom Boden bis zum Ergebnis

Eine Zahl auf dem Bildschirm hat jedes Glied dieser Kette durchlaufen. Ein Fehler in einem Glied zeigt sich in allem, was danach kommt.

| Glied | Was es tut | Wie ein Fehler hier aussieht |
|---|---|---|
| 1. Boden und Umgebung | Trägt die Platte | Zittern oder langsames Driften, auch wenn niemand auf der Platte steht |
| 2. Last auf der Platte | Alles, was auf die Oberseite drückt | Zu wenig: Ein Teil der Last geht an der Platte vorbei, zum Beispiel in den Boden, eine Matte, eine Wand oder die Nachbarplatte. Zu viel: Etwas anderes berührt die Platte |
| 3. Sensoren in der Platte | Wandeln Kraft in ein Signal um | Eine Platte misst falsch, in jeder Software gleich |
| 4. Nullabgleich (Tara) | Legt fest, was „nichts darauf“ bedeutet | Bei jeder Last um denselben Betrag falsch |
| 5. Plattenkabel | Versorgen die Platten mit Strom und übertragen ihre Daten, von Platte zu Platte | Eine Platte fehlt, ist eingefroren oder rauscht, oft zusammen mit den Platten dahinter |
| 6. FDT | Versorgt alle Platten und liest sie mit einer gemeinsamen Uhr aus | Alle Platten sind betroffen |
| 7. USB-C oder Bluetooth | Überträgt die Daten an Ihr Gerät | FDT nicht gefunden, Lücken oder Verbindungsabbrüche. Die Kräfte, die ankommen, stimmen |
| 8. Ihr Gerät | Führt die Software aus | Dasselbe System funktioniert mit einem anderen Gerät |
| 9. Einstellungen | Legen fest, welche Platte wo liegt, was links und rechts und wo vorne ist | Saubere Kurven, aber Seiten, Richtungen oder Plattenanordnung sind falsch |
| 10. Berechnung | Macht aus den Kurven Ergebnisse | Die Kurven stimmen, ein Ergebnis nicht |

Zwei Fragen schließen oft die halbe Kette aus:

- **Eine Platte oder alle Platten?** Eine Platte weist auf die Glieder 1 bis 5 und auf ihre Einstellungen hin. Alle Platten zugleich weisen auf das FDT, das erste Kabel, die Verbindung, das Gerät oder die Software hin.
- **Ein Gerät oder jedes Gerät?** Zeigt ein zweites Smartphone oder ein zweiter Computer denselben Fehler, liegt es nicht am ersten Gerät.

## Was immer gelten muss

Das folgt aus der Physik. Gilt einer dieser Punkte nicht, wissen Sie, wo Sie suchen müssen.

1. **Eine leere, gerade genullte Platte zeigt ungefähr null an.** Ein paar Newton nach oben und unten sind normal.
2. **Eine Person, die still steht, belastet die Platten mit ihrem ganzen Gewicht,** egal, wie sie es verteilt. Ein Kilogramm entspricht 9,81 N, 80 kg ergeben also zusammen etwa 785 N. Verlagert sie ihr Gewicht von einem Fuß auf den anderen, ändern sich die Anteile, nicht die Summe.
3. **Ein Nullabgleich mit etwas auf der Platte ist um dieses Gewicht falsch.** Leer zeigt die Platte dann minus dieses Gewicht an, und jede Last erscheint um denselben Betrag zu niedrig.
4. **In der Luft ist die Summe null.** Zeigt die Kurve einen anderen Wert, während die Person in der Luft ist, ist der Nullabgleich um diesen Wert falsch.
5. **Von ruhigem Stand zu ruhigem Stand ist der Mittelwert der Summe das Körpergewicht,** was auch immer dazwischen geschieht, auch bei einem Sprung.
6. **Die seitlichen Kräfte einer still stehenden Person ergeben zusammen ungefähr null.** Eine einzelne Platte kann etwas anzeigen, weil die Füße leicht auseinanderdrücken. Bleibt die Summe deutlich seitlich, ist der Boden schräg, oder die Person oder eine Platte berührt etwas.
7. **Eine funktionierende Platte reagiert auf jede Berührung.** Eine Linie, die immer genau denselben Wert behält, auch wenn Sie auf die Platte klopfen, ist keine Messung: Von dieser Platte kommen keine neuen Daten an.
8. **Eine langsame Anzeige verschiebt die Aufnahme nicht.** Das FDT versieht jeden Messwert mit der Zeit. Auch wenn die Live-Ansicht nachhinkt, kann die Aufnahme gut sein.

## Falscher Nullabgleich oder falsche Skala?

Stimmt das Gewicht nicht, vergleichen Sie eine leichte mit einer schweren Last, zum Beispiel eine Person mit bekanntem Gewicht ohne und mit einem vollen Rucksack, den Sie gewogen haben.

- **Beide Male um denselben Betrag falsch:** der Nullabgleich. Räumen Sie die Platten frei, nullen Sie erneut und prüfen Sie, was die Platten berührt.
- **Beide Male um denselben Anteil falsch, etwa um 5 %:** die Skala. Prüfen Sie die Einheit (N, kg oder lb), die Waage, mit der Sie vergleichen, und in der App die Kalibrierung mit dem Körpergewicht auf diesem Smartphone. Bleibt der Fehler, [wenden Sie sich an den Support](/de/contact/).
- **Jedes Mal anders:** Etwas bewegt sich oder berührt die Platte. Prüfen Sie den Boden, die Füße, Matten, Kabel und wie ruhig die Person steht.

## Tests, die die Ursache eingrenzen

Ändern Sie immer nur eine Sache. Bringt eine Änderung nichts, machen Sie sie rückgängig.

| Test | Was er Ihnen sagt |
|---|---|
| **Klopfen** Sie mit der Hand auf jede Platte und beobachten Sie ihre Linie. | Die Linie reagiert: Diese Platte und ihr Kabel liefern Daten. Keine Reaktion: Prüfen Sie die Plattenkabel und welche Platte der Bildschirm zeigt. |
| **Dieselbe Person, eine Platte nach der anderen.** Sie steht mit beiden Füßen still auf Platte 1, dann auf Platte 2. | Beide sollten etwa dasselbe anzeigen. Weicht eine deutlich ab, liegt es an dieser Platte, ihrem Nullabgleich oder daran, was sie berührt. |
| **Umdrehen.** Die Person steht auf beiden Platten und dreht sich dann um, sodass die Füße die Platten tauschen. | Der Unterschied wandert mit dem Fuß: Er kommt davon, wie die Person steht. Er bleibt bei der Platte: Er kommt von der Platte oder ihrem Nullabgleich. |
| **Plattenkabel untereinander tauschen.** Vorher das FDT ausschalten; beim Einschalten sind die Platten leer. | Der Fehler wandert, betrifft mehr Platten oder verschwindet: Es ist ein Kabel oder ein lockerer Stecker. Er bleibt genau gleich: Es sind nicht die Kabel. |
| **Eine Platte allein.** FDT ausschalten und nur eine Platte anschließen, mit dem Kabel, das funktioniert. Danach die andere Platte. | Zeigt, ob eine der Platten den Fehler verursacht oder ob er nur mit beiden auftritt. Die Software meldet dabei eventuell eine fehlende Platte; das ist hier zu erwarten. |
| **Ein anderes Gerät** oder Bluetooth statt USB-C. Schließen Sie die Software auf dem ersten Gerät. | Der Fehler ist weg: Sehen Sie sich das erste Gerät, sein Kabel oder seine Einstellungen an. Er bleibt: Sehen Sie sich das FDT und die Platten an. |
| **Nur Akku.** Ziehen Sie das 12-V-Netzteil ab und auch das Ladegerät des Laptops. | Zitternde Linien werden ruhig: Die Störung kommt über die Stromversorgung. Probieren Sie eine andere Steckdose oder ein anderes Ladegerät. |
| **Ruhiger Raum.** Leere Platten, alle stehen still, Ventilatoren, Laufbänder und Maschinen sind aus. | Die Linien werden ruhig: Die Platten messen Schwingungen des Bodens. Stellen Sie sie an eine festere Stelle. |
| **Auf frischer Tat.** Eine Person beobachtet die Linie, eine zweite den Raum, die Kabel und die Personen. Vergleichen Sie jedes Mal, wenn es passiert. | Was im selben Moment geschieht, ist die wahrscheinliche Ursache: Eine Tür fällt zu, ein Tisch bewegt sich, jemand tritt heran, ein Gerät läuft an. |
| **Live oder gespeichert?** Öffnen Sie die Aufnahme und sehen Sie sich denselben Moment an. | Die gespeicherte Kurve ist in Ordnung: Nur die Anzeige hatte das Problem. |

Eine Platte behält ihre Nummer, egal, an welcher Stelle der Kabelkette sie sitzt. Tauschen Sie die Reihenfolge der Platten, wird aus Platte 1 nicht Platte 2.

Hat es früher funktioniert, stellen Sie den damaligen Zustand wieder her: derselbe Ort, dasselbe Kabel, dasselbe Gerät, dieselben Einstellungen. Funktioniert es so, ändern Sie eine Sache nach der anderen zurück, bis der Fehler wieder auftritt.

Tritt es nur zu bestimmten Zeiten, an bestimmten Tagen oder bei bestimmten Personen auf, fragen Sie zuerst, was dann anders ist: Was läuft, steht, bewegt sich oder wird anders gemacht, auch im Raum nebenan?

## Leicht zu übersehen

**Das FDT wird nicht gefunden**

- Auf der Rückseite des FDT gibt es drei USB-C-Buchsen. Nur **PC / COM** ist für Ihren Computer.
- Das Kabel lädt, überträgt aber keine Daten. Testen Sie es mit etwas, das Daten braucht, zum Beispiel beim Kopieren einer Datei von einem Smartphone.
- Ein Smartphone in der Nähe, in einer Tasche oder im Nebenraum, hat sich von selbst mit dem FDT verbunden und belegt es.
- Das Smartphone sucht ein anderes FDT, das es kennt, und dieses ist ausgeschaltet.
- Ein Firmencomputer sperrt neue USB- oder serielle Geräte. Versuchen Sie es mit einem privaten Computer und fragen Sie dann Ihre IT-Abteilung.
- Zwischen FDT und Computer steckt eine Dockingstation oder ein Monitor mit USB-Buchsen.

**Das Gewicht stimmt nicht**

- Die Personenwaage zeigt falsch an. Viele Waagen messen auf Teppich falsch. Vergleichen Sie auf hartem Boden, in derselben Kleidung und denselben Schuhen.
- Eine Ferse oder Zehen stehen teilweise auf dem Boden oder auf der Nachbarplatte.
- Eine Matte liegt über zwei Platten oder über dem Rand einer Platte und trägt einen Teil der Last.
- Die Person hält sich fest, zum Beispiel an einem Geländer, einer Wand oder einer Langhantel im Ständer.
- Jemand anderes berührt die Platte, zum Beispiel die testende Person mit einem Fuß am Rand.
- Jemand ist auf die Platte gestiegen, bevor der Nullabgleich fertig war.
- Zwei Smartphones zeigen verschiedene Gewichte an: Eine Kalibrierung mit dem Körpergewicht gilt nur auf dem Smartphone, auf dem sie gemacht wurde.

**Die Linien zittern, driften oder frieren ein**

- Jemand geht auf einem Holzboden vorbei, oder ein Ventilator, ein Laufband, eine Waschmaschine oder der Straßenverkehr lässt ihn schwingen.
- Sonne, eine Heizung, eine Fußbodenheizung oder ein offenes Fenster ändert die Temperatur einer Platte.
- Eine Platte bleibt bei dem Wert stehen, den sie hatte, als sich ihr Kabel löste, auch nachdem die Person heruntergestiegen ist.
- Eine Platte fehlt, weil die Aufnahme wenige Sekunden nach dem Einschalten begonnen hat. Warten Sie zehn Sekunden und starten Sie erneut.
- Selten: In der letzten Platte steckt ein übriges Kabel, dessen anderes Ende lose liegt. Ziehen Sie es ab, bei ausgeschaltetem FDT.

**Links und rechts oder vorne und hinten sehen falsch aus**

- Die Platten haben die Plätze getauscht, oder eine wurde gedreht, und die Anordnung in der Software ist gleich geblieben.
- Die Person steht andersherum.

**Ein Ergebnis passt nicht zu einem anderen Gerät**

- Die beiden Geräte verwenden verschiedene Methoden. Eine Sprunghöhe aus der Zeit in der Luft fällt höher aus, wenn die Person mit gebeugten Beinen landet. Eine Sprunghöhe aus der Kraftkurve hängt davon ab, dass die Person am Anfang still steht.
- Die Bewegung war nicht dieselbe: Arme, Tiefe, Schuhe oder ein kleines zusätzliches Ausholen.

**Lücken, oder die Verbindung bricht ab**

- Der Akku des FDT ist schwach, der Laptop spart Strom an den USB-Anschlüssen, oder der Bildschirm des Smartphones sperrt sich.
- Ein zweites Gerät verbindet sich und übernimmt die Daten.
- Nur zu bestimmten Zeiten: viele Funkgeräte in der Nähe, zum Beispiel Pulsgurte und Kopfhörer eines Kurses nebenan. USB-C ist davon nicht betroffen.

## Aufhören und uns schreiben

Verwenden Sie das System nicht weiter, wenn etwas heiß, nass, aufgebläht oder gerissen ist, riecht oder heruntergefallen ist. Ziehen Sie den Stecker, wenn das gefahrlos möglich ist.

Wenden Sie sich an den Support, wenn zwei oder drei dieser Tests die Ursache nicht gezeigt haben oder wenn sie auf eine Platte oder das FDT selbst hinweisen. Schreiben Sie uns, welche Tests Sie gemacht haben und was jeder ergeben hat, damit niemand von vorne anfangen muss. [Eine hilfreiche Support-Anfrage vorbereiten](/de/contact/prepare-a-support-request/)

Siehe auch: [Ihr Problem finden](/de/troubleshooting/start-here/) · [Nullabgleich und Kalibrierung: der Unterschied](/de/hardware/tare-and-calibration/) · [Claude oder ChatGPT zu Movetrics fragen](/de/start/ask-ai/)
