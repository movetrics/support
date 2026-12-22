---
title: "The FDT is not detected"
description: "Studio, the Mac app, an Android device or the browser does not find the FDT over USB-C."
sidebar:
  order: 3
---

Use this page when Studio, the Mac app, an Android device or the browser does not find the FDT over a USB-C cable. Work through the steps in order and test after each one.

## Try in this order

1. **Is the FDT on and awake?** Check that its power switch is on. After 5 minutes without a connection it goes to sleep; switch it off and on with the plates empty to wake it. If it does not switch on, see [The FDT does not switch on or charge](/troubleshooting/fdt-does-not-switch-on-or-charge/).
2. **Is another device using it?** Close the Movetrics app on phones and tablets, close Studio and close any browser tab with Movetrics Cloud. Only one device can use the FDT at a time.
3. **Is it the right socket and cable?** The FDT has three USB-C sockets on its back: use the one marked **PC / COM**. Use the supplied USB-C cable, plugged straight into the computer, not through a hub. Many USB-C cables carry power only. Try another USB port.
4. **Restart in the right order.** Close the software, switch the FDT off, wait five seconds, switch it on with the plates empty, then open the software.
5. **Windows (Studio):** the first time, Windows installs a USB driver for the FDT; wait for it to finish. While connected, the FDT appears in Device Manager under **Ports (COM & LPT)** as a USB serial port. If it has a warning sign, unplug, wait, and plug it in again with the internet on, so that Windows can fetch the driver.
6. **Browser (Cloud):** use Chrome, Edge or Firefox on a desktop computer. Safari and browsers on iPhone or iPad cannot use USB devices. When the browser asks, choose the FDT and allow access. If you clicked **Cancel** before, start the connection again.
7. **Android:** the phone or tablet must support USB OTG. Allow the Movetrics app to use the USB device when Android asks. Many phones cannot power the FDT for long, so charge it first.
8. **Mac:** use a USB-C port on the Mac itself, and allow the Movetrics app access when macOS asks.

## What Studio shows without an FDT

Studio calls the FDT the **controller**. Without one, you see these signs:

- A question mark at the right end of the status bar, instead of battery bars.
- **Preferences** › **Serial** › **Port** is empty. With an FDT it shows its port, for example COM3.
- Clicking a test tile on **Home** shows "Critical Error": "Measure features require registration and controller connected". Connect the FDT. If it is connected and the message stays, your Studio licence is not activated. [Software licence](/buying/software-licence-and-updates/)

[![The message "Measure features require registration and controller connected".](/img/studio/message-measure-requires-registration.webp)](/img/studio/message-measure-requires-registration.webp)

- **Calibrate** in the configuration editor shows "Controller not connected. Please connect the controller before calibration."

[![The message "Controller not connected. Please connect the controller before calibration."](/img/studio/message-controller-not-connected.webp)](/img/studio/message-controller-not-connected.webp)

After connecting the FDT, restart Studio with the plates empty. If the connection drops while Studio is open, you see "Controller Disconnected". [Studio says "Controller Disconnected"](/troubleshooting/controller-disconnected/)

## Still not found

[Contact support](/contact/) with the computer and operating system, the software and its version, what the FDT does when you switch it on, and whether Windows Device Manager shows it.
