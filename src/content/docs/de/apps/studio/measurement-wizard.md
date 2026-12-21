---
title: "Die geführten Schritte jedes Tests"
description: "Jede Anweisung, die Studio zeigt, Test für Test, was die Person bei jedem Schritt tut, wie die Aufnahme beginnt und endet und was Abort bewirkt."
sidebar:
  order: 7
---

Jeder Test, den Sie mit einer Kachel unter **Home** starten, läuft unter **Measure** in nummerierten Schritten ab: „Step 1/6“, „Step 2/6“ und so weiter. Der aktuelle Schritt steht in der Anweisungsleiste unter den Diagrammen und in großer Schrift im [Subject Display](/de/apps/studio/subject-display/). Studio geht von selbst zum nächsten Schritt, sobald die Person tut, was der Schritt verlangt. In einer Free Recording schalten Sie mit **Record** und **Stop** weiter.

## Schritt 1 ist immer der Nullabgleich

Jeder Test beginnt mit demselben Schritt: „Please wait until the system has completed the tare measurement before stepping onto the platform.“

- Halten Sie jede Kraftmessplatte leer und unberührt.
- Die Statusleiste zeigt „Controller reset sent. Waiting 3 s“, dann einen Countdown.
- **Abort** ist grau, bis der Nullabgleich (Tara) endet.

## Schritt 2 wartet auf ruhiges Stehen

In den Tests CMJ, Drop Jump und Balance verlangt Schritt 2, dass die Person auf die Platten steigt und stillsteht. Studio geht weiter, sobald der Messwert ruhig ist. Die Person bleibt ruhig stehen, und Sie klicken nichts an.

## Jede Anweisung, Test für Test

### CMJ (6 Schritte)

| Schritt | Studio zeigt | Die Person |
|---|---|---|
| 1/6 | „Please wait until the system has completed the tare measurement before stepping onto the platform.“ | Bleibt von den Platten herunter. |
| 2/6 | „Please step onto the platform for the system to measure your weight.“ | Steigt auf, einen Fuß auf jede Platte, und steht still. |
| 3/6 | „Ready for jump...“ | Bleibt still. Die Aufnahme läuft. |
| 4/6 | „Jump!“ | Geht einmal in die Knie, springt senkrecht hoch und landet auf denselben Stellen. |
| 5/6 | „Wait few seconds before stepping out the platform“ | Steht still auf den Platten. |
| 6/6 | „Exam finished.“ | Steigt ab. |

Neuere Studio-Versionen zählen beim CMJ 7 Schritte. Folgen Sie der Anweisung auf dem Bildschirm.

[Countermovement-Jump](/de/measure/countermovement-jump/)

### Drop Jump (6 Schritte)

| Schritt | Studio zeigt | Die Person |
|---|---|---|
| 1/6 | „Please wait until the system has completed the tare measurement before stepping onto the platform.“ | Bleibt von den Platten herunter. |
| 2/6 | „Please step onto the platform for the system to measure your weight.“ | Steigt auf, einen Fuß auf jede Platte, und steht still. |
| 3/6 | „Please step down from the platform and prepare for drop jump“ | Steigt ab und auf die Box. |
| 4/6 | „Jump!“ | Steigt auf Ihr Zeichen von der Box, landet mit einem Fuß auf jeder Platte, springt sofort senkrecht hoch und landet erneut. |
| 5/6 | „Wait few seconds before stepping out the platform“ | Steht still auf den Platten. |
| 6/6 | „Exam finished.“ | Steigt ab. |

Studio zeigt Schritt 4, sobald die Person von den Platten herunter ist, und wartet dort, bis sie landet. Niemand muss sich also beeilen. [Drop-Jump](/de/measure/drop-jump/)

### Balance (4 Schritte)

| Schritt | Studio zeigt | Die Person |
|---|---|---|
| 1/4 | „Please wait until the system has completed the tare measurement before stepping onto the platform.“ | Bleibt von den Platten herunter. |
| 2/4 | „Please step onto the platform and stand still.“ | Steigt in der vereinbarten Standposition auf und steht still. Studio startet die Aufnahme, sobald das Stehen ruhig ist. |
| 3/4 | „Recording...“ | Steht weiter still. Studio beendet die Aufnahme von selbst. |
| 4/4 | „Exam finished.“ | Steigt ab, wenn Sie es sagen. |

[Gleichgewicht](/de/measure/balance/)

### Free Recording (4 Schritte)

| Schritt | Studio zeigt | Sie und die Person |
|---|---|---|
| 1/4 | „Please wait until the system has completed the tare measurement before stepping onto the platform.“ | Die Platten bleiben leer. |
| 2/4 | „Step onto the platform, then press Record to start recording.“ | Die Person steigt auf. Sie klicken zum geplanten Start auf **Record**. |
| 3/4 | „Recording in progress. Press Stop to finish.“ | Die Person führt die Aufgabe aus. Sie klicken zum geplanten Ende auf **Stop**. |
| 4/4 | „Exam finished.“ | Die Statusleiste zeigt „Recording complete — exam saved“. |

[Freie Aufnahme](/de/measure/free-recording/)

### Squat Jump, Gait und Sit-to-Stand

