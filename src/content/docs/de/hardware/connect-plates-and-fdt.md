---
title: "Platten und FDT verbinden"
description: "Wie Plattenkabel, USB-C-Kabel und Netzteil zusammengehören, für eine Platte oder viele."
sidebar:
  order: 4
---

![Platte 1 ist mit einem geschirmten Netzwerkkabel mit dem FDT (Force Data Terminal) verbunden, Platte 2 mit Platte 1 und so weiter. Das FDT ist per USB-C mit einem Computer oder per Bluetooth mit einem Telefon oder Tablet verbunden.](/img/diagrams/connect-plates.de.svg)

## Die Plattenkabel

Jede Kraftmessplatte erhält ihre Daten und ihren Strom über ein geschirmtes Netzwerkkabel mit RJ45-Steckern. Die Platten sind in einer Kette (Daisy Chain) miteinander verbunden. **Nur Platte 1 wird mit dem FDT (Force Data Terminal) verbunden**; Platte 2 wird mit Platte 1 verbunden, Platte 3 mit Platte 2 und so weiter. Das FDT verbinden Sie dann mit dem USB-C-Kabel mit Ihrem Computer oder per Bluetooth mit einem Telefon oder Tablet.

1. Schalten Sie das FDT aus.
2. Verbinden Sie ein Plattenkabel vom RJ45-Anschluss des FDT mit Platte 1.
3. Verbinden Sie Platte 2 mit Platte 1, dann jede weitere Platte mit der vorherigen. Keine andere Platte wird mit dem FDT verbunden.
4. Stecken Sie jeden Stecker ein, bis er einrastet. Ziehen Sie leicht am Steckergehäuse, nicht am Kabel, um zu prüfen, ob er hält.
5. Verlegen Sie die Kabel flach, ohne Zug und ohne scharfe Knicke, abseits von Laufwegen und Landezonen. Ersatzkabel sind handelsübliche Netzwerkkabel, sie müssen aber **geschirmt** sein (gekennzeichnet mit STP, FTP oder S/FTP); die Gesamtlänge darf bis zu 25 m betragen.

## Das Gerät

- **Computer, Mac oder Android-Gerät per Kabel:** das mitgelieferte USB-C-Kabel vom USB-C-Anschluss des FDT zum Gerät.
- **Telefon oder Tablet per Bluetooth:** kein Kabel. [Verbindung über Bluetooth](/de/hardware/bluetooth/).

## Strom

Das FDT läuft mit seinem Akku. Für lange Messungen oder wenn der Akku schwach ist, schließen Sie das 12-V-Netzteil an. Das FDT lädt außerdem über USB-C vom angeschlossenen Computer. [Akku und Laden](/de/hardware/battery-and-charging/).

## Danach

Schalten Sie das FDT mit leeren Platten ein und öffnen Sie Ihre App. Wenn die App das FDT nicht findet, lesen Sie [Das FDT wird nicht erkannt](/de/troubleshooting/fdt-not-detected/).

:::caution[Anschlüsse, die nicht für Platten sind]
Schließen Sie das Plattenkabel nie an den Netzwerkanschluss eines Computers oder an andere Anschlüsse des FDT an, und schließen Sie an den RJ45-Plattenanschluss nur Movetrics-Platten an: Dieses Kabel führt auch Strom.
:::
