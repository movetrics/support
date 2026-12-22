---
title: "How the system works, for troubleshooting"
description: "Find the cause of a problem that no other article describes: the chain from floor to result, what must always be true, and quick tests that narrow it down."
sidebar:
  order: 14
---

Use this page when no other article fits your problem, or its steps did not help. It explains how the system works, so that you, a technician or your AI assistant can work out the cause. Known problems are faster to solve from [Find your problem](/troubleshooting/start-here/).

Every check here is safe and easy to undo. Never open a plate or the FDT (Force Data Terminal), and leave **Calibrate** in Studio alone.

## The chain from floor to result

A number on the screen has passed through every link of this chain. A fault in one link shows in everything after it.

| Link | What it does | What a fault here looks like |
|---|---|---|
| 1. Floor and surroundings | Carries the plate | Trembling or slow drift, also with nobody on the plate |
| 2. Load on the plate | Everything that presses on the top | Too little: part of the load goes past the plate, for example into the floor, a mat, a wall or the next plate. Too much: something else touches the plate |
| 3. Sensors in the plate | Turn force into a signal | One plate wrong, in the same way in every software |
| 4. Zero | Sets "nothing on it" | Wrong by the same amount at every load |
| 5. Plate cables | Power the plates and carry their data, from plate to plate | A plate missing, frozen or noisy, often together with the plates behind it |
| 6. FDT | Powers and reads all plates on one clock | All plates affected |
| 7. USB-C or Bluetooth | Carries the data to your device | Not found, gaps, or the connection drops. The forces that do arrive are right |
| 8. Your device | Runs the software | The same system works with another device |
| 9. Settings | Say which plate is where, left or right, and which way is forward | Clean curves, but sides, directions or the plate layout are wrong |
| 10. Calculation | Turns the curves into results | The curves are right, one result is not |

Two questions often remove half the chain:

- **One plate or all plates?** One plate points to links 1 to 5 and to its settings. All plates at once point to the FDT, the first cable, the connection, the device or the software.
- **One device or every device?** If a second phone or computer shows the same fault, the first device is not the cause.

## What must always be true

These follow from physics. If one of them is not true, you know where to look.

1. **An empty plate that was just zeroed reads about zero.** A few newtons up and down are normal.
2. **A person standing still puts their whole weight on the plates,** however they share it between them. One kilogram is 9.81 N, so 80 kg reads about 785 N in total. Moving weight from one foot to the other changes the shares, not the total.
3. **A zero taken with something on the plate is wrong by that weight.** Empty, the plate then reads minus that weight, and every load reads too low by the same amount.
4. **In the air, the total is zero.** If the curve shows another value while the person is off the ground, the zero is wrong by that value.
5. **From standing still to standing still, the average total is the body weight,** whatever happens in between, a jump included.
6. **The sideways forces of a person standing still add up to about zero.** One plate alone can show some, because the feet push slightly apart. If the total stays clearly sideways, the floor slopes, or the person or a plate touches something.
7. **A working plate reacts to every touch.** A line that keeps exactly the same value, even when you tap the plate, is not a measurement: no new data is arriving from that plate.
8. **A slow screen does not shift the recording.** The FDT stamps every sample with the time. A live view that lags behind can still belong to a good recording.

## Wrong zero or wrong scale?

When the weight is wrong, compare a light load with a heavy one, for example a person of known weight without and with a full backpack that you have weighed.

- **Wrong by the same amount both times:** the zero. Empty the plates, zero again and check what touches them.
- **Wrong by the same share, such as 5 % both times:** the scale. Check the unit (N, kg or lb), the scale you compare with and, in the app, the body-weight calibration on this phone. If it stays, [contact support](/contact/).
- **Different every time:** something moves or touches. Check the floor, the feet, mats, cables and how still the person stands.

## Tests that narrow it down

Change one thing at a time. If a change makes no difference, put it back.

