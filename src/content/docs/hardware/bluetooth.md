---
title: "Connect over Bluetooth"
description: "Pair a phone or tablet with the FDT, connect again later, and add or remove devices."
sidebar:
  order: 10
---

The FDT talks Bluetooth LE to the Movetrics app on a phone or tablet: iPhone, iPad, or Android 8.0 and later. It connects to one device at a time.

## The first time: pair

For security, the FDT accepts commands only from phones and tablets it has paired with. Pairing is possible for two minutes at a time:

- when the FDT starts and no device has been paired yet, or
- after **one press of the reset button** on the FDT.

1. Switch the FDT on near your phone or tablet, with the plates empty.
2. If another device was paired before, press the FDT's **reset button once**. The FDT restarts within a few seconds and opens pairing for two minutes.
3. Turn Bluetooth on, open the Movetrics app and tap **Use Bluetooth** on **Home**. Pick the FDT from the list (it appears as **Movetrics-BLE**).
4. When the phone asks **"Pair with Movetrics-BLE?"**, tap **Pair**.
5. The live view starts. Pairing is done; the window closes.

## Every time after that

Switch the FDT on and open the app. It reconnects to the FDT it knows, without asking again.

## Several phones or tablets

An FDT remembers **three** devices. Pair each one separately: close the app on the others, press the reset button once, and pair the new device within two minutes. Pairing a fourth device makes the FDT forget the oldest one, without a warning.

## Start again from scratch

**Two presses of the reset button within ten seconds** make the FDT forget every paired device. Then, on each phone or tablet, open the Bluetooth settings, choose **Movetrics-BLE**, tap **Forget this device**, and pair it again as above.

## Good to know

- **Never press the reset button during a test.** It restarts the FDT and ends the recording.

- **Only one device at a time.** If the FDT already streams to Studio or Cloud over USB, the app cannot take over until that recording stops.
- **Several FDTs in one room.** Every FDT shows up as Movetrics-BLE. Pair with only one FDT switched on, so you pair the right one. To change to another FDT later, switch off the one you used, switch on the other, and connect again on **Home**.
- **Range.** Keep the phone within a few metres of the FDT, with a clear line between them. Bodies, walls and metal shorten the range.
- **Rate.** Bluetooth carries 2,000 samples per second with two plates.

Not working? [Bluetooth does not connect](/troubleshooting/bluetooth-does-not-connect/).
