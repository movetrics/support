---
title: "Sync and analog outputs"
description: "Use the plates together with motion capture, EMG, cameras or a laboratory's analog inputs."
sidebar:
  order: 15
---

The FDT has two ways to work with other laboratory equipment.

## Sync In and Sync Out

Two 3.5 mm mono jacks, TTL logic level, 3.3 V high. They share a trigger with the rest of your laboratory, for example motion capture, EMG or a camera system: Sync In takes a trigger from another system, Sync Out passes one on. How to line up recordings from several systems is explained step by step at [developers.movetrics.com: record with EMG and cameras](https://developers.movetrics.com/start/emg-and-cameras/).

- Use shielded cables and connect only TTL-level signals. Higher voltages can damage the FDT and are not covered by the guarantee.
- Check the other system's trigger level. If it needs 5 V, ask us first.

## Analog outputs

A DB-25 female connector with 16 outputs, ±10 V, for plates 1 and 2: Fz, Fx, Fy, Mx, My, Mz, CoP x and CoP y for each plate. Scaling:

| Signal | Full scale | Scale factor |
|---|---|---|
| Fz | ±8,000 N | 1.25 mV/N |
| Fx, Fy | ±2,000 N | 5 mV/N |
| Mx, My, Mz | ±720 N·m | 13.89 mV/N·m |
| CoP x | ±15 cm | |
| CoP y | ±30 cm | |

Outputs update up to 500 times per second per plate, are within 1 % of the digital values, and clamp at full scale. The pin assignment is on the [FDT product sheet](https://movetrics.com/specs/#downloads) and available from support.

## Digital streaming to research software

For Lab Streaming Layer (LabRecorder), Python, MATLAB and similar, see [developers.movetrics.com](https://developers.movetrics.com/).
