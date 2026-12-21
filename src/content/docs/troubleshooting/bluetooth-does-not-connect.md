---
title: "Bluetooth does not connect"
description: "The Movetrics app does not find the FDT, will not pair, or loses the connection."
sidebar:
  order: 2
---

Use this page when the Movetrics app does not find the FDT, will not pair or keeps losing the connection. After each step, try to connect again.

## Try in this order

1. **FDT on and close by.** Switch it on and keep the phone or tablet within a few metres, with nothing large in between. The FDT goes to sleep after 5 minutes without use: switch it off and on.
2. **Bluetooth and permissions.** Bluetooth is on, and the Movetrics app is allowed to use it. On Android it also needs "Nearby devices" (on older Android versions, "Location"). Check in the phone's settings under Apps, Movetrics, Permissions.
3. **No other device in the way.** The FDT connects to one device at a time. Close the Movetrics app on other phones and tablets, and close Studio or Cloud on computers connected over USB.
4. **The right FDT.** Every FDT appears as **Movetrics-BLE** (the Android app shows **F1-3D** and four characters). If you have several, switch the others off and connect again from **Home** in the app.
5. **Pairing.** A phone that has not connected before must be paired: press the FDT's **reset button once**, connect within two minutes and accept **Pair**. The FDT remembers three devices; pairing a fourth makes it forget the oldest. [Connect over Bluetooth](/hardware/bluetooth/)
6. **An old pairing.** If the phone lists Movetrics-BLE as paired but the app cannot use it, remove it in the phone's Bluetooth settings ("Forget this device"), press the reset button once and pair again.
7. **Restart both.** Close the app completely, switch Bluetooth off and on, switch the FDT off and on, then open the app.
8. **Start from scratch.** Two presses of the reset button within ten seconds make the FDT forget every device. Then remove Movetrics-BLE from each phone and pair them again, one press per phone.

## Messages in the Android app

The app says in red on **Home** what is missing.

<div class="mt-shots not-content">
<figure><a href="/img/app/bluetooth-off_en.webp"><img src="/img/app/bluetooth-off_en.webp" alt="Home with the message: Turn on Bluetooth, then try again." width="618" height="864" loading="lazy" /></a><figcaption>Switch Bluetooth on, then tap Connect again</figcaption></figure>
<figure><a href="/img/app/cannot-connect_en.webp"><img src="/img/app/cannot-connect_en.webp" alt="Home with the message: Couldn't connect to the F1-3D. Try again." width="618" height="864" loading="lazy" /></a><figcaption>Switch the FDT off and on with the plates empty, move closer, try again</figcaption></figure>
</div>

:::caution
Do not press the reset button while you are recording: it restarts the FDT and ends the recording.
:::

## The connection drops during a recording

- Move the phone closer and keep people and metal out of the line between phone and FDT.
- Keep the app open and the screen on. Some phones pause Bluetooth for apps in the background, so turn battery saving off for the Movetrics app.
- If it keeps dropping, use a USB-C cable where your device supports it.

## Still not working

[Contact support](/contact/) with the phone model and system version, the app version and the exact words on the screen.
