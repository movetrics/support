---
title: "Connect over Bluetooth"
description: "Pair a phone or tablet with the FDT, connect again later, and add or remove devices."
sidebar:
  order: 10
---

The Movetrics app can connect to the FDT without a cable, over Bluetooth Low Energy (LE), on an iPhone, an iPad or an Android device with Android 8.0 or later. The FDT connects to one device at a time.

Measuring on a computer? Movetrics Cloud also connects over Bluetooth, in Chrome, Edge or Brave. [Measure in the browser with Capture](/apps/cloud-live-capture/#connect-the-plates)

## The first time: pair

For security, the FDT accepts commands only from phones and tablets it has paired with. It allows a new pairing for two minutes:

- after it is switched on, if no device has been paired yet, or
- after **one press of its reset button**.

1. Switch the FDT on near your phone or tablet, with the plates empty.
2. If another device was paired before, press the FDT's **reset button once**. The FDT restarts within a few seconds and opens pairing for two minutes.
3. Turn Bluetooth on and open the Movetrics app. On **Home**, tap **Use Bluetooth** (on Android: **Change**, then **Use Bluetooth**, then **Connect**). Pick the FDT from the list. It appears as **Movetrics-BLE**; the Android app shows **F1-3D** and four characters.
4. When the phone asks **"Pair with Movetrics-BLE?"**, tap **Pair**.
5. The live view starts. Pairing is finished.

<div class="mt-shots not-content">
<figure><a href="/img/app/bluetooth-menu_en.webp"><img src="/img/app/bluetooth-menu_en.webp" alt="The Change menu on Home, with Use USB-C and Pair other plates." width="618" height="864" loading="lazy" /></a><figcaption>Change switches between Bluetooth and cable</figcaption></figure>
<figure><a href="/img/app/bluetooth-pick_en.webp"><img src="/img/app/bluetooth-pick_en.webp" alt="The list Choose your F1-3D, with one FDT found, and the Rename button beside it." width="618" height="1338" loading="lazy" /></a><figcaption>Pick your FDT from the list</figcaption></figure>
<figure><a href="/img/app/connected_en.webp"><img src="/img/app/connected_en.webp" alt="Home after connecting: Start training and Disconnect." width="618" height="1104" loading="lazy" /></a><figcaption>Connected</figcaption></figure>
</div>

## Every time after that

Switch the FDT on and open the app. It reconnects to the FDT it knows, without asking again. On Android, tap **Connect**.

## Several phones or tablets

An FDT remembers **three** devices. To add one, close the app on the others, press the reset button once, and pair the new device within two minutes. If you pair a fourth device, the FDT silently forgets the oldest.

On Android you can also add a phone without the reset button: on a phone that is already connected, open **Lab**, then **Plate software**, and tap **Add another phone**.

## Start again from scratch

**Two presses of the reset button within ten seconds** make the FDT forget every paired device. Then, on each phone or tablet, open the Bluetooth settings, choose **Movetrics-BLE**, tap **Forget this device**, and pair it again as above.

## Good to know

- **Never press the reset button during a test.** It restarts the FDT and ends the recording.

- **Only one device at a time.** If the FDT already streams to Studio or Cloud over USB, the app cannot take over until that recording stops.
- **Several FDTs in one room.** Every FDT shows up as Movetrics-BLE. Pair with only one FDT switched on, so you pair the right one. To change to another FDT later, switch off the one you used, switch on the other, and connect again on **Home**. The Android app lists each FDT as **F1-3D** and four characters, and **Rename** gives it a name such as "Training room".
- **Range.** Keep the phone within a few metres of the FDT, with a clear line between them. Bodies, walls and metal shorten the range.
- **Rate.** Bluetooth carries 2,000 samples per second with two plates.

Not working? [Bluetooth does not connect](/troubleshooting/bluetooth-does-not-connect/).
