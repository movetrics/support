---
title: "Studio says \"Controller Disconnected\""
description: "Studio lost the connection to the FDT. Reconnect, check that data flows, and restart Studio if it does not."
sidebar:
  order: 3
---

Studio calls the FDT the **controller**. This message means Studio lost the USB connection to it, for example because the cable came loose or the FDT was switched off or went to sleep. Your saved examinations are not affected.

[![The message Controller Disconnected: "The connection to the controller was lost: The I/O operation has been aborted because of either a thread exit or an application request. Please check the USB connection and press Reconnect, or close." Reconnect is marked 1 and Close is marked 2.](/img/studio/message-controller-disconnected.webp)](/img/studio/message-controller-disconnected.webp)

1. **Reconnect** tries to connect to the FDT again.
2. **Close** closes the message without reconnecting.

## Reconnect

1. Keep every plate empty.
2. Check that the FDT is switched on and that the USB-C cable sits firmly in the FDT and in the computer.
3. Click **Reconnect**.
4. On **Home**, check the project, the configuration and the Subject, then start the test.
5. Check that the tare finishes and that ForceZ rises when the person steps on. If it does, the connection is back.

## If no data comes after Reconnect

Sometimes the message goes away, but the lines stay flat or the tare does not finish. Restart in this order:

1. Press **Abort** if a test is open.
2. Click **Exit** at the top right of Studio.
3. Switch the FDT off, wait five seconds, and switch it on with the plates empty.
4. Start Studio again and wait until it has finished starting. Keep the plates empty.
5. On **Home**, select the project, the configuration and the Subject again. After a restart, Studio may show a different Subject.
6. Start the test.

## Prevent it

- Use the supplied USB-C cable, plugged straight into the computer, not through a hub.
- Keep the FDT switched on and connected for the whole session. [The FDT is not detected](/troubleshooting/fdt-not-detected/)

## Contact support if

The message keeps coming back during a session, or Studio still shows no data after a full restart. Note the time, what Studio was doing, and the Studio version from **Preferences** › **About**. [Contact support](/contact/)

Related: [The FDT is not detected](/troubleshooting/fdt-not-detected/) · [Zero does not finish](/troubleshooting/tare-does-not-finish/)
