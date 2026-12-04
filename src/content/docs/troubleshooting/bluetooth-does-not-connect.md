---
title: "Bluetooth does not connect"
description: "The Movetrics app does not find the FDT, will not pair, or loses the connection."
sidebar:
  order: 2
---

Test after each step.

1. **FDT on, close by.** Switch the FDT on and keep the phone within a few metres of it, with nothing large in between.
2. **Bluetooth and permissions.** Bluetooth is on. The Movetrics app may use Bluetooth; on Android also "Nearby devices" (older versions: location). Check in the phone's settings under Apps, Movetrics, Permissions.
3. **No other device in the way.** The FDT talks to one device at a time. Close the Movetrics app on other phones and tablets, and close Studio or Cloud on computers connected over USB.
4. **The right FDT.** Every FDT appears as Movetrics-BLE. If you have several, switch the others off, or use **Change** in the app to pick the right one.
5. **Pairing.** A new phone needs pairing: press the FDT's **reset button once** and connect within two minutes, then accept "Pair". The FDT remembers three devices; pairing a fourth makes it forget the oldest. Do not press the reset button during a recording: it restarts the FDT. [Connect over Bluetooth](/hardware/bluetooth/)
6. **A stale pairing.** If the phone shows Movetrics-BLE as paired but the app cannot use it, remove Movetrics-BLE in the phone's Bluetooth settings ("Forget this device"), press the reset button once, and pair again.
7. **Restart both.** Close the app completely, switch Bluetooth off and on, switch the FDT off and on, then open the app.
8. **Start from scratch.** Two presses of the reset button within ten seconds make the FDT forget every device. Then forget Movetrics-BLE on every phone and pair each again, one per press.

## The connection drops during a recording

- Move the phone closer and keep the line between phone and FDT clear of people and metal.
- Keep the app open and the screen on while recording; some phones pause Bluetooth for apps in the background. Turn battery saving off for the Movetrics app.
- If it keeps dropping, use USB-C where your device supports it.

## Still not working

Note the phone model and system version, the app version, and exactly what the app says, and [contact support](/contact/).
