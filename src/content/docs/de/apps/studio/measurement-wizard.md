---
title: "Die geführten Schritte jedes Tests"
description: "Was Studio bei jedem Schritt zeigt, wie viele Schritte jeder Test hat, wie die Aufnahme beginnt und was Abort bewirkt."
sidebar:
  order: 7
---

Jeder Test, den Sie mit einer Kachel unter **Home** starten, läuft unter **Measure** in nummerierten Schritten ab: „Step 1/6“, „Step 2/6“ und so weiter. Der aktuelle Schritt steht in der Anweisungsleiste unter den Diagrammen und in großer Schrift im [Subject Display](/de/apps/studio/subject-display/).

## Schritt 1 ist immer der Nullabgleich

Jeder Test beginnt mit demselben Schritt: „Please wait until the system has completed the tare measurement before stepping onto the platform.“

- Halten Sie jede Kraftmessplatte leer und unberührt.
- Die Statusleiste zeigt „Controller reset sent. Waiting 3 s“, dann einen Countdown.
- **Abort** ist grau, bis der Nullabgleich (Tara) endet.

## Schritt 2 und wie jeder Test aufnimmt

| Test (Kopfzeile) | Schritte | Schritt 2 lautet | So beginnt die Aufnahme |
|---|---|---|---|
| **CMJ** | 6 | „Please step onto the platform for the system to measure your weight.“ | Studio startet sie; **Record** bleibt grau |
| **Drop Jump** | 6 | „Please step onto the platform for the system to measure your weight.“ | Studio startet sie; **Record** bleibt grau |
| **Squat Jump** | 5 | „Please step onto the platform, assume the squat position and keep still. Recording will start automatically.“ | Studio startet sie, sobald die Person die Hocke hält |
| **Gait** | 3 | „Walk!“ | Läuft bereits: Die Aufnahme beginnt, sobald der Nullabgleich endet |
| **Sit-to-Stand** | 5 | „Please sit down on the chair and place your feet on the platform.“ | Studio startet sie; **Record** bleibt grau |
| **Balance** | 4 | „Please step onto the platform and stand still.“ | Studio startet sie; **Record** bleibt grau |
| **Free Recording** | 4 | „Step onto the platform, then press Record to start recording.“ | Sie klicken auf **Record**, dann auf **Stop** |

Ab Schritt 3 folgen Sie jeder Anweisung, sobald sie erscheint. Jede Testseite beschreibt Aufbau und Anweisung: [CMJ](/de/measure/countermovement-jump/) · [Drop Jump](/de/measure/drop-jump/) · [Squat Jump](/de/measure/squat-jump/) · [Gang](/de/measure/gait/) · [Aufstehen vom Stuhl](/de/measure/sit-to-stand/) · [Gleichgewicht](/de/measure/balance/) · [Freie Aufnahme](/de/measure/free-recording/)

## Woran Sie erkennen, dass Studio aufnimmt

[![Der Tab Measure während einer Gang-Aufnahme: Die Kopfzeile zeigt Gait und eine laufende Uhr, Record ist grau, Stop ist aktiv, die Anweisungsleiste zeigt Walk!, und Abort steht rechts.](/img/studio/measure-recording.webp)](/img/studio/measure-recording.webp)

1. Die Kopfzeile zeigt den Namen des Tests.
2. Die Uhr läuft.
3. **Record** ist grau.
4. **Stop** ist aktiv.
5. Die Anweisungsleiste zeigt den aktuellen Schritt.
6. **Abort** beendet den Test.

In einer Free Recording sieht Schritt 2 so aus, bis Sie auf **Record** (1) klicken:

[![Der untere Teil des Tabs Measure in einer Free Recording bei Schritt 2: Record ist aktiv, Stop ist grau, die Anweisungsleiste zeigt Step 2/4, und Abort steht rechts.](/img/studio/measure-free-step2.webp)](/img/studio/measure-free-step2.webp)

## Die drei Schaltflächen, die einen Test beenden

| Schaltfläche | Vor Beginn der Aufnahme | Während der Aufnahme |
|---|---|---|
| **Abort** | Kehrt zu **Home** zurück. Nichts wird gespeichert. | Beendet die Aufnahme und **speichert** die Untersuchung („Recording complete — exam saved“). |
| **Stop** (Free Recording) | Grau | Beendet die Aufnahme und speichert die Untersuchung. |
| **View** (im **Exam recorder**) | Verlässt den Test ohne Aufnahme und öffnet **View** mit der neuesten Untersuchung. | Grau |

Studio fragt bei keiner davon nach. Das Öffnen von **View** macht außerdem den Probanden der angezeigten Untersuchung zum aktiven Probanden; wählen Sie vor dem nächsten Test unter **Home** wieder den richtigen.

## Wiederholen Sie den Test, wenn

- während des Nullabgleichs etwas eine Platte berührt hat.
- die Person sich bewegt hat, als ein Schritt Stillstand verlangte.
- die Anweisung nicht zu dem passte, was die Person tat.
- Sie während einer Aufnahme **Abort** gedrückt haben: Diese Untersuchung ist gespeichert, schreiben Sie also „abgebrochen“ in ihre Notizen unter **View**.

## Wenn ein Schritt nicht weitergeht

Lesen Sie die Anweisung erneut und bringen Sie Platten und Person in den verlangten Zustand: leer für den Nullabgleich, stillstehend, wenn verlangt, in der Hocke beim Squat Jump. Bleibt er hängen, drücken Sie **Abort**, prüfen **Home** und starten erneut. [Der Messassistent geht nicht weiter](/de/troubleshooting/measurement-wizard-does-not-advance/)

Siehe auch: [Der Bildschirm Measure](/de/apps/studio/live-and-recording-views/) · [Das Fenster Subject Display](/de/apps/studio/subject-display/)
