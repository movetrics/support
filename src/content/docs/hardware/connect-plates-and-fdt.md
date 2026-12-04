---
title: "Connect the plates and the FDT"
description: "How the plate cables, the USB-C cable and the power adapter go together, for one plate or many."
sidebar:
  order: 4
---

![Plate 1 connects to the FDT (Force Data Terminal) with a shielded network cable; plate 2 connects to plate 1, and so on. The FDT connects to a computer by USB-C, or to a phone or tablet by Bluetooth.](/img/diagrams/connect-plates.svg)

## The plate cables

Every plate gets its data and its power through a shielded network cable with RJ45 plugs. The plates are connected to each other in a chain (a daisy chain). **Only plate 1 connects to the FDT**; plate 2 connects to plate 1, plate 3 to plate 2, and so on. The FDT then connects to your computer with the USB-C cable, or to a phone or tablet over Bluetooth.

1. Switch the FDT off.
2. Connect a plate cable from the FDT's RJ45 port to plate 1.
3. Connect plate 2 to plate 1, then each further plate to the one before it. No other plate connects to the FDT.
4. Push each plug in until it clicks. Pull gently on the plug body, not the cable, to check it holds.
5. Lay the cables flat, without tension and without sharp bends, out of walkways and landing areas. Replacement cables are standard network cables, but they must be **shielded** (marked STP, FTP or S/FTP); the total length may be up to 25 m.

## The device

- **Computer, Mac or Android device by cable:** the supplied USB-C cable from the FDT's USB-C port to the device.
- **Phone or tablet by Bluetooth:** no cable. [Connect over Bluetooth](/hardware/bluetooth/).

## Power

The FDT runs on its battery. For long sessions, or when the battery is low, connect the 12 V adapter. The FDT also charges from the connected computer over USB-C. [Battery and charging](/hardware/battery-and-charging/).

## Then

Switch the FDT on with the plates empty, and open your app. If the app does not find the FDT, see [The FDT is not detected](/troubleshooting/fdt-not-detected/).

:::caution[Ports that are not for plates]
Never connect the plate cable to a computer's network port or to the FDT's other ports, and never connect anything but Movetrics plates to the RJ45 plate port: that cable also carries power.
:::
