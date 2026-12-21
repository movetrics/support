---
title: "Untersuchung unter View prüfen"
description: "Eine gespeicherte Untersuchung öffnen, abspielen, genaue Werte ablesen, Untersucher und Notizen ergänzen und speichern."
sidebar:
  order: 9
---

Nutzen Sie **View** direkt nach der Aufnahme, bevor Sie einen Bericht erstellen oder Daten exportieren.

[![Der Tab View mit 16 nummerierten Markierungen: Untersuchungsliste, Werkzeugleiste, Angaben, Untersucher, Notizen, Generate report, Platten-Tabs, Diagramme, Achsensteuerung, Werte, Wiedergabe, Zeitsteuerung, 3D-Ansicht, CoP, 3D-Steuerung und Show-Kästchen.](/img/studio/view.webp)](/img/studio/view.webp)

1. **Exams**: alle gespeicherten Untersuchungen, die neueste zuerst, mit Datum, Uhrzeit und Proband.
2. **Werkzeugleiste**: löschen, als CSV exportieren, als C3D exportieren, importieren, Notizen speichern. [Siehe unten](#die-werkzeugleiste-neben-der-liste)
3. **Exam Details**: Proband, Startdatum und -zeit, Dauer, Untersuchungsart, Konfiguration und Projekt.
4. **Examinator**: die Person, die den Test durchgeführt hat.
5. **Notizen**: freier Text zum Aufbau und zu allem, was anders lief.
6. **Generate report**: erstellt den Bericht zur gewählten Untersuchung (braucht Internet).
7. **Platform 1**, **Platform 2**, **Combined**: welche Platte die Diagramme zeigen.
8. **Diagramme**: ForceX, ForceY, ForceZ und weiter unten MomentX, MomentY, MomentZ. Scrollen Sie im Diagrammbereich, um die Momente zu sehen.
9. **Achsensteuerung Kraft**: ↑ ↓ verschieben, + − vergrößern und verkleinern, = anpassen.
10. **Zeit und Werte**: die Zeit am roten Cursor und die Kräfte (N) und Momente (Nm) in diesem Moment.
11. **Wiedergabe** und **Zeitschieber**: ▶ spielt ab und pausiert; ziehen Sie den Schieber zu einem beliebigen Moment.
12. **Zeitachse**: ← und → verschieben in der Zeit, + und − vergrößern und verkleinern, = zeigt die ganze Aufnahme.
13. **3D View**: die Platten, der Kraftvektor und der Druckmittelpunkt. [Die 3D-Ansicht lesen](/de/apps/studio/3d-view/)
14. **COP**: der Druckmittelpunkt am Cursor in Millimetern. Er zeigt „—“, wenn niemand auf den Platten steht.
15. **3D-Steuerung**: **Reset view**, **Zoom**, **Pitch X**, **Roll Y**, **Yaw Z**, **Show COP path**, **Show axes**, **Show vectors**.
16. **Show**: **Fx**, **Fy**, **Fz**, **Mx**, **My**, **Mz** und **3D** an- oder abhaken, um jedes Diagramm ein- oder auszublenden.

## Eine Untersuchung prüfen

1. Öffnen Sie **View** und klicken Sie unter **Exams** (1) auf die Untersuchung. Die Statusleiste meldet „Exam loaded — ready for playback“.
2. Prüfen Sie jede Zeile von **Exam Details** (3) gegen Ihre Planung. **Exam Type** nennt den Test, zum Beispiel **CMJ Analysis** oder **Static Analysis** für Balance. [Untersuchungsarten](/de/apps/studio/measurement-wizard/#die-untersuchungsart-in-view)
3. Klicken Sie auf ▶ (11), um in Echtzeit abzuspielen. Ein weiterer Klick pausiert.
4. Ziehen Sie den Schieber (11) zu dem Moment, den Sie ablesen möchten. Die Werte (10) und der CoP (14) passen sich an.
5. Wählen Sie **Platform 1** oder **Platform 2** (7), um zu prüfen, ob jede Kraftmessplatte den erwarteten Fuß trug.
6. Für einen genaueren Blick nutzen Sie + an der Zeitachse (12), dann ← und →. Mit = sehen Sie wieder die ganze Aufnahme.

Eine verwendbare Kraftkurve zeigt, was Sie gesehen haben: ruhiges Stehen, die Bewegung und ruhiges Stehen am Ende.

:::caution[Das Auswählen einer Untersuchung ändert den aktiven Probanden]
Die Person der gewählten Untersuchung wird zum aktiven Probanden, in der Kopfzeile und unter **Home**. Öffnen Sie vor dem nächsten Test **Home** und wählen Sie den richtigen Probanden erneut.
:::

## Untersucher und Notizen ergänzen

[![Der Tab View mit ausgefülltem Feld Examinator und Notizen, und die Frage Unsaved Changes mit Save, Discard und Cancel.](/img/studio/view-unsaved-notes.webp)](/img/studio/view-unsaved-notes.webp)

1. Klicken Sie in **Examinator** (1) und tragen Sie den Untersucher ein, zum Beispiel ein Mitarbeiterkürzel.
2. Klicken Sie in das Notizfeld (2) und beschreiben Sie Aufbau, Anweisungen und alles, was anders lief.
3. Klicken Sie auf **Save Notes**, die letzte Schaltfläche der Werkzeugleiste. Studio bestätigt „Changes saved successfully.“

Wählen Sie vor dem Speichern eine andere Untersuchung, fragt Studio „You have unsaved changes on this exam. Do you want to save them?“ (3). Klicken Sie auf **Save**, um Ihren Text zu behalten, auf **Discard**, um ihn zu verwerfen, oder auf **Cancel**, um bei der Untersuchung zu bleiben.

Notizen ändern nie das aufgezeichnete Signal.

## Die Werkzeugleiste neben der Liste

[![Die Werkzeugleiste neben der Liste Exams, nummeriert von 1 bis 5: löschen, CSV-Export, C3D-Export, importieren und Notizen speichern.](/img/studio/view-exam-toolbar.webp)](/img/studio/view-exam-toolbar.webp)

1. **Delete**: löscht die gewählte Untersuchung. [Untersuchung löschen](/de/apps/studio/export-import-delete/#untersuchung-löschen)
2. **Export** (CSV): speichert die Untersuchung als CSV-Dateien.
3. **Export to C3D**: speichert sie als C3D-Datei.
4. **Import Exam**: fügt eine Untersuchung aus einem CSV-Export von Studio hinzu.
5. **Save Notes**: speichert Untersucher und Notizen.

[Exportieren, importieren und löschen](/de/apps/studio/export-import-delete/)

## Halten Sie an und prüfen Sie, wenn

- Proband, Untersuchungsart oder Konfiguration unter **Exam Details** falsch sind.
- die Kraftkurve, die Platte unter jedem Fuß oder das Standgewicht keinen Sinn ergeben.
- die Notizen persönliche Angaben enthalten würden, die niemand braucht.

Erstellen Sie keinen Bericht aus einem Versuch, bei dem Sie unsicher sind. Behalten Sie die Untersuchung und notieren Sie den Grund in ihren Notizen.

Siehe auch: [Entscheiden, ob ein Versuch verwendbar ist](/de/results/decide-whether-a-trial-is-usable/) · [Bericht erstellen und speichern](/de/results/generate-and-save-a-report/)