| Test | What it tells you |
|---|---|
| **Tap** each plate with your hand and watch its line. | The line reacts: this plate and its cable deliver data. No reaction: check the plate cables and which plate the screen shows. |
| **Same person, one plate after the other.** They stand still with both feet on plate 1, then on plate 2. | Both should read about the same. If one differs clearly, that plate, its zero or what touches it is the cause. |
| **Turn round.** The person stands on both plates, then turns to face the other way, so the feet swap plates. | The difference moves with the foot: it comes from how the person stands. It stays with the plate: it comes from the plate or its zero. |
| **Swap the plate cables with each other.** FDT off first, plates empty when you switch it on. | The fault moves, spreads to more plates or disappears: it is a cable or a loose plug. It stays exactly the same: it is not the cables. |
| **One plate alone.** FDT off, connect only one plate, with the cable that works. Then the other plate. | Shows whether one plate, or having both connected, causes the fault. The software may report a missing plate; that is expected here. |
| **Another device,** or Bluetooth instead of USB-C. Close the software on the first device. | The fault is gone: look at the first device, its cable or its settings. It stays: look at the FDT and the plates. |
| **Battery only.** Unplug the 12 V adapter, and the laptop's charger too. | Trembling lines get calm: the disturbance comes in through the power supply. Try another socket or charger. |
| **Quiet room.** Empty plates, everyone stands still, fans, treadmills and machines off. | The lines get calm: the plates measure vibration of the floor. Move them to a stiffer place. |
| **Catch it in the act.** One person watches the line, another watches the room, the cables and the people, and they compare notes each time it happens. | What happens at the same moment is the likely cause: a door shuts, a desk moves, someone steps close, a machine starts. |
| **Live or saved?** Open the recording and look at the same moment. | The saved curve is fine: only the display had the problem. |

A plate keeps its number wherever it sits in the cable chain. Changing the order of the plates does not turn plate 1 into plate 2.

If it worked before, go back to how it was then: the same place, cable, device and settings. If that works, change back one thing at a time until the fault returns.

If it happens only at certain times, on certain days or with certain people, ask first what is different then: what runs, stands, moves or is done differently, also in the next room.

## Easy to miss

**The FDT is not found**

- The back of the FDT has three USB-C sockets. Only **PC / COM** connects to your computer.
- The cable charges but carries no data. Test it with something that needs data, such as copying a file from a phone.
- A phone nearby, in a pocket or the next room, has connected to the FDT by itself and holds it.
- The phone is looking for another FDT that it knows, and that one is switched off.
- A company computer blocks new USB or serial devices. Try a private computer, then ask your IT department.
- A docking station or a monitor with USB sockets sits between the FDT and the computer.

**The weight is wrong**

- The bathroom scale is wrong. Many scales read wrong on carpet. Compare on a hard floor, in the same clothes and shoes.
- A heel or toe rests partly on the floor or on the next plate.
- A mat lies across two plates, or over a plate's edge, and carries part of the load.
- The person holds on to something, such as a rail, a wall or a barbell on a rack.
- Someone else touches the plate, such as the tester with a foot on its edge.
- Someone stepped on before zeroing had finished.
- Two phones show different weights: a body-weight calibration applies only on the phone where it was done.

**The lines tremble, drift or freeze**

- Someone walks past on a wooden floor, or a fan, treadmill, washing machine or road traffic shakes it.
- Sun, a heater, underfloor heating or an open window changes the temperature of one plate.
- A plate stops at the value it had when its cable came loose, and stays there after the person has stepped off.
- A plate is missing because the recording started within seconds of switching on. Wait ten seconds and start again.
- Rarely: a spare cable is plugged into the last plate and its other end hangs loose. Unplug it, with the FDT off.

**Left and right, or forward and back, look wrong**

- The plates changed places, or one was turned round, and the layout in the software stayed the same.
- The person faces the other way.

**A result does not match another device**

- The two devices use different methods. A jump height from the time in the air reads higher when the person lands with bent legs. One from the force curve depends on standing still at the start.
- The movement was not the same: arms, depth, shoes, or a small extra dip.

**Gaps, or the connection drops**

- The FDT's battery is low, the laptop saves USB power, or the phone's screen locks.
- A second device connects and takes over the data.
- Only at certain times: many wireless devices nearby, such as the heart-rate belts and headphones of a class next door. USB-C is not affected.

## Stop and write to us

Stop using the system if something is hot, smells, is wet, swollen, cracked or has been dropped. Unplug it if that is safe.

Contact support if two or three of these tests have not shown the cause, or if they point to a plate or the FDT itself. Tell us which tests you did and what each one showed, so that nobody has to start again. [Prepare a useful support request](/contact/prepare-a-support-request/)

Related: [Find your problem](/troubleshooting/start-here/) · [Zero and calibration: the difference](/hardware/tare-and-calibration/) · [Ask your AI assistant](/start/ask-ai/)
