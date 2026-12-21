---
title: "Add your plates to a camera system's C3D"
description: "In Movetrics Cloud, combine a recording with the motion capture C3D of the same take: one file with the markers and the plates, placed and lined up in time."
sidebar:
  order: 7
---

If your laboratory records markers with a camera system, Movetrics Cloud can add the plates' data to that system's C3D file. You get one C3D with the camera's markers and your forces, with each plate placed where it lies in the laboratory and lined up in time with the markers. Motion-analysis software such as OpenSim and Visual3D then reads force and centre of pressure where the plate really is.

## What to record

Plan this before the session. The combined file can only be as good as what you recorded.

1. **A marker on each of the four corners of every plate.** Cloud finds the plates by these markers.
2. **A few rod taps, once for each laboratory layout.** Take a rod with a marker at its tip, name that marker `rod`, `tap`, `wand` or `tip` in your camera software, and tap each plate 3 to 5 times near different corners. The taps show which way round each plate lies, line up the two clocks and check that the centre of pressure falls under the tip. This take gives you a plate setup (see below); keep it and use it for later takes in the same layout.
3. **A way to line up the two clocks.** The best is a cable from the camera system's sync output to the FDT's Sync In. Without a cable, the rod taps do it. [Sync and analog outputs](/hardware/sync-and-analog-outputs/)
4. **Get the FDT recording of the same take into Cloud:** record it live in Cloud, or record it in the Movetrics app and upload it.

## Combine the two files

1. In Movetrics Cloud, open the recording of the take.
2. Click **Download**.
3. Choose **With your camera's C3D**.
4. Under **Camera C3D of the same take**, pick the camera system's C3D file.
5. For a take without rod taps, also pick the plate setup you saved from an earlier take, under **Plate setup from an earlier take (optional)**.
6. Click **Download**.

You get a ZIP file. It holds:

- the combined C3D,
- a report of how well the two files lined up, and what could not be checked,
- a plate setup to use for your next takes in the same layout.

The dialog stays open and says either **Combined. Every check passed.** or **Combined with warnings. The report in the ZIP says what to look at.** Read the report before you use a file with warnings.

Cloud reads your camera file only to make this download. It does not store it, and your recording does not change.

## Lining up by hand

If neither a sync cable nor rod taps are in the take, open **Line up by hand** in the same dialog and enter when the FDT's first sample came, in milliseconds after the camera's first frame. Use this only when you know that offset.

## Check your first file

For each new laboratory layout, open the first combined file in your own analysis software. The force vector should rise from the plate under the foot. If your analysis uses the horizontal forces (Fx, Fy), push the rod into each plate at a slant in the take that saves your setup; the report then checks their directions too.

## If Cloud refuses the take

Cloud says why. The most common reasons:

- **The file is not a C3D.** Choose the camera system's `.c3d` file of the same take.
- **The plates cannot be found.** Check that each plate has four corner markers and that they are visible in the take.
- **The clocks cannot be lined up.** Wire the sync cable, record rod taps, or enter the offset under **Line up by hand**.
- **"Too many merges" or "Two merges are being prepared".** Wait a few minutes and try again.

Still stuck? [Contact support](/contact/) with the report from the ZIP, or the message Cloud showed.

For scripts and the full method, see [developers.movetrics.com: plates in your camera's C3D](https://developers.movetrics.com/start/camera-c3d/).
