---
title: "Movetrics Cloud problems"
description: "Sign-in codes, uploads, live capture in the browser and pages that do not load."
sidebar:
  order: 13
---

Find your symptom below. Most Cloud problems are about sign-in, the connection to the FDT in the browser or uploads.

## Sign-in

**The sign-in code does not arrive.** Look in spam and other tabs, check the email address and request a new code; only the newest code works. If none comes, the address may not have access yet: [ask for access](/apps/cloud-sign-in/#access). Your IT department may need to allow mail from movetrics.com. [Sign in](/apps/cloud-sign-in/)

**The code is rejected.** A code works once and for 10 minutes. Request a new one.

## Measuring in the browser

**The FDT does not appear.** Use Chrome, Edge or Brave on a desktop computer and connect with a USB-C cable or over Bluetooth. Close the Movetrics app on phones and Studio on the computer, then choose the FDT when the browser asks. [The FDT is not detected](/troubleshooting/fdt-not-detected/)

**"This browser cannot reach the plates".** Open the page in Chrome, Edge or Brave on a computer. Safari, and every browser on iPhone and iPad, cannot connect to the FDT.

**"Another program is using the plates" or "The FDT is busy".** Close Movetrics Studio on the computer and the Movetrics app on every phone. Capture goes on by itself.

**"The plates are used in another tab".** Go on in that tab, or bring the plates to this one.

**"The FDT does not know this computer yet".** This is about Bluetooth. Press the FDT's reset button once and choose **Try now** within two minutes. If the computer asks about pairing, say yes.

**"Bluetooth is off", but it is on.** In Brave, Bluetooth for websites is off until you allow it: [switch it on once](/apps/cloud-live-capture/#bluetooth-in-brave-switch-it-on-once). On a Mac, also open **System Settings > Privacy & Security > Bluetooth** and check that your browser is allowed. To measure straight away, use the cable.

**The FDT is missing from the Bluetooth list.** Switch it on and go near it. While another device uses it over Bluetooth, it does not appear.

**"The FDT finds no plate".** Check the cables between the FDT and the plates, then switch the FDT off and on with the plates empty.

**"Readings are missing" or "The plates have gone quiet".** Over Bluetooth, go closer to the FDT or use the cable. With the cable, check the plugs of the plates. [Gaps or jumps in the data](/troubleshooting/gaps-in-the-data/)

**A recording is not in Cloud.** Recordings stay in the browser they were made in until they are sent. Open Capture on the same computer, in the same browser and signed in with the same account, then find the recording under **Recordings** and choose **Send**. If it says **Stays on this computer**, it cannot go to Cloud, for example because the camera alone made it: save it as a file.

## Uploading and importing

**An upload hangs.** Keep the tab open until it finishes: closing it loses a file that has not finished uploading. Check your internet connection; large files take longer.

**A Studio export asks setup questions, appears as an empty recording or shows only one plate.** You probably uploaded only part of the export. Upload all the files of the examination together: the `-channels.csv`, its `-details.csv` and its `-configuration.csv`. Delete the earlier import first. [Import from Studio](/apps/cloud-import-files/#from-movetrics-studio)

**An imported file is refused.** See [Import files](/apps/cloud-import-files/). If you think the format should work, send us a sample with names removed.

## Results and pages

**A result is missing or looks wrong.** Open the recording: each result names its method and version. Check the test, the person and the plate layout. [A result does not look right](/troubleshooting/result-looks-implausible/)

**A sway value is missing from an older standing test.** Choose **Update the result** on its **Overview**. Cloud now leaves out noise and the moments of stepping on and off, and shows the sway again once the result is updated. [Update older results](/apps/cloud-check-a-jump/#update-older-results)

**A page does not load.** Reload it, then try a private window (only to look at results, not to measure: it keeps no recordings). If Movetrics Cloud is down for everyone, we know about it and are working on it; write to [support@movetrics.com](mailto:support@movetrics.com) if it lasts.
