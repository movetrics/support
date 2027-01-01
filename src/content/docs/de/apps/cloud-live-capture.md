---
title: "Mit Capture im Browser messen"
description: "Das FDT per USB-C oder Bluetooth verbinden, die Platten einmal einrichten und einen geführten Test in Chrome, Edge oder Brave machen, ohne Installation."
sidebar:
  order: 12
---

**Capture** ist die Messseite von Movetrics Cloud. Sie führt die Person durch den Test, nullt die Kraftmessplatten und wiegt die Person von selbst und zeigt sofort das Ergebnis. Capture läuft auf einem Computer in **Chrome, Edge oder Brave**.

Öffnen Sie [beta.movetrics.com/capture](https://beta.movetrics.com/capture), oder wählen Sie im Menü von Movetrics Cloud **Capture**. Sie können ohne Konto messen: Ihre Aufnahmen bleiben dann in diesem Browser, und Sie können sie als Dateien speichern. Um sie in Movetrics Cloud zu behalten oder eine C3D-Datei zu bekommen, brauchen Sie [Zugang zu Movetrics Cloud](/de/apps/cloud-sign-in/#zugang).

Keine Platten zur Hand? Wählen Sie **Ohne Platten ausprobieren**. Eine simulierte Person zeigt Ihnen dann jeden Schritt. Simulierte Ergebnisse sind gekennzeichnet und gehen nie an die Cloud.

## Die Platten verbinden

1. Schalten Sie das FDT (Force Data Terminal) mit leeren Platten ein. Schließen Sie Studio und die Movetrics-App auf allen Smartphones: Immer nur ein Gerät kann das FDT benutzen.
2. Wählen Sie in Capture **Platten verbinden** und dann, wie das FDT verbunden ist:
   - **Mit dem Kabel:** Stecken Sie das USB-C-Kabel ein und wählen Sie **Mit dem Kabel verbinden**. Wählen Sie in der Liste des Browsers das FDT. Meist ist es der einzige Eintrag, zum Beispiel „USB Serial Port“ oder „FT232R USB UART“. Der Browser merkt sich diese Auswahl.
   - **Über Bluetooth:** Bleiben Sie in der Nähe des FDT und wählen Sie **Über Bluetooth verbinden**. Wählen Sie in der Liste des Browsers **Movetrics-BLE**. Capture bittet Sie dann, mit der Hand auf eine Ihrer Platten zu drücken. Folgt die Zahl, ist es Ihr FDT: Wählen Sie **Ja, sie folgt**.
3. Meldet Capture „Das FDT kennt diesen Computer noch nicht“, drücken Sie einmal die Reset-Taste des FDT und wählen Sie innerhalb von zwei Minuten **Jetzt versuchen**. Fragt der Computer, ob er koppeln soll, sagen Sie ja.

Nehmen Sie das Kabel, wann immer es geht. Es ist die stabilste Verbindung und lädt das FDT.

### Bluetooth in Brave: einmal einschalten

Brave sperrt Bluetooth für Websites, bis Sie es erlauben. Capture meldet dann „Bluetooth ist aus“, auch wenn Bluetooth am Computer eingeschaltet ist. So schalten Sie es ein:

1. Kopieren Sie `brave://flags/#brave-web-bluetooth-api` in die Adresszeile von Brave und drücken Sie die Eingabetaste.
2. Stellen Sie den hervorgehobenen Eintrag **Web Bluetooth API** auf **Enabled** (aktiviert).
3. Starten Sie Brave mit der Schaltfläche unten auf der Seite neu.
4. Öffnen Sie Capture wieder und wählen Sie **Über Bluetooth verbinden**.

Chrome und Edge brauchen diese Einstellung unter Windows und auf dem Mac nicht. Erscheint auch dort „Bluetooth ist aus“, lesen Sie [Messen im Browser](/de/troubleshooting/cloud-problems/#messen-im-browser).

## Capture einmal die Platten zeigen

Legen Sie die Platten dorthin, wo Sie messen. Beim ersten Mal fragt Capture nach der Größe, **Groß** (35 × 60 cm) oder **Klein** (28 × 40 cm), und wie die Platten liegen. Bei zwei Platten wählen Sie zwischen:

- **Nebeneinander:** für Sprünge, Kniebeugen und Stehen.
- **Hintereinander:** zum Gehen.
- **Versetzt:** zum Gehen, wenn immer der linke Fuß zuerst kommt.
- **Die Platten liegen anders:** gedreht oder auf Stufen. Sie zeichnen sie.

Bei den ersten drei messen Sie den Abstand von Kante zu Kante, geben ihn ein und wählen **So liegen sie**. Bei **Versetzt** geben Sie auch ein, wie weit die vordere Platte seitlich liegt. Geben Sie dann an, worauf die Platten stehen, und steigen Sie auf jede Platte, wenn die Seite Sie dazu auffordert. So erfährt Capture, welche Platte welche ist. Capture merkt sich das für den Ort, an dem Sie messen.

Haben Sie die Platten für einen Gehtest umgelegt? Vor dem nächsten Sprung bittet Capture Sie, sie wieder nebeneinander zu legen.

Einmal am Tag fragt Capture **Liegt alles wie beim letzten Mal?** Wählen Sie **Nein, neu einrichten**, wenn links und rechts vertauscht sind oder eine Platte umgedreht wurde. Hat sich der Abstand oder die Anordnung geändert, öffnen Sie oben das Menü der Platten, wählen Sie neben **Der Boden** die Schaltfläche **Ändern** und dann **Die Platten wurden verschoben**.

## Einen Test machen

1. Wählen Sie unter **Tests** einen Test: zum Beispiel einen Sprung, einen Gleichgewichts- oder Krafttest, eine Kniebeuge, Aufstehen vom Stuhl oder **Freie Aufnahme** für alles andere.
2. Wählen Sie **Person angeben** und geben Sie einen Namen oder einen Code ein, oder messen Sie ohne Namen.
3. Die Person steigt auf die Platten und folgt den großen Anweisungen. Der Test beginnt, zählt und endet von selbst. Zählt ein Versuch nicht, nennt Capture den Grund. Bei der **Freien Aufnahme** ist es anders: Starten Sie mit **Aufnehmen** und beenden Sie mit **Stopp**.
4. Lesen Sie das Ergebnis: Die wichtigste Zahl steht zuerst, oder der Grund, wenn es keine gibt. **Bericht (PDF)** erstellt einen Bericht. **Herunterladen** gibt Ihnen eine Excel-Datei, die Krafttabelle (CSV) oder die Rohdaten (ZIP).

**Live** zeigt die Kraft ohne Test.

## Ein Ergebnis genauer ansehen

- **Die Bewegung abspielen.** Drücken Sie unter der Antwort auf **Abspielen**, oder drücken Sie auf einen Teil der Bewegung, zum Beispiel den Abdruck eines Sprungs, um nur ihn zu sehen.
- **Vergleichen.** **Vergleichen mit …** legt einen anderen Versuch oder einen früheren Besuch derselben Person daneben.
- **Alle sechs Kanäle sehen.** Öffnen Sie **Alle Kräfte und Drehmomente**.
- **Alles auf einmal sehen.** Schalten Sie oben **PRO** ein. Dieselbe Seite zeigt dann jeden Kanal, jeden Versuch und alle Zahlen. PRO braucht ein breites Fenster.

## Eine Aufnahme finden

**Aufnahmen** ist eine einzige Liste. Sie zeigt, was auf diesem Computer liegt, und, wenn Sie angemeldet sind, auch, was in der Movetrics Cloud liegt. Suchen Sie darin, oder wählen Sie eine Person, einen Test oder einen Zeitraum. Mit **Auswählen** können Sie mehrere auf einmal senden, herunterladen oder löschen.

## Aufnahmen an die Cloud senden

Sind Sie angemeldet, fragt Capture einmal, ob jeder beendete Test von selbst an Ihren Workspace gehen soll: **Ja, immer** oder **Nur wenn ich senden drücke**. Das können Sie später in den **Einstellungen** unter **Jede Aufnahme an die Cloud senden** ändern.

Jede Aufnahme wird zuerst in diesem Browser gespeichert. Ein geschlossener Tab oder eine unterbrochene Verbindung löscht nicht, was schon aufgenommen ist. Sie bleibt auch nach dem Senden in diesem Browser; löschen Sie sie deshalb auf einem gemeinsam genutzten Computer, wenn Sie fertig sind. Die Kopie in der Cloud bleibt.

:::caution[Nicht alles ist in der Cloud]
Nur eine Aufnahme mit dem Hinweis **In der Movetrics Cloud**, in der Liste **In der Cloud**, ist in der Cloud. Steht dort etwas anderes, zum Beispiel **Auf diesem Computer**, **Noch nicht gesendet** oder **Wartet auf die Cloud**, verlassen Sie sich nicht auf eine Kopie in der Cloud. Ein Browser kann seine Daten löschen, wenn die Festplatte voll wird. Senden Sie solche Aufnahmen, oder speichern Sie sie als Dateien. Verwenden Sie kein privates Fenster: Es vergisst alles.
:::

## Ohne Internet messen

Öffnen Sie Capture einmal mit Internet und lassen Sie es einen Moment offen. Steht in den **Einstellungen** „Capture liegt auf diesem Computer“, öffnet und misst es auch ohne Internet. Die Aufnahmen warten auf dem Computer und werden gesendet, sobald das Internet wieder da und Capture geöffnet ist.

Erscheint in den **Einstellungen** die Schaltfläche **Installieren**, legt sie Capture zu Ihren anderen Programmen, sodass es sich wie eine App öffnet.

## Mit der Kamera messen

Einige Tests gehen auch mit der Kamera des Computers, mit oder ohne Platten: Capture zeigt dann die Bewegung, zum Beispiel Gelenkwinkel, jeweils mit ihrem geschätzten Fehler. Wählen Sie **Kamera einschalten**. Bilder werden nicht gesendet und nicht behalten, außer Sie schalten **Für einen Clip filmen** ein und die Person ist einverstanden: Dann bleibt der Film im offenen Fenster, bis Sie die nächste Person wählen oder die Seite schließen, und höchstens 30 Minuten nach dem letzten Sprung. Ein gespeicherter Clip ist eine Datei auf Ihrem Computer. Dieser Browser behält, wo 33 Punkte des Körpers waren, die eingegebene Körpergröße und was daraus berechnet wurde. Diese Bewegungsdaten gehen nicht an die Cloud, und eine Aufnahme nur mit der Kamera bleibt in diesem Browser. Speichern Sie als Datei, was Sie brauchen.

## Gut zu wissen

- **Lassen Sie den Tab offen**, solange Sie aufnehmen. Wechselt der Computer in den Ruhezustand, endet die Aufnahme.
- **Messwerte pro Sekunde.** 1.000 passt für jeden Test in Capture. 2.000 gehen mit einer oder zwei Platten.
- **Fehlen über Bluetooth Messwerte?** Gehen Sie näher an das FDT, oder nehmen Sie das Kabel. Ist die Verbindung zu langsam, nutzt Capture beim nächsten Verbinden weniger Messwerte und sagt es Ihnen.
- **Andere Browser.** Safari und alle Browser auf iPhone und iPad können sich nicht mit dem FDT verbinden. Verwenden Sie auf iPhone und iPad die Movetrics-App.
- **Sprache.** Capture gibt es auf Deutsch und Englisch: **Einstellungen**, dann **Sprache**. Auf Deutsch heißt die Seite oben **Messen**.

Die Anweisungen auf einem Smartphone oder Fernseher zeigen: [Einen zweiten Bildschirm mit Capture verwenden](/de/apps/cloud-second-screen/). Keine Verbindung? [Probleme mit Movetrics Cloud](/de/troubleshooting/cloud-problems/#messen-im-browser).
