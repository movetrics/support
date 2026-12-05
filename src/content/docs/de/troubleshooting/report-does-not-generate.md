---
title: "Der Bericht wird nicht erstellt oder öffnet sich nicht"
description: "Was jede Berichtsmeldung bedeutet, wie Sie es aus der gespeicherten Untersuchung erneut versuchen und wann Sie sich an uns wenden."
sidebar:
  order: 10
---

**Generate report** schickt die gewählte Untersuchung an den Movetrics-Berichtsdienst und braucht daher Internet. Alles andere in Studio funktioniert offline, und die Untersuchung bleibt gespeichert, was auch immer mit dem Bericht passiert. Wiederholen Sie nie eine Messung, weil ein Bericht gescheitert ist.

## Lesen Sie zuerst die Statusleiste

Nach einem Klick auf **Generate report** zeigt Studio das Ergebnis unten links in der Statusleiste.

[![Der Tab View nach Generate report: Die Schaltfläche Generate report ist als 1 markiert und die Statusmeldung „Backend error: SSL handshake failed: The certificate has expired“ als 2.](/img/studio/report-certificate-error.webp)](/img/studio/report-certificate-error.webp)

| Meldung | Bedeutung | Was zu tun ist |
|---|---|---|
| „Backend error: SSL handshake failed: The certificate has expired“ | Das Sicherheitszertifikat des Berichtsdienstes ist abgelaufen. Das liegt auf unserer Seite, nicht an Ihrem Computer. | An Ihrem Computer ist nichts zu beheben. [Wenden Sie sich an den Support](/de/contact/) und versuchen Sie es erneut, sobald wir die Behebung bestätigen. |
| Jede andere „Backend error“ | Studio hat den Berichtsdienst erreicht, und der Dienst hat einen Fehler gemeldet. | Versuchen Sie es noch einmal. Wiederholt es sich, wenden Sie sich mit dem genauen Text an den Support. |
| Nichts passiert, oder **Report** öffnet sich nicht | Studio hat den Berichtsdienst nicht erreicht, meist weil der Computer offline ist. | Prüfen Sie die Internetverbindung und versuchen Sie es noch einmal. |

### Dieselbe Meldung direkt nach einem Test

Wenn ein geführter Test endet, kann die Statusleiste unter **Measure** direkt nach „Validating exam, please wait…“ dieselbe Meldung „Backend error“ zeigen. Die Untersuchung ist trotzdem gespeichert: Klicken Sie auf **View**, um sie zu öffnen. [Wenn der Test endet](/de/apps/studio/measurement-wizard/#wenn-der-test-endet)

## Erneut versuchen

1. Warten Sie, bis der aktuelle Versuch beendet ist. Starten Sie in der Zwischenzeit keinen Test und schließen Sie Studio nicht.
2. Prüfen Sie, ob der Computer online ist.
3. Klicken Sie unter **View** einmal auf dieselbe Untersuchung. Prüfen Sie, ob **Generate report** aktiv ist; es ist grau, wenn mehrere Untersuchungen ausgewählt sind.
4. Klicken Sie einmal auf **Generate report** und warten Sie.
5. Wenn sich **Report** öffnet, prüfen Sie, ob er zur gewählten Untersuchung gehört, und speichern Sie ihn mit **Save the current report to a file**.

## Wenden Sie sich an den Support, wenn

- dieselbe Meldung nach einem weiteren Versuch wiederkommt.
- sich der Bericht öffnet, aber nicht zur gewählten Untersuchung passt.

Senden Sie die genaue Statusmeldung, die Uhrzeit, die Untersuchungsart und die Studio-Version aus **Preferences** › **About**. Decken Sie in jedem Screenshot den Namen des Probanden ab.

![Home, Database, Measure, View und Preferences funktionieren offline. Nur Generate report braucht eine Internetverbindung. Ohne Verbindung bleibt die Untersuchung gespeichert; versuchen Sie es später erneut.](/img/diagrams/studio-offline.de.svg)

Siehe auch: [Bericht erstellen und speichern](/de/results/generate-and-save-a-report/) · [Eine hilfreiche Support-Anfrage vorbereiten](/de/contact/prepare-a-support-request/)
