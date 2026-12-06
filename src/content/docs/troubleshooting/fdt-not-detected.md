---
title: "The FDT is not detected"
description: "Studio, the Mac app, an Android device or the browser does not find the FDT over USB-C."
sidebar:
  order: 3
---

Work through these in order and test after each step.

1. **Is the FDT on and awake?** Check its power switch is on. After 5 minutes without a connection it goes to sleep; switch it off and on with the plates empty to wake it. If it does not switch on, charge it: [The FDT does not switch on or charge](/troubleshooting/fdt-does-not-switch-on-or-charge/).
2. **Is another device connected?** Close the Movetrics app on phones and tablets, close Studio, and close any other browser tab with Movetrics Cloud. Only one device can use the FDT at a time.
3. **Is it the cable?** Use the supplied USB-C cable, plugged straight into the computer, not through a hub. Many USB-C cables carry power only. Try another USB port.
4. **Restart in the right order.** Close the software, switch the FDT off, wait five seconds, switch it on with the plates empty, then open the software.
5. **Windows (Studio):** the first time, Windows installs a USB driver for the FDT; wait for it to finish. In Device Manager, the FDT appears under **Ports (COM & LPT)** as a USB serial port while it is connected. If it shows with a warning sign, unplug, wait, and plug in again with internet on, so Windows can fetch the driver.
6. **Browser (Cloud):** use Chrome, Edge or Firefox on a desktop computer; Safari and iPhone or iPad browsers cannot use USB devices. When the browser asks, choose the FDT in the list and allow access. If you clicked "Cancel" before, start the connection again.
7. **Android:** the phone or tablet must support USB OTG. Allow the Movetrics app to use the USB device when Android asks. Many phones cannot power the FDT for long; charge it first.
8. **Mac:** use a USB-C port on the Mac itself, and allow the Movetrics app access when macOS asks.

## What Studio shows without an FDT

Studio calls the FDT the **controller**.

- The icon at the right end of Studio's status bar shows a question mark while Studio has no FDT, and battery bars once it has one.
- **Preferences** › **Serial** › **Port** shows the FDT's port, for example COM3, and is empty without an FDT.
- Clicking a test tile on **Home** shows a message titled "Critical Error": "Measure features require registration and controller connected". Connect the FDT; if it is connected and the message stays, Studio's licence is not activated. [Software licence](/buying/software-licence-and-updates/)

[![The message "Measure features require registration and controller connected".](/img/studio/message-measure-requires-registration.webp)](/img/studio/message-measure-requires-registration.webp)

- **Calibrate** in the configuration editor shows "Controller not connected. Please connect the controller before calibration."

[![The message "Controller not connected. Please connect the controller before calibration."](/img/studio/message-controller-not-connected.webp)](/img/studio/message-controller-not-connected.webp)

After connecting the FDT, restart Studio with the plates empty.

If the connection drops while Studio is open, Studio shows "Controller Disconnected". [Studio says "Controller Disconnected"](/troubleshooting/controller-disconnected/)

## Still not found

Note the computer, its operating system, the software and version, what the FDT does when you switch it on, and whether the Device Manager (Windows) shows it. Then [contact support](/contact/).
