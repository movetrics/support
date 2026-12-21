---
title: "Platten in die C3D-Datei eines Kamerasystems einfügen"
description: "In Movetrics Cloud eine Aufnahme mit der Motion-Capture-C3D desselben Durchgangs zusammenführen: eine Datei mit den Markern und den Platten, richtig platziert und zeitlich ausgerichtet."
sidebar:
  order: 7
---

Wenn Ihr Labor Marker mit einem Kamerasystem aufnimmt, kann Movetrics Cloud die Daten der Kraftmessplatten in die C3D-Datei dieses Systems einfügen. Sie erhalten eine C3D mit den Markern der Kameras und Ihren Kräften, jede Platte dort platziert, wo sie im Labor liegt, und zeitlich auf die Marker ausgerichtet. Bewegungsanalyse-Software wie OpenSim und Visual3D liest Kraft und Druckmittelpunkt (CoP) dann dort, wo die Platte tatsächlich liegt.

## Was Sie aufnehmen

Planen Sie das vor der Sitzung. Die zusammengeführte Datei kann nur so gut sein wie das, was Sie aufgenommen haben.

1. **Ein Marker auf jeder der vier Ecken jeder Platte.** Cloud findet die Platten an diesen Markern.
2. **Einige Stabtipper, einmal für jeden Laboraufbau.** Nehmen Sie einen Stab mit einem Marker an der Spitze, benennen Sie diesen Marker in Ihrer Kamera-Software `rod`, `tap`, `wand` oder `tip`, und tippen Sie jede Platte 3- bis 5-mal nahe verschiedener Ecken an. Die Tipper zeigen, wie herum jede Platte liegt, richten die beiden Uhren aus und prüfen, ob der Druckmittelpunkt unter die Spitze fällt. Dieser Durchgang liefert eine Plattenkonfiguration (siehe unten); bewahren Sie sie auf und verwenden Sie sie für spätere Durchgänge im selben Aufbau.
3. **Eine Möglichkeit, die beiden Uhren auszurichten.** Am besten ist ein Kabel vom Sync-Ausgang des Kamerasystems zum Sync In des FDT. Ohne Kabel übernehmen das die Stabtipper. [Sync und Analogausgänge](/de/hardware/sync-and-analog-outputs/)
4. **Bringen Sie die FDT-Aufnahme desselben Durchgangs in Cloud:** Nehmen Sie sie live in Cloud auf, oder nehmen Sie sie in der Movetrics-App auf und laden Sie sie hoch.

## Die beiden Dateien zusammenführen

1. Öffnen Sie in Movetrics Cloud die Aufnahme des Durchgangs.
2. Klicken Sie auf **Download**.
3. Wählen Sie **With your camera's C3D**.
4. Wählen Sie unter **Camera C3D of the same take** die C3D-Datei des Kamerasystems.
5. Für einen Durchgang ohne Stabtipper wählen Sie zusätzlich unter **Plate setup from an earlier take (optional)** die Plattenkonfiguration, die Sie aus einem früheren Durchgang gespeichert haben.
6. Klicken Sie auf **Download**.

Sie erhalten eine ZIP-Datei. Sie enthält:

- die zusammengeführte C3D,
- einen Bericht, wie gut die beiden Dateien zueinander passen und was nicht geprüft werden konnte,
- eine Plattenkonfiguration für Ihre nächsten Durchgänge im selben Aufbau.

Der Dialog bleibt offen und meldet entweder **Combined. Every check passed.** oder **Combined with warnings. The report in the ZIP says what to look at.** Lesen Sie den Bericht, bevor Sie eine Datei mit Warnungen verwenden.

Cloud liest Ihre Kameradatei nur, um diesen Download zu erstellen. Sie wird nicht gespeichert, und Ihre Aufnahme ändert sich nicht.

## Von Hand ausrichten

Enthält der Durchgang weder ein Sync-Kabel noch Stabtipper, öffnen Sie im selben Dialog **Line up by hand** und geben Sie ein, wann der erste Messwert des FDT kam, in Millisekunden nach dem ersten Bild der Kameras. Nutzen Sie das nur, wenn Sie diesen Versatz kennen.

## Prüfen Sie Ihre erste Datei

Öffnen Sie für jeden neuen Laboraufbau die erste zusammengeführte Datei in Ihrer eigenen Analyse-Software. Der Kraftvektor sollte aus der Platte unter dem Fuß aufsteigen. Wenn Ihre Analyse die horizontalen Kräfte (Fx, Fy) nutzt, drücken Sie den Stab in dem Durchgang, der Ihre Konfiguration speichert, schräg in jede Platte; dann prüft der Bericht auch deren Richtungen.

## Wenn Cloud den Durchgang ablehnt

Cloud sagt, warum. Die häufigsten Gründe:

- **Die Datei ist keine C3D.** Wählen Sie die `.c3d`-Datei des Kamerasystems vom selben Durchgang.
- **Die Platten werden nicht gefunden.** Prüfen Sie, ob jede Platte vier Eckmarker hat und diese im Durchgang sichtbar sind.
- **Die Uhren lassen sich nicht ausrichten.** Schließen Sie das Sync-Kabel an, nehmen Sie Stabtipper auf, oder geben Sie den Versatz unter **Line up by hand** ein.
- **„Too many merges“ oder „Two merges are being prepared“.** Warten Sie einige Minuten und versuchen Sie es erneut.

Kommen Sie nicht weiter? [Kontaktieren Sie den Support](/de/contact/) mit dem Bericht aus der ZIP-Datei oder der Meldung, die Cloud angezeigt hat.

Für Skripte und die vollständige Methode siehe [developers.movetrics.com: Platten in der C3D Ihrer Kameras](https://developers.movetrics.com/start/camera-c3d/).
