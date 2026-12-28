---
title: "FDT (Force Data Terminal)"
description: "The front and back of the FDT: its light, switch, button and ports, and what each one is for."
sidebar:
  order: 3
---

The FDT (Force Data Terminal) is the box between your plates and your computer, phone or tablet. It connects and powers the plates, reads them all on one clock and sends the data on. It measures 27 × 21 × 14 cm, weighs 1.75 kg and runs on its rechargeable battery or the 12 V adapter.

## Front

<img src="/img/fdt/fdt-front.jpg" alt="Front of the FDT: the Status light at the top left, the Reset button at the top right, the Force Plate Input port in the middle, and three jacks at the bottom: Sync Out, Sync In 1 and Sync In 2." width="450" />

| Part | What it is for |
|---|---|
| **Status light** | Lit while the FDT is switched on. It shows nothing else. |
| **Reset button** (top right) | Restarts the FDT. One press also opens Bluetooth pairing for a new phone or tablet for two minutes. Never press it during a test: it ends the recording. [Bluetooth](/hardware/bluetooth/) |
| **Force Plate Input** | The plate cable to plate 1 (RJ45). Data and power on one shielded network cable; tested with 25 m. |
| **Sync Out, Sync In 1, Sync In 2** | 3.5 mm jacks that share a trigger signal with other laboratory equipment. A Sync In accepts a 0 to 5 V logic (TTL) signal; Sync Out passes it on at 3.3 V. [Sync and analog outputs](/hardware/sync-and-analog-outputs/) |

## Back

<img src="/img/fdt/fdt-back.jpg" alt="Back of the FDT: the red Power switch at the top left, the Analog Out connector at the top right, three ports on the left labelled Wi-Fi, Service and PC / COM, the Power Input jack (12 V) at the bottom right, and a QR code to support.movetrics.com." width="450" />

| Part | What it is for |
|---|---|
| **Power switch** | A switch with two positions, on (I) and off (O). |
| **Analog Out** (DB-25) | Analog outputs, ±10 V, for plates 1 and 2. [Sync and analog outputs](/hardware/sync-and-analog-outputs/) |
| **PC / COM** | The USB-C cable to your computer, Mac or Android device: data, and charging from the connected device. |
| **Power Input** (12 V) | The supplied 12 V adapter, for charging and long sessions. |
| **Wi-Fi** and **Service** | For us. Leave them unused unless we ask you to. |
| **QR code** | Opens this support site. |

## Connections

- **USB-C** to Movetrics Studio on Windows, the Movetrics app on a Mac, Movetrics Cloud in Chrome, Edge or Brave, or an Android device with USB OTG.
- **Bluetooth LE** to the Movetrics app on a phone or tablet, or to Movetrics Cloud in Chrome, Edge or Brave on a computer, one device at a time.

**Use one connection at a time.** While one device records, another cannot take over the stream. Close the app on the phone before you record on the computer, and the other way round.

## Good to know

- The FDT reads every plate on one clock and time-stamps each sample to 0.1 ms, so the signals from left and right line up exactly.
- With one or two plates, the FDT sends 2,000 samples per second from each; with three or more, 1,000.
- After 5 minutes without a connected app, and when it is not recording, the FDT goes to sleep: it switches the plates off to save its battery. An open, connected Movetrics app keeps it awake. Over USB-C, connecting from your software wakes it. Over Bluetooth, or if it does not answer, switch it off and on with the plates empty.
- Firmware updates are signed and start in a trial mode: if a new version does not start properly, the FDT returns to the previous one by itself. [Updates](/service/software-and-firmware-updates/)

Related: [Battery and charging](/hardware/battery-and-charging/) · [Connect the plates](/hardware/connect-plates-and-fdt/)
