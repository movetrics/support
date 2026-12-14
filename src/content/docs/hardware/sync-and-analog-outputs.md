---
title: "Sync and analog outputs"
description: "Use the plates together with motion capture, EMG, cameras or a laboratory's analog inputs."
sidebar:
  order: 15
---

The FDT has two ways to work with other laboratory equipment.

## Sync In and Sync Out

Three 3.5 mm jacks on the front of the FDT, labelled Sync Out, Sync In 1 and Sync In 2. They put the plates on the same trigger line as the rest of your laboratory, for example motion capture, EMG or a camera system.

- **Sync In** takes your system's trigger as a logic signal of 0 to 5 V (TTL).
- **Sync Out** passes that level straight on at 3.3 V, as it arrives. One trigger line runs through the FDT to the next device.
- 3.3 V is a valid high level for TTL inputs. If the next device's input is specified for 5 V only, put an inline level shifter in the cable.
- Use shielded cables and connect only logic signals of 0 to 5 V. Higher voltages can damage the FDT and are not covered by the guarantee.

Wiring for Delsys, Noraxon, Qualisys, Vicon and other systems, step by step: [movetrics.com: connect force plates to EMG and motion capture](https://movetrics.com/connect-emg-motion-capture/). How to line up the recordings in your own code: [developers.movetrics.com: record with EMG and cameras](https://developers.movetrics.com/start/emg-and-cameras/).

## Analog outputs

A DB-25 female connector with 16 outputs, ±10 V, for plates 1 and 2. Your system samples them on its own clock, next to its cameras or EMG, like any analog force plate. 0 V is the zero taken at start-up or at zero, so keep the plates empty while the FDT starts. To get the value, multiply the voltage by the units per volt.

| Plate 1 | Plate 2 | Signal | Full scale at ±10 V | Units per volt |
|---|---|---|---|---|
| A1 | A9 | Fz | ±8,000 N | 800 N |
| A2 | A10 | Fx | ±2,000 N | 200 N |
| A3 | A11 | Fy | ±2,000 N | 200 N |
| A4 | A12 | Mz | ±720 N·m | 72 N·m |
| A5 | A13 | Mx | ±720 N·m | 72 N·m |
| A6 | A14 | My | ±720 N·m | 72 N·m |
| A7 | A15 | CoP x | ±15 cm | 1.5 cm |
| A8 | A16 | CoP y | ±30 cm | 3 cm |

Good to know before you record them:

- The outputs carry values **only while the FDT streams**, that is, while an app, Studio or Cloud is recording or showing live data.
- They update up to 500 times per second per plate, and a value past full scale stays at the end of the range. On a heavy lift, Fz stops at 8,000 N per plate on the analog output even when the plate measures more; use the digital data for those.
- **Fy and Mx** (A3, A5, A11, A13) have the opposite sign to what Movetrics Studio shows.
- The CoP outputs read 0 V while Fz is below 30 N, and they move in 1 cm steps. For millimetre centre of pressure, let your software compute it from the forces and moments, or use the digital data.
- On the F1-3D S, Mz is calculated, not measured.
- Each FDT can read a few tens of millivolts off zero at rest. Record a few seconds with the plates empty and the FDT streaming, and subtract each channel's mean.
- Connect inputs with 10 kΩ or more input resistance.

### Timing of the analog outputs

The analog values reach your system after a short delay that is the same in every recording with the same settings. Remove it once:

1. Tap a plate ten times with a rod that closes a switch wired to an input of the same recording system.
2. Read the time from the switch edge to the force onset. That is your delay.
3. Enter it as an offset in your analysis, or shift the force channels by it. It holds for every recording as long as the stream rate and the filter stay the same.

We do this check with you during setup. For millisecond work, ask us to set the analog outputs without the FDT's low-pass filter, and filter afterwards in your own software with a zero-lag filter. The FDT also sends the Sync In level with every frame's analog values, so a trigger edge travels the same path as the forces and the delay cancels. The numbers for each setting are on [movetrics.com: timing of the analog outputs](https://movetrics.com/connect-emg-motion-capture/).

Ask us for the connector's pin assignment at [support@movetrics.com](mailto:support@movetrics.com). The full technical description is at [developers.movetrics.com: analog outputs](https://developers.movetrics.com/reference/23-analog-outputs/).

## Digital streaming to research software

Over USB-C the FDT streams 2,000 samples a second per plate with one or two plates, and 1,000 with three or more. Every sample carries the FDT's own time stamp, one clock for all plates. Use USB, not Bluetooth, for laboratory timing.

For Lab Streaming Layer (LabRecorder), Python, MATLAB and similar, see [developers.movetrics.com](https://developers.movetrics.com/).
