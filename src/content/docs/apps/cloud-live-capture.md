---
title: "Measure in the browser with Capture"
description: "Connect the FDT by USB-C or Bluetooth, set up your plates once, and run a guided test in Chrome, Edge or Brave, with nothing to install."
sidebar:
  order: 12
---

**Capture** is the measuring page of Movetrics Cloud. It guides the person through a test, zeroes the plates and weighs the person by itself, and shows the result straight away. It runs on a computer in **Chrome, Edge or Brave**.

Open it at [beta.movetrics.com/capture](https://beta.movetrics.com/capture), or choose **Capture** in the menu of Movetrics Cloud. You can measure without an account: your recordings then stay in this browser, and you can save them as files. To keep them in Movetrics Cloud, or to get a C3D file, you need [access to Movetrics Cloud](/apps/cloud-sign-in/#access).

No plates at hand? Choose **Try it without plates**. A simulated person then shows you every step. Simulated results are marked and never sent to Cloud.

## Connect the plates

1. Switch the FDT (Force Data Terminal) on with the plates empty. Close Studio, and the Movetrics app on every phone: only one device can use the FDT at a time.
2. In Capture, choose **Connect the plates**, then how the FDT is connected:
   - **With the cable:** plug in the USB-C cable and choose **Connect with the cable**. In the browser's list, pick the FDT. It is usually the only entry, for example "USB Serial Port" or "FT232R USB UART". The browser remembers this choice.
   - **Over Bluetooth:** stay near the FDT and choose **Connect over Bluetooth**. In the browser's list, pick **Movetrics-BLE**. Capture then asks you to press on one of your plates with your hand. If the number follows, it is your FDT: choose **Yes, it follows**.
3. If Capture says "The FDT does not know this computer yet", press the FDT's reset button once and choose **Try now** within two minutes. If the computer asks about pairing, say yes.

Use the cable when you can. It is the steadiest connection, and it charges the FDT.

### Bluetooth in Brave: switch it on once

Brave keeps Bluetooth off for websites until you allow it. Capture then says "Bluetooth is off", even when Bluetooth is on for your computer. To switch it on:

1. Copy `brave://flags/#brave-web-bluetooth-api` into Brave's address bar and press Enter.
2. Set the highlighted entry, **Web Bluetooth API**, to **Enabled**.
3. Restart Brave with the button at the bottom of the page.
4. Open Capture again and choose **Connect over Bluetooth**.

Chrome and Edge on Windows or a Mac do not need this setting. If they also say "Bluetooth is off", see [Measuring in the browser](/troubleshooting/cloud-problems/#measuring-in-the-browser).

## Show Capture your plates, once

Put the plates down where you will measure. The first time, Capture asks for their size, **Large** (35 × 60 cm) or **Small** (28 × 40 cm), and how they are placed. With two plates you choose from:

- **Side by side:** for jumps, squats and standing.
- **One behind the other:** for walking.
- **Staggered:** for walking, if the left foot always comes first.
- **They lie in another way:** turned, or on stairs. You draw them.

For the first three, measure the distance from edge to edge and type it in, then choose **Like this**. With **Staggered**, also type in how far the front plate lies to the side. Then say what the plates stand on and step on each plate when the page tells you to. This is how Capture learns which plate is which. It keeps this for the place where you measure.

Changed the plates for a walking test? Capture asks you to lay them side by side again before the next jump.

Once a day it asks **Is everything placed as last time?** Choose **No, set up again** if left and right were swapped or a plate was turned round. If the distance or the arrangement changed, open the menu of the plates at the top, choose **Change** beside **The floor**, then **The plates were moved**.

## Run a test

1. Under **Tests**, choose a test: for example a jump, a balance or strength test, a squat, sit to stand, or **Free recording** for anything else.
2. Choose **Add a person** and enter a name or a code, or measure without a name.
3. Step on and follow the large instructions. The test starts, counts and ends by itself. If a try did not count, Capture says why. A **Free recording** is different: press **Record** to start and **Stop** to end.
4. Read the result: the main number comes first, and the reason if there is none. **Report (PDF)** makes a report. **Download** gives you an Excel workbook, the force table (CSV) or the raw data (ZIP).

**Live** shows the force without a test.

## Look closer at a result

- **Play the movement.** Below the answer, press **Play**, or press one part of the movement, such as the push of a jump, to see only that one.
- **Compare.** **Compare with …** lays another try, or an earlier visit of the same person, beside it.
- **See all six channels.** Open **All forces and turning moments**.
- **See everything at once.** Switch on **PRO** at the top. The same page then shows every channel, every try and all numbers. PRO needs a wide window.

## Find a recording

**Recordings** is one list. It shows what is on this computer and, when you are signed in, what is in Movetrics Cloud. Search it, or choose a person, a test or a period. With **Select** you can send, download or delete several at once.

## Send recordings to Cloud

When you are signed in, Capture asks once whether every finished test should go to your workspace by itself: **Yes, always**, or **Only when I press send**. You can change this later in **Settings**, under **Send every recording to Cloud**.

A recording is saved in this browser first. A closed tab or a lost connection does not lose what was already recorded. It also stays in this browser after it has been sent, so on a shared computer, delete it there when you are done. The copy in Cloud stays.

:::caution[Not everything is in Cloud]
Only a recording marked **In Movetrics Cloud**, or **In Cloud** in the list, is in Cloud. With any other mark, such as **On this computer**, **Not sent yet** or **Waits for Cloud**, do not rely on a copy in Cloud, and a browser may clear its data when the disk gets full. Send such recordings, or save them as files. Do not use a private window: it forgets everything.
:::

## Measure without internet

Open Capture once with internet and leave it open for a moment. When **Settings** says "Capture is on this computer", it opens and measures without internet. Recordings wait on the computer and are sent once the internet is back and Capture is open.

If **Install** appears in **Settings**, it puts Capture beside your other programs, so that it opens like an app.

## Measure with the camera

Some tests also work with the computer's camera, with or without plates: Capture then shows movement, such as joint angles, each with its estimated error. Choose **Turn on the camera**. Pictures are not sent and not kept, unless you switch on **Film for a clip** and the person agrees: then the film stays in the open window until you choose the next person or close the page, and at most 30 minutes after the last jump. A clip you save is a file on your computer. This browser keeps where 33 points of the body were, the body height you entered and what was worked out from them. This movement data is not sent to Cloud, and a recording made with the camera alone stays in this browser. Save what you need as a file.

## Good to know

- **Keep the tab open** while you record. A computer that goes to sleep ends the recording.
- **Samples per second.** 1,000 is right for every test in Capture. 2,000 works with one or two plates.
- **Readings are missing over Bluetooth?** Go closer to the FDT, or use the cable. If the connection is too slow, Capture uses fewer readings the next time it connects, and says so.
- **Other browsers.** Safari, and every browser on iPhone and iPad, cannot connect to the FDT. On iPhone and iPad, use the Movetrics app.
- **Language.** Capture is in English and German: **Settings**, then **Language**.

Show the instructions on a phone or a TV: [Use a second screen](/apps/cloud-second-screen/). Not connecting? [Movetrics Cloud problems](/troubleshooting/cloud-problems/#measuring-in-the-browser).
