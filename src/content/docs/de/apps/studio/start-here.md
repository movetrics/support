---
title: "Erste Schritte mit Movetrics Studio"
description: "Was Studio ist, wie sein Fenster aufgebaut ist und die fünf Dinge, die Sie vor der ersten Sitzung wissen sollten."
sidebar:
  order: 1
---

Movetrics Studio ist die Windows-Software für die Kraftmessplatten F1-3D. Die Platten sind mit dem FDT (Force Data Terminal) verbunden, das FDT mit einem USB-C-Kabel mit dem Computer. In seinen Meldungen nennt Studio das FDT **controller**.

![Die Platten sind mit dem FDT verbunden, das FDT mit einem Windows-Computer mit Movetrics Studio. In Studio wählen Sie unter Home aus, messen unter Measure, prüfen unter View und speichern unter Report.](/img/diagrams/studio-overview.de.svg)

Alle Bildschirme in einer Datei, zum Ausdrucken oder ohne Internet: [Leitfaden zu Studio und App (PDF, 4 MB)](/downloads/movetrics-studio-und-app-leitfaden.pdf).

## Das Fenster auf einen Blick

Klicken Sie auf einen Screenshot, um ihn in voller Größe zu öffnen.

[![Das Fenster von Movetrics Studio im Tab Home, mit nummerierten Markierungen für Tabs, aktiven Probanden, Exit, Projektliste, Konfiguration, Probandenliste, Edit, Untersuchungskacheln und Statusleiste.](/img/studio/home.webp)](/img/studio/home.webp)

1. **Tabs**: **Home**, **Measure**, **Database**, **View**, **Report** und **Preferences**. **Measure** ist grau, solange keine Untersuchung läuft.
2. **Aktiver Proband**: die Person, unter der die nächste Untersuchung gespeichert wird. Prüfen Sie ihn vor jedem Test.
3. **Exit**: schließt Studio sofort, ohne Rückfrage.
4. **Select a project**: alle Projekte der Datenbank.
5. **Configuration**: die Plattenanordnung des gewählten Projekts. Sie ändern sie unter **Database**.
6. **Subject name**: die Probanden, die mit dem gewählten Projekt verknüpft sind, und **Add a new one…**.
7. **Edit**: öffnet die Probandenverwaltung unter **Database**.
8. **Start exam**: eine Kachel je Test. [Welche Kachel welcher Test ist](/de/apps/studio/faq/#welche-kachel-ist-welcher-test)
9. **Statusleiste**: die Meldungen von Studio, zum Beispiel „Ready“ oder „Recording complete — exam saved“. Lesen Sie sie nach jeder Aktion.

## Wofür jeder Tab da ist

| Tab | Dafür | Ausführliche Anleitung |
|---|---|---|
| **Home** | Projekt, Proband und Test wählen | [Ihre erste Messung](/de/apps/studio/first-measurement/) |
| **Measure** | den geführten Schritten folgen, Live-Signale beobachten, aufnehmen | [Der Bildschirm Measure](/de/apps/studio/live-and-recording-views/) · [Die geführten Schritte](/de/apps/studio/measurement-wizard/) |
| **Database** | Projekte, Probanden und Plattenkonfigurationen verwalten | [Projekte und Probanden](/de/apps/studio/project-and-subject/) · [Plattenkonfiguration](/de/apps/studio/plate-configuration/) |
| **View** | Untersuchung abspielen, Notizen ergänzen, exportieren, Bericht starten | [Untersuchung prüfen](/de/apps/studio/review-and-annotate/) · [Exportieren und importieren](/de/apps/studio/export-import-delete/) |
| **Report** | einen erstellten Bericht prüfen und speichern | [Bericht erstellen und speichern](/de/results/generate-and-save-a-report/) |
| **Preferences** | Sprache, Filtereinstellungen, Verbindungen, Anzeige, Version | [Preferences, Einstellung für Einstellung](/de/apps/studio/preferences/) |

## Fünf Dinge, die Sie vor der ersten Sitzung wissen sollten

1. **Halten Sie die Platten leer, während Studio startet.** Studio öffnet beim Start eine Free Recording unter **Measure** und führt innerhalb von Sekunden den Nullabgleich (Tara) durch.
2. **Prüfen Sie vor jedem Test den Probanden unter Home.** Wenn Sie unter **View** eine Untersuchung auswählen, wird deren Person zum aktiven Probanden. [Warum sich der Proband von selbst ändert](/de/apps/studio/faq/#warum-hat-sich-der-proband-unter-home-von-selbst-geändert)
3. **Ein neuer Proband erscheint unter Home erst, wenn Sie ihn mit dem Projekt verknüpfen** und das Projekt speichern. [Proband anlegen und verknüpfen](/de/apps/studio/project-and-subject/#proband-anlegen)
4. **Abort bricht nur vor Beginn der Aufnahme ab.** Während einer Aufnahme beendet **Abort** sie und speichert die Untersuchung.
5. **Exit und das × des Fensters schließen Studio sofort.** Studio fragt nicht nach; speichern Sie Ihre Notizen also vorher.

## Der übliche Ablauf

1. **Home**: Projekt und Proband wählen, dann auf die Kachel des Tests klicken.
2. **Measure**: Platten für den Nullabgleich leer halten, dann jedem Schritt auf dem Bildschirm folgen.
3. **View**: Aufnahme abspielen, mit dem Geschehen vergleichen, Untersucher und Notizen eintragen und auf **Save Notes** klicken.
4. **Report**: den Bericht unter **View** erstellen, prüfen und speichern.

## Nur der Bericht braucht Internet

Messen, Prüfen, Exportieren und alle Einstellungen funktionieren offline. Nur **Generate report** braucht eine Internetverbindung; ohne sie bleibt die Untersuchung gespeichert, und Sie versuchen es später erneut.

![Home, Database, Measure, View und Preferences funktionieren offline. Nur Generate report braucht eine Internetverbindung. Ohne Verbindung bleibt die Untersuchung gespeichert; versuchen Sie es später erneut.](/img/diagrams/studio-offline.de.svg)

Weiter: [Ihre erste Messung in Studio](/de/apps/studio/first-measurement/) · [Fragen und Antworten zu Studio](/de/apps/studio/faq/)
