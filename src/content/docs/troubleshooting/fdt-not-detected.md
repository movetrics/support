---
title: "The FDT is not detected"
description: "Studio, the Mac app, an Android device or the browser does not find the FDT over USB-C."
sidebar:
  order: 3
---

![Checks when the computer does not find the FDT](/img/old/movetrics-support-v2-troubleshoot-controller.webp)

Work through these in order and test after each step.

1. **Is the FDT on and awake?** Check its power switch is on. After 10 minutes without a connection it goes to sleep; switch it off and on with the plates empty to wake it. If it does not switch on, charge it: [The FDT does not switch on or charge](/troubleshooting/fdt-does-not-switch-on-or-charge/).
2. **Is another device connected?** Close the Movetrics app on phones and tablets, close Studio, and close any other browser tab with Movetrics Cloud. Only one device can use the FDT at a time.
3. **Is it the cable?** Use the supplied USB-C cable, plugged straight into the computer, not through a hub. Many USB-C cables carry power only. Try another USB port.
4. **Restart in the right order.** Close the software, switch the FDT off, wait five seconds, switch it on with the plates empty, then open the software.
5. **Windows (Studio):** the first time, Windows installs a USB driver for the FDT; wait for it to finish. In Device Manager, the FDT appears under **Ports (COM & LPT)** as a USB serial port while it is connected. If it shows with a warning sign, unplug, wait, and plug in again with internet on, so Windows can fetch the driver.
6. **Browser (Cloud):** use Chrome, Edge or Firefox on a desktop computer; Safari and iPhone or iPad browsers cannot use USB devices. When the browser asks, choose the FDT in the list and allow access. If you clicked "Cancel" before, start the connection again.
7. **Android:** the phone or tablet must support USB OTG. Allow the Movetrics app to use the USB device when Android asks. Many phones cannot power the FDT for long; charge it first.
8. **Mac:** use a USB-C port on the Mac itself, and allow the Movetrics app access when macOS asks.

## Still not found

Note the computer, its operating system, the software and version, what the FDT does when you switch it on, and whether the Device Manager (Windows) shows it. Then [contact support](/contact/).
