---
title: "Projekt und Proband anlegen oder auswählen"
description: "Ein Projekt anlegen, einen Probanden anlegen, das Geburtsdatum eingeben, den Probanden mit dem Projekt verknüpfen und beides unter Home wählen."
sidebar:
  order: 5
---

Jede Untersuchung wird unter einem **Projekt** und einem Probanden (**Subject**, die Person, die Sie messen) gespeichert. Beides verwalten Sie unter **Database** und wählen es für den nächsten Test unter **Home**.

Halten Sie sich an die Regeln Ihrer Organisation für Namen und personenbezogene Daten. Ein Kürzel wie A-07 funktioniert genauso gut wie ein Name und hält Namen aus exportierten Dateinamen heraus.

## Projekt anlegen

[![Der Tab Database nach einem Klick auf New: ein neues Projekt Unnamed in der Liste und sein Name markiert in Project Name, mit den Schaltflächen New und Save.](/img/studio/database-new-project.webp)](/img/studio/database-new-project.webp)

1. Öffnen Sie **Database**.
2. Klicken Sie auf **New** (1), das + oben in der Werkzeugleiste neben **Projects**. Ein Projekt **Unnamed** erscheint in der Liste (2), und sein Name ist in **Project Name** (3) markiert.
3. Tippen Sie den Namen des Projekts.
4. Klicken Sie auf **Save** (4). Studio bestätigt „Project '…' saved successfully.“

Ein neues Projekt startet mit der Konfiguration, die unter **Project Details** steht. Prüfen Sie sie und ändern Sie sie mit **Edit** neben **Configuration**, wenn Ihre Platten anders liegen. [Plattenkonfiguration wählen und prüfen](/de/apps/studio/plate-configuration/)

Zum Umbenennen wählen Sie das Projekt, ändern **Project Name** und klicken auf **Save**. **Clone** kopiert das gewählte Projekt. Nutzen Sie **Delete** nur für ein versehentlich angelegtes Projekt; [fragen Sie uns](/de/contact/), bevor Sie ein Projekt mit Untersuchungen löschen.

## Proband anlegen

[![Die Probandenverwaltung unter Database mit einem neuen, ausgefüllten Probanden: New, die Felder unter Subject Details, das Feld Birth Date und Save subject sind markiert.](/img/studio/subject-new.webp)](/img/studio/subject-new.webp)

1. Öffnen Sie die Probandenverwaltung: Klicken Sie unter **Database** auf **Edit** neben **Subject**. (Oder wählen Sie unter **Home** in **Subject name** den Eintrag **Add a new one…** und klicken Sie auf **Edit**.)
2. Klicken Sie auf **New** (1), das + oben in der Werkzeugleiste. **Subject Details** zeigt ein leeres Formular (2).
3. Füllen Sie **First Name**, **Last Name**, **Height (cm)**, **Weight (Kg)** und **Sex** aus.
4. Stellen Sie **Birth Date** (3) mit dem Kalender ein, wie unten gezeigt.
5. Klicken Sie auf **Save subject** (4). Studio bestätigt „New subject created successfully.“

### Geburtsdatum eingeben

[![Drei Ansichten des Kalenders Birth Date: 1 der geöffnete Kalender, 2 das Jahr zum Eintippen markiert, 3 die Monatsliste.](/img/studio/subject-birth-date.webp)](/img/studio/subject-birth-date.webp)

1. Klicken Sie auf den kleinen Pfeil rechts neben **Birth Date**. Der Kalender öffnet sich (1).
2. Klicken Sie oben auf das Jahr, tippen Sie das Geburtsjahr und drücken Sie die Eingabetaste (2).
3. Klicken Sie oben auf den Monat und wählen Sie ihn aus der Liste (3).
4. Klicken Sie auf den Tag.

Ziffern direkt in das Datumsfeld zu tippen ändert es nicht; nutzen Sie den Kalender.

## Proband mit dem Projekt verknüpfen

Ein neuer Proband ist noch mit **keinem** Projekt verknüpft und erscheint daher nicht unter **Home**.

[![Die Probandenverwaltung mit dem neuen Probanden ausgewählt und einem Kettensymbol vor seinem Namen; Link to current project und Unlink from project sind markiert.](/img/studio/subject-linked.webp)](/img/studio/subject-linked.webp)

1. Klicken Sie in der Probandenverwaltung auf den Probanden in der Liste.
2. Klicken Sie auf **Link to current project** (2). Vor dem Namen erscheint ein Kettensymbol (1).
3. Schließen Sie die Probandenverwaltung mit **Close this window** (das × unten in der Werkzeugleiste).
4. Öffnen Sie **Home**. Studio fragt „There are unsaved changes to project '…'. Do you want to save before leaving?“

[![Die Frage Unsaved Changes mit der Schaltfläche Save als 1 und Discard als 2 markiert.](/img/studio/database-unsaved-project.webp)](/img/studio/database-unsaved-project.webp)

5. Klicken Sie auf **Save** (1). Studio bestätigt, dass das Projekt gespeichert wurde.

**Unlink from project** (3) nimmt den Probanden von der Liste dieses Projekts. Der Probandendatensatz selbst bleibt in der Probandenverwaltung.

## Projekt und Proband für den nächsten Test wählen

1. Öffnen Sie **Home**.
2. Klicken Sie unter **Select a project** auf das Projekt.
3. Öffnen Sie **Subject name** und wählen Sie die Person. Die Liste zeigt **Add a new one…** (1) und die mit diesem Projekt verknüpften Probanden.

[![Die geöffnete Liste Subject name unter Home, mit Add a new one… als 1 markiert und den verknüpften Probanden darunter.](/img/studio/home-subject-list.webp)](/img/studio/home-subject-list.webp)

4. Prüfen Sie den Namen oben rechts im Fenster. Unter dieser Person wird die nächste Untersuchung gespeichert.

:::caution[Der aktive Proband kann sich ändern, ohne dass Sie ihn wählen]
- Wenn Sie unter **View** eine Untersuchung auswählen, wird deren Person zum aktiven Probanden.
- Nach einem Neustart wählt Studio das erste Projekt der Liste und den Probanden, der mit diesem Projekt gespeichert ist.

Prüfen Sie vor jedem Test den Probanden unter **Home**.
:::

## Angaben eines Probanden ändern oder entfernen

1. Klicken Sie in der Probandenverwaltung auf den Probanden.
2. Ändern Sie die Felder unter **Subject Details**.
3. Klicken Sie auf **Save subject**.

**Delete subject** entfernt den Probanden. Nutzen Sie es nur für einen versehentlich angelegten Datensatz und [fragen Sie uns](/de/contact/) vorher, wenn der Proband Untersuchungen hat. **Show Exams** öffnet **View** mit den Untersuchungen dieses Probanden; die Schaltfläche ist grau, solange er keine hat.

## Wenn es nicht funktioniert

Legen Sie keinen zweiten Datensatz an, um ein Problem zu umgehen. Notieren Sie Namen oder Kürzel und was Sie sehen, und [wenden Sie sich an den Support](/de/contact/).

Siehe auch: [Plattenkonfiguration wählen und prüfen](/de/apps/studio/plate-configuration/) · [Berichte und Dateien sicher weitergeben](/de/results/export-pdf-safely/)
