---
title: "Eine Aufnahme im kostenlosen Analyzer öffnen"
description: "Eine einzelne Datei einer Kraftmessplatte im Browser ansehen, ohne Konto: die Kurve, die Ereignisse und jeden Wert mit seiner Formel."
sidebar:
  order: 16
---

Der [Analyzer](https://movetrics.com/de/analyse/) auf movetrics.com öffnet eine Aufnahme einer Kraftmessplatte in Ihrem Browser. Er ist kostenlos und braucht kein Konto. Ihre Datei verlässt Ihren Computer nie: Alles wird im Browser berechnet.

Nutzen Sie ihn, um eine einzelne Datei schnell anzusehen, zum Beispiel einen Studio-Export auf einem Computer ohne Studio oder eine Datei von der Platte eines anderen Herstellers. Um Aufnahmen aufzubewahren, über die Zeit zu vergleichen oder im Team zu arbeiten, nutzen Sie [Movetrics Cloud](/de/apps/cloud/).

## Eine Datei öffnen

1. Öffnen Sie [movetrics.com/de/analyse](https://movetrics.com/de/analyse/).
2. Ziehen Sie die Datei auf die Seite oder wählen Sie sie aus.
3. Der Analyzer erkennt den Test an der Form der Kurve. Liegt er falsch, wählen Sie den Test selbst.
4. Sind die Spalten nicht eindeutig, fragt er einmal, welche Spalte was enthält, und merkt sich Ihre Antwort in diesem Browser für die nächste Datei mit denselben Spalten.

Jeder Wert öffnet sich zu seiner Formel, in Symbolen und in Worten. Ergebnisse und Kurven laden Sie als CSV herunter, das Diagramm als PNG.

## Welche Dateien er öffnet

- CSV-, TXT- und XLSX-Tabellen sowie C3D-Dateien.
- Aufnahmen aus den Movetrics-Apps.
- **Aus Movetrics Studio öffnen Sie die `-channels.csv`.** Der Analyzer öffnet eine Datei auf einmal; `-details.csv` und `-configuration.csv` enthalten keine Messwerte, und der Analyzer weist darauf hin, wenn Sie eine davon öffnen.

Er öffnet keine PDF-Berichte, keine alten `.xls`-Tabellen (speichern Sie sie als `.xlsx` oder CSV) und keine Dateien, die nur die Software ihres Herstellers liest (exportieren Sie sie als CSV, TXT oder C3D).

## Analyzer oder Cloud

Der Analyzer nutzt dieselbe Mess-Engine wie Movetrics Cloud, eine Datei ergibt also in beiden dieselben Werte. Cloud bietet zusätzlich, was eine einzelne Datei im Browser nicht kann: die Anordnung der Platten aus allen Dateien einer Studio-Untersuchung, Personen und Teams, den Verlauf, Berichte und das Teilen. [Dateien in Cloud importieren](/de/apps/cloud-import-files/)

Der Analyzer zeigt Messwerte, keine Bewertungen: Es gibt keine Normwerte und keine Farben für gut und schlecht. Was die Werte bedeuten, beurteilen Sie. [Was Movetrics-Ergebnisse aussagen können und was nicht](/de/results/what-results-can-and-cannot-tell-you/)
