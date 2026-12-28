---
title: "Verbindung über Bluetooth"
description: "Ein Smartphone oder Tablet mit dem FDT koppeln, später erneut verbinden und Geräte hinzufügen oder entfernen."
sidebar:
  order: 10
---

Die Movetrics-App kann sich ohne Kabel mit dem FDT (Force Data Terminal) verbinden, über Bluetooth Low Energy (LE), auf einem iPhone, iPad oder Android-Gerät ab Android 8.0. Das FDT verbindet sich immer nur mit einem Gerät.

Sie messen am Computer? Auch Movetrics Cloud verbindet sich über Bluetooth, in Chrome, Edge oder Brave. [Mit Capture im Browser messen](/de/apps/cloud-live-capture/#die-platten-verbinden)

## Beim ersten Mal: koppeln

Aus Sicherheitsgründen nimmt das FDT Befehle nur von Smartphones und Tablets an, mit denen es gekoppelt ist. Eine neue Kopplung ist jeweils zwei Minuten lang möglich:

- nach dem Einschalten, wenn noch kein Gerät gekoppelt ist, oder
- nach **einmaligem Drücken der Reset-Taste**.

1. Schalten Sie das FDT in der Nähe Ihres Smartphones oder Tablets ein, mit leeren Kraftmessplatten.
2. Wenn vorher schon ein anderes Gerät gekoppelt war, drücken Sie **einmal die Reset-Taste** des FDT. Das FDT startet innerhalb weniger Sekunden neu und ist zwei Minuten lang zum Koppeln bereit.
3. Schalten Sie Bluetooth ein und öffnen Sie die Movetrics-App. Tippen Sie auf der **Startseite** auf **Bluetooth verwenden** (unter Android: **Ändern**, dann **Bluetooth verwenden**, dann **Verbinden**). Wählen Sie das FDT aus der Liste. Es erscheint als **Movetrics-BLE**; die Android-App zeigt **F1-3D** und vier Zeichen.
4. Wenn das Smartphone fragt, ob es mit **Movetrics-BLE** gekoppelt werden soll, tippen Sie auf **Koppeln**.
5. Die Live-Ansicht startet. Die Kopplung ist abgeschlossen.

<div class="mt-shots not-content">
<figure><a href="/img/app/bluetooth-menu_de.webp"><img src="/img/app/bluetooth-menu_de.webp" alt="Das Menü Ändern auf der Startseite mit USB-C verwenden und Andere Platten koppeln." width="618" height="864" loading="lazy" /></a><figcaption>Ändern wechselt zwischen Bluetooth und Kabel</figcaption></figure>
<figure><a href="/img/app/bluetooth-pick_de.webp"><img src="/img/app/bluetooth-pick_de.webp" alt="Die Liste F1-3D wählen mit einem gefundenen FDT und der Schaltfläche Umbenennen daneben." width="618" height="1338" loading="lazy" /></a><figcaption>Ihr FDT aus der Liste wählen</figcaption></figure>
<figure><a href="/img/app/connected_de.webp"><img src="/img/app/connected_de.webp" alt="Die Startseite nach dem Verbinden: Training starten und Trennen." width="618" height="1074" loading="lazy" /></a><figcaption>Verbunden</figcaption></figure>
</div>

## Bei jedem weiteren Mal

Schalten Sie das FDT ein und öffnen Sie die App. Sie verbindet sich ohne erneute Nachfrage mit dem bekannten FDT. Unter Android tippen Sie auf **Verbinden**.

## Mehrere Smartphones oder Tablets

Ein FDT merkt sich **drei** Geräte. Um eines hinzuzufügen, schließen Sie die App auf den anderen Geräten, drücken Sie einmal die Reset-Taste und koppeln Sie das neue Gerät innerhalb von zwei Minuten. Wenn Sie ein viertes Gerät koppeln, vergisst das FDT ohne Hinweis das älteste.

Unter Android können Sie ein Smartphone auch ohne Reset-Taste hinzufügen: Öffnen Sie auf einem bereits verbundenen Smartphone **Labor**, dann **Plattensoftware**, und tippen Sie auf **Weiteres Handy hinzufügen**.

## Ganz von vorn beginnen

**Zweimaliges Drücken der Reset-Taste innerhalb von zehn Sekunden** lässt das FDT alle gekoppelten Geräte vergessen. Öffnen Sie dann auf jedem Smartphone oder Tablet die Bluetooth-Einstellungen, wählen Sie **Movetrics-BLE**, tippen Sie auf **Dieses Gerät ignorieren** und koppeln Sie es wie oben neu.

## Gut zu wissen

- **Drücken Sie die Reset-Taste nie während eines Tests.** Sie startet das FDT neu und beendet die Aufnahme.

- **Immer nur ein Gerät.** Wenn das FDT bereits per USB an Studio oder Cloud überträgt, kann die App erst übernehmen, wenn diese Aufnahme endet.
- **Mehrere FDTs in einem Raum.** Jedes FDT erscheint als Movetrics-BLE. Koppeln Sie, während nur ein FDT eingeschaltet ist, damit Sie das richtige koppeln. Um später zu einem anderen FDT zu wechseln, schalten Sie das bisherige aus, das andere ein und verbinden Sie sich auf der **Startseite** erneut. Die Android-App listet jedes FDT als **F1-3D** und vier Zeichen, und **Umbenennen** gibt ihm einen Namen wie „Trainingsraum“.
- **Reichweite.** Halten Sie das Smartphone innerhalb weniger Meter vom FDT, mit freier Sicht zwischen beiden. Körper, Wände und Metall verringern die Reichweite.
- **Rate.** Bluetooth überträgt 2.000 Messwerte pro Sekunde mit zwei Platten.

Funktioniert es nicht? [Bluetooth verbindet nicht](/de/troubleshooting/bluetooth-does-not-connect/).