| Test | Schritte | Schritt 2 lautet | So beginnt die Aufnahme |
|---|---|---|---|
| **Squat Jump** | 6 (ältere Versionen: 5) | „Please step onto the platform, assume the squat position and keep still. Recording will start automatically.“ | Studio startet sie, sobald die Person die Hocke ruhig hält |
| **Gait** | 3 | „Walk!“ | Studio startet sie, sobald der Nullabgleich endet |
| **Sit-to-Stand** | 6 (ältere Versionen: 5) | „Please sit down on the chair and place your feet on the platform.“ | Studio startet sie; **Record** bleibt grau |

Ab Schritt 3 folgt die Person jeder Anweisung, sobald sie erscheint: [Squat-Jump](/de/measure/squat-jump/) · [Gang](/de/measure/gait/) · [Sit-to-Stand](/de/measure/sit-to-stand/)

## Woran Sie erkennen, dass Studio aufnimmt

[![Der Tab Measure während der Aufnahme eines Gleichgewichtstests: Die Kopfzeile zeigt Balance (1) und eine laufende Uhr (2), das Subject Display zeigt Step 3/4 — Recording... (3), die Statusleiste zeigt Recording started (4), und Abort steht rechts (5).](/img/studio/measure-recording-balance.webp)](/img/studio/measure-recording-balance.webp)

1. Der Name des Tests in der Kopfzeile blinkt rot.
2. Die Uhr läuft.
3. Der Schritt sagt, was während der Aufnahme zu tun ist, zum Beispiel „Recording...“ oder „Ready for jump...“.
4. Die Statusleiste zeigt „Recording started“.
5. **Abort** beendet jetzt die Aufnahme und speichert sie.

In einem geführten Test bleibt **Record** grau, weil Studio die Aufnahme selbst startet.

## Wenn der Test endet

[![Der Tab Measure nach einem Gleichgewichtstest: Die Uhr steht auf der Länge der Aufnahme (1), View ist die einzige aktive Schaltfläche im Exam recorder (2), Record und Stop sind grau (3), und Abort ist grau (4).](/img/studio/measure-after-test.webp)](/img/studio/measure-after-test.webp)

1. Die Uhr bleibt stehen und zeigt die Länge der Aufnahme.
2. **View** ist die einzige aktive Schaltfläche. Klicken Sie darauf, um die neue Untersuchung zu öffnen.
3. **Record** und **Stop** sind grau.
4. **Abort** ist grau.

Die Statusleiste zeigt „Validating exam, please wait…“. Erscheint danach eine Meldung, die mit „Backend error“ beginnt, ist die Untersuchung trotzdem gespeichert.

Nach einer Free Recording sind **Record** und **View** aktiv, und die Statusleiste zeigt „Recording complete — exam saved“.

## Die Untersuchungsart in View

**View** nennt den Test jeder gespeicherten Untersuchung unter **Exam Details** › **Exam Type**:

| Test | Exam Type in View |
|---|---|
| **CMJ** | CMJ Analysis |
| **Drop Jump** | Drop Jump Analysis |
| **Balance** | Static Analysis |
| **Free Recording** | Free Run |

## Die drei Schaltflächen, die einen Test beenden

| Schaltfläche | Vor Beginn der Aufnahme | Während der Aufnahme |
|---|---|---|
| **Abort** | Kehrt zu **Home** zurück. Nichts wird gespeichert. | Beendet die Aufnahme, kehrt zu **Home** zurück und **speichert** die Untersuchung. |
| **Stop** (Free Recording) | Grau | Beendet die Aufnahme und speichert die Untersuchung. |
| **View** (im **Exam recorder**) | Verlässt den Test ohne Aufnahme und öffnet **View** mit der neuesten Untersuchung. | Grau |

Studio fragt bei keiner davon nach. Das Öffnen von **View** macht außerdem den Probanden der angezeigten Untersuchung zum aktiven Probanden; wählen Sie vor dem nächsten Test unter **Home** wieder den richtigen.

## Wiederholen Sie den Test, wenn

- während des Nullabgleichs etwas eine Platte berührt hat.
- die Person sich bewegt hat, als ein Schritt Stillstand verlangte.
- die Person vor der Anweisung gehandelt hat, zum Beispiel bei „Ready for jump...“ statt bei „Jump!“ gesprungen ist.
- Sie während einer Aufnahme **Abort** gedrückt haben: Diese Untersuchung ist gespeichert, schreiben Sie also „abgebrochen“ in ihre Notizen unter **View**.

## Wenn ein Schritt nicht weitergeht

Lesen Sie die Anweisung erneut und bringen Sie Platten und Person in den verlangten Zustand: leer für den Nullabgleich, stillstehend, wenn verlangt, von den Platten herunter, wenn der Drop Jump das Absteigen verlangt, in der Hocke beim Squat Jump. Bleibt er hängen, drücken Sie **Abort**, prüfen **Home** und starten erneut. [Ein geführter Test geht nicht zum nächsten Schritt](/de/troubleshooting/measurement-wizard-does-not-advance/)

Siehe auch: [Der Bildschirm Measure](/de/apps/studio/live-and-recording-views/) · [Das Fenster Subject Display](/de/apps/studio/subject-display/)
