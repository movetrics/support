---
title: "Sync and analog outputs"
description: "Use the plates together with motion capture, EMG, cameras or a laboratory's analog inputs."
sidebar:
  order: 15
---

The FDT works with other laboratory equipment in three ways:

- **Sync In and Sync Out:** share one trigger signal, so that recordings can be lined up in time.
- **Analog outputs:** send the forces as voltages into your laboratory's recording system.
- **Digital streaming:** send the data over USB to research software such as Lab Streaming Layer, Python or MATLAB.

## Sync In and Sync Out

The three 3.5 mm jacks on the front of the FDT, labelled Sync Out, Sync In 1 and Sync In 2, put the plates on the same trigger line as your motion capture, EMG or camera system.

- **Sync In** takes your system's trigger as a logic signal of 0 to 5 V (TTL).
- **Sync Out** passes the signal straight on at 3.3 V, so one trigger line runs through the FDT to the next device.
- A TTL input reads 3.3 V as "high". If the next device's input is specified for 5 V only, put a level shifter into the cable.
- Use shielded cables and connect only logic signals of 0 to 5 V. Higher voltages can damage the FDT and are not covered by the guarantee.

Wiring for Delsys, Noraxon, Qualisys, Vicon and other systems, step by step: [movetrics.com: connect force plates to EMG and motion capture](https://movetrics.com/connect-emg-motion-capture/). How to line up the recordings in your own code: [developers.movetrics.com: record with EMG and cameras](https://developers.movetrics.com/start/emg-and-cameras/).

## Analog outputs

A DB-25 female connector on the back gives 16 outputs of ±10 V for plates 1 and 2. Your system reads them with its own clock, alongside its cameras or EMG, as with any analog force plate. 0 V means no load, as set by the last zero, so keep the plates empty while the FDT starts. To convert a voltage into a value, multiply it by the units per volt in this table.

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

- The outputs carry values **only while the FDT streams data**, that is, while the app, Studio or Cloud is recording or showing live data.
- They update up to 500 times per second per plate.
- A value beyond full scale stays at the end of the range. On a heavy lift the analog Fz stops at 8,000 N per plate even if the plate measures more; use the digital data for such lifts.
- **Fy and Mx** (A3, A5, A11, A13) have the opposite sign to what Movetrics Studio shows.
- The CoP outputs read 0 V while Fz is below 30 N, and they move in 1 cm steps. For millimetre centre of pressure, let your software compute it from the forces and moments, or use the digital data.
- On the F1-3D S, Mz is calculated, not measured.
- At rest, an output can be a few tens of millivolts away from 0 V. To remove this, record a few seconds with empty plates while the FDT streams, and subtract each channel's average.
- Connect inputs with 10 kΩ or more input resistance.

### Timing of the analog outputs

The analog values arrive at your system after a short delay. It is the same in every recording made with the same settings, so you measure it once:

1. Connect a switch to another input of the same recording system. Tap a plate ten times with a rod that closes this switch at the moment of contact.
2. Measure the time from the switch signal to the start of the force. That is your delay.
3. Enter it as an offset in your analysis, or shift the force channels by it. It stays valid as long as the sampling rate and the filter settings stay the same.

We do this check with you during setup. If you need millisecond accuracy, ask us to switch off the FDT's low-pass filter for the analog outputs, and filter the data afterwards in your software with a zero-lag filter. The numbers for each setting are on [movetrics.com: timing of the analog outputs](https://movetrics.com/connect-emg-motion-capture/).

Ask us for the connector's pin assignment at [support@movetrics.com](mailto:support@movetrics.com). The full technical description is at [developers.movetrics.com: analog outputs](https://developers.movetrics.com/reference/23-analog-outputs/).

## Digital streaming to research software

Over USB-C the FDT sends 2,000 samples per second per plate with one or two plates, and 1,000 with three or more. Every sample carries a time stamp from the FDT's clock, which is the same for all plates. For laboratory timing, use USB, not Bluetooth.

For Lab Streaming Layer (LabRecorder), Python, MATLAB and similar, see [developers.movetrics.com](https://developers.movetrics.com/).
