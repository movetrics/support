---
title: "Sync and analog outputs"
description: "Use the plates together with motion capture, EMG, cameras or a laboratory's analog inputs."
sidebar:
  order: 15
---

The FDT has two ways to work with other laboratory equipment.

## Sync In and Sync Out

Three 3.5 mm jacks on the front of the FDT, labelled Sync Out, Sync In 1 and Sync In 2; TTL logic level, 3.3 V high. They share a trigger with the rest of your laboratory, for example motion capture, EMG or a camera system: Sync In takes a trigger from another system, Sync Out passes one on. How to line up recordings from several systems is explained step by step at [developers.movetrics.com: record with EMG and cameras](https://developers.movetrics.com/start/emg-and-cameras/).

- Use shielded cables and connect only TTL-level signals. Higher voltages can damage the FDT and are not covered by the guarantee.
- Check the other system's trigger level. If it needs 5 V, ask us first.

## Analog outputs

A DB-25 female connector with 16 outputs, ±10 V, for plates 1 and 2. 0 V is zero load; to get the value, multiply the voltage by the units per volt.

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
- The CoP outputs read 0 V while Fz is below 30 N, and they move in 1 cm steps. For finer centre of pressure, use the digital data.
- Each FDT can read a few tens of millivolts off zero at rest. Record a few seconds with the plates empty and the FDT streaming, and subtract each channel's mean.
- Connect inputs with 10 kΩ or more input resistance.
- For timing to the millisecond, use the digital stream with Sync In, not the analog outputs: the analog values come out a little after the force.

Ask us for the connector's pin assignment at [support@movetrics.com](mailto:support@movetrics.com). The full technical description is at [developers.movetrics.com: analog outputs](https://developers.movetrics.com/reference/23-analog-outputs/).

## Digital streaming to research software

For Lab Streaming Layer (LabRecorder), Python, MATLAB and similar, see [developers.movetrics.com](https://developers.movetrics.com/).
