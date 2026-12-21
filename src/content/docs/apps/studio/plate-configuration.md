---
title: "Select and check the plate configuration"
description: "Open the configuration editor, read every part of it, check the layout against the floor, link a configuration and import the layout from the FDT."
sidebar:
  order: 6
---

The plate configuration tells Studio how many plates you use, where each lies, and which way it points. Plate numbers have no fixed left or right: the configuration decides. Each project is linked to one configuration.

## Open the configuration editor

1. Open **Database** and click the project.
2. Click **Edit** next to **Configuration**. The editor opens on the right.

[![The configuration editor with 11 numbered callouts: configurations list, chain-link icon, configuration toolbar, layout toolbar, configuration name, floor canvas, selected plate, Platform Info, Channels, Calibrate and Floor side.](/img/studio/configuration-editor.webp)](/img/studio/configuration-editor.webp)

1. **Configurations**: every saved layout.
2. **Chain link**: marks the configuration linked to the current project.
3. **Configuration toolbar**: create, save, clone, link, unlink, delete, close (see the table below).
4. **Layout toolbar**: tools to place and arrange plates (see the table below).
5. **Configuration Name**.
6. **Floor**: a grid seen from above, with **Front**, **Back**, **Left** and **Right**.
7. **Plate**: grey when not selected, yellow when selected. The red dot marks the plate's reference corner.
8. **Platform Info**: for the selected plate, its ID, position, orientation (for example N), type, size, and **Thickness**.
9. **Channels**: the signals recorded from this plate (**Force X/Y/Z**, **Moment X/Y/Z**, **Sync**).
10. **Calibrate**: Movetrics service only. [See below](#calibrate-is-for-movetrics-service)
11. **Floor side**: the size of the floor grid, for example 2 m.

Clicking another configuration in the list (1) only shows it. The project stays linked to the configuration with the chain link until you click **Link to current project**.

## The toolbars

| Configuration toolbar | What it does |
|---|---|
| **Create new configuration** (+) | Starts an empty floor |
| **Save configuration** | Saves the layout shown |
| **Clone configuration** | Copies the layout shown |
| **Link to current project** | Makes the layout shown the project's configuration |
| **Unlink from project** | Removes the link |
| **Delete configuration** | Deletes the layout shown |
| **Close this window** (×) | Closes the editor; asks first if something changed |

| Layout toolbar | What it does |
|---|---|
| **Reset tool** (arrow) | The normal pointer: select and move plates |
| **Move all platforms to top-left corner** | Packs the layout into the corner |
| **Single platform** (1), **Double platform** (2), **Combo platform** (3), **Quad platform** (4) | Places that plate type |
| **Custom platform** | Click to place; hold Shift and drag to resize |
| **Delete platform** | Removes the selected plate |
| **Snap to Grid** | Aligns plates to the grid |
| **Import platform layout from connected controller** | Reads the plates from the FDT |

## Check the layout against the floor

1. Click each plate on the floor grid. **Platform Info** shows its number, position and orientation.
2. Compare each plate number with the plate on the floor.
3. Compare the red corner with the mark on each real plate.
4. For tests with one foot on each plate, note which plate takes which foot.
5. For gait, check the walking direction against **Front** and **Back**.

If it does not match, select the configuration that does, or move the real plates to match. [Position and orient the plates](/hardware/position-and-orient-the-plates/)

## Link a configuration to the project

1. Click the configuration in the list (1).
2. Click **Link to current project**. The chain link moves to it.
3. Close the editor. When you leave **Database**, click **Save** to save the project.

## Import the layout from the FDT

With the FDT connected, **Import platform layout from connected controller** places the plates the FDT reports.

1. Click **Create new configuration** (+) for an empty floor, or open the layout to replace.
2. Click **Import platform layout from connected controller** (the last button in the layout toolbar).
3. If the floor already holds plates, Studio warns that they will be replaced:

[![The Import from controller warning: the floor already contains platforms, and the import will replace them. Yes and No buttons.](/img/studio/configuration-import-warning.webp)](/img/studio/configuration-import-warning.webp)

4. Click **Yes** to replace them, or **No** to keep the layout.
5. Studio confirms, for example "2 platform(s) imported from controller."
6. Type a **Configuration Name**, check the positions against the floor, and click **Save configuration**.

## When Studio asks about unsaved changes

Closing the editor after a change shows "The configuration '…' has unsaved changes. Do you want to save before closing?" Studio can ask this even after you only clicked plates or browsed the list.

- **Save** keeps the layout as it is on screen.
- **Discard** drops the changes. Choose it whenever you did not mean to change the layout.
- **Cancel** returns to the editor.

## Calibrate is for Movetrics service

In Studio, calibration is done by Movetrics, at delivery and at every TRU Check. The **Platform Calibration** window has buttons that change how a plate converts its sensor signal into force, so it is not part of normal use.

[![The Platform Calibration window with per-axis buttons for Force X, Y and Z and three live plots.](/img/studio/calibration-window.webp)](/img/studio/calibration-window.webp)

If you open it by mistake, close it with its × without pressing anything else, and tell us if you are unsure. [Zero and calibration: the difference](/hardware/tare-and-calibration/)

Related: [Position and orient the plates](/hardware/position-and-orient-the-plates/) · [Create or select a project and Subject](/apps/studio/project-and-subject/)
