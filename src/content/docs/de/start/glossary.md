---
title: "Glossar"
description: "Die Begriffe und Abkürzungen auf dem Bildschirm und auf dieser Seite, in einfacher Sprache."
sidebar:
  order: 8
---

## Die Geräte

**Kraftmessplatte.** Eine flache Platte auf dem Boden, die die Kräfte und Momente misst, die ein Mensch in den Boden leitet. Movetrics stellt zwei her: die F1-3D (groß) und die F1-3D S (kompakt).

**FDT (Force Data Terminal).** Das Gerät, das die Platten verbindet, sie mit Strom versorgt, alle auf einem gemeinsamen Takt ausliest und die Daten an Ihren Computer, Ihr Smartphone oder Tablet sendet.

**Controller.** So nennt Movetrics Studio das FDT, etwa in der Meldung „Controller not connected“.

**Sync In, Sync Out.** Buchsen am FDT, die ein Triggersignal mit anderen Geräten teilen, damit sich Aufnahmen zeitlich ausrichten lassen.

## Die Signale

**Kraft.** Wird in Newton (N) gemessen. Ein Kilogramm in Ruhe drückt mit etwa 9,81 N.

**Fz.** Die vertikale Kraft. Steht ein Mensch still, entspricht die Fz aller Platten zusammen seinem Körpergewicht in Newton.

**Fx, Fy.** Die beiden horizontalen Kräfte entlang der zwei Seiten der Platte. Sie zeigen Bremsen und Abdrücken beim Gehen und Springen sowie seitliche Verlagerungen.

**Mx, My, Mz.** Momente, die Drehwirkungen um die drei Achsen, in Newtonmeter (N·m). Aus Mx und My ergibt sich der Druckmittelpunkt. Mz zeigt eine Verdrehung um die vertikale Achse. Die F1-3D misst Fx, Fy, Fz, Mx, My und Mz. Die F1-3D S misst fünf davon; Mz nur, wenn so bestellt.

**Druckmittelpunkt (CoP).** Der Punkt auf der Platte, an dem die gesamte vertikale Kraft angreift. Gleichgewichtstests zeigen, wie er sich im Stand bewegt.

**Kraftkurve (Trace).** Die Linie, die zeigt, wie sich eine Kraft über die Zeit ändert.

**Abtastrate (Abtastwerte pro Sekunde).** Wie oft pro Sekunde jede Platte gemessen wird: 2.000 mit einer oder zwei Platten an einem FDT, 1.000 mit drei oder mehr.

## Messen

**Nullen, Nullabgleich (Tara).** Die Anzeige der leeren Platten auf null setzen, sodass nur die Kräfte der Person zählen. [Platten nullen (Tara)](/de/hardware/zero-the-plates/).

**Kalibrierung.** Festlegen, wie viele Newton ein Sensorsignal bedeutet. Movetrics macht das mit Referenzgewichten; Sie können es auch in der App mit Ihrem Körpergewicht machen. [Nullabgleich und Kalibrierung](/de/hardware/tare-and-calibration/).

**Versuch.** Eine einzelne Ausführung einer Aufgabe, zum Beispiel ein Sprung.

**Aufnahme, Untersuchung.** Eine gespeicherte Messung. Die Movetrics-App und Movetrics Cloud nennen sie Aufnahme. Movetrics Studio nennt sie Untersuchung und speichert sie unter einem Projekt und einem Probanden (**Subject**).

**Subject (Proband).** Studios Bezeichnung für die Person, die Sie messen.

**Plattenkonfiguration.** Die Beschreibung in der Software, wie viele Platten es gibt, wo jede liegt und in welche Richtung sie zeigt.

## Ergebnisse

**Körpergewicht (BW).** Kräfte werden oft als Vielfaches des Körpergewichts angegeben, damit man Menschen unterschiedlicher Größe und eine Person über die Zeit vergleichen kann.

**Countermovement-Jump (CMJ).** Ein Sprung aus dem Stand, der mit einer schnellen Ausholbewegung nach unten beginnt.

**Squat-Jump (SJ).** Ein Sprung aus einer gehaltenen Hocke, ohne vorherige Ausholbewegung.

**Drop-Jump (DJ).** Die Person steigt von einer Box, landet und springt sofort wieder ab.

**Sprunghöhe.** Berechnet aus der Absprunggeschwindigkeit, die wiederum aus der Kraftkurve berechnet wird.

**Kraftanstiegsrate (RFD).** Wie schnell die Kraft ansteigt, in Newton pro Sekunde.

**Symmetrie (links und rechts).** Wie sich die Last auf beide Beine verteilt, gemessen mit je einer Platte unter jedem Fuß. Welche Platte als links zählt, hängt davon ab, wie Sie die Software eingerichtet haben.

## Dateien und Dienste

**CSV.** Eine einfache Tabellendatei mit Ihren Rohdaten. Excel, Numbers, Python, MATLAB und R öffnen sie.

**C3D.** Das Standard-Dateiformat der Bewegungsanalyse-Software.

**Movetrics Cloud.** Aufnahmen und Ergebnisse im Browser, gemeinsam mit Ihrem Team. [Movetrics Cloud](/de/apps/cloud/).

**MCP.** Ein offener Standard, mit dem KI-Assistenten wie Claude oder ChatGPT mit Ihrer Erlaubnis Ihre Daten in Movetrics Cloud lesen können.

**TRU Check.** Unser Service alle zwei Jahre: Prüfung, Neukalibrierung und Inspektion. Ein bestandener TRU Check verlängert die Garantie der Platten. [Der TRU Check](/de/service/tru-check/).
