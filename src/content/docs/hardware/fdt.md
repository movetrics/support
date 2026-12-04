---
title: "FDT (Force Data Terminal)"
description: "The ports, buttons and connections of the FDT, and what each one is for."
sidebar:
  order: 3
---

The FDT connects your plates, powers them, puts every sample on one clock and sends the data to your computer, phone or tablet. It measures 27 × 21 × 14 cm, weighs 1.75 kg and runs on its rechargeable battery or the 12 V adapter.

## Ports, switch and button

| Part | What it is for |
|---|---|
| **Power switch** | A switch with two positions, on and off. |
| **RJ45 (plates)** | The plate cable. One port for all plates: data and power on one shielded cable, up to 25 m. |
| **USB-C** | Your computer, Mac or Android device: data, and charging from the connected device. |
| **12 V jack** | The supplied 12 V adapter, for charging and long sessions. |
| **Reset button** | Restarts the FDT. One press also opens Bluetooth pairing for a new phone or tablet for two minutes. [Bluetooth](/hardware/bluetooth/) |
| **Sync In, Sync Out** | 3.5 mm jacks for a trigger shared with other laboratory equipment (TTL, 3.3 V). [Sync and analog outputs](/hardware/sync-and-analog-outputs/) |
| **Analog out (DB-25)** | 16 analog outputs, ±10 V, for plates 1 and 2. [Sync and analog outputs](/hardware/sync-and-analog-outputs/) |
| **Micro-USB** | A service port for us. Leave it unused. |

## Connections

- **USB-C** to Movetrics Studio on Windows, the Movetrics app on a Mac, Movetrics Cloud in Chrome, Edge or Firefox, or an Android device with USB OTG.
- **Bluetooth LE** to the Movetrics app on a phone or tablet, one device at a time.

**Use one connection at a time.** While one device records, another cannot take over the stream. Close the app on the phone before you record on the computer, and the other way round.

## Good to know

- The FDT samples every plate on one clock, with timestamps in 0.1 ms steps, so left and right line up exactly.
- With one or two plates the FDT streams 2,000 samples per second per plate; with three or more, 1,000.
- After 5 minutes without a connected app, and when it is not recording, the FDT goes to sleep: it switches the plates off to save its battery. An open, connected Movetrics app keeps it awake. Over USB-C, connecting from your software wakes it. Over Bluetooth, or if it does not answer, switch it off and on with the plates empty.
- Firmware updates are signed and start in a trial mode: if a new version does not start properly, the FDT returns to the previous one by itself. [Updates](/service/software-and-firmware-updates/)

Related: [Battery and charging](/hardware/battery-and-charging/) · [Connect the plates](/hardware/connect-plates-and-fdt/)
