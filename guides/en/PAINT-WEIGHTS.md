---
kind: how-to
summary: Paint a piece's weights, close a gap between two pieces, and fix weights a save dropped.
---

# Paint weights in Blender

Weights say which bones move each vertex. Overtone's **Weights** panel sets Blender up for painting with one button,
closes gaps between pieces, and finds the vertices a save had to change.

## Before you start

- The mod is open in Blender ([Open a mod and save it](EDIT-IN-BLENDER.md#open-a-mod-and-save-it)).
- The sidebar shows Overtone. Press **N** and open the **Overtone** tab.

## Your first stroke

1. Select a piece.
2. Under **Weights**, press **Paint weights**. The piece shows its weights in colour.
3. **Alt+click** a bone of `Rig`. You see that bone's weights.
4. Paint on the piece. The other side is painted too.
5. Press **Ctrl+S**. The game shows it, and you can keep painting.
6. Press **Stop painting** when you are done.

| To | Do this |
| :--- | :--- |
| Paint a bone the piece does not use yet | **Alt+click** it and paint |
| See the bend while you paint | Pose `Rig`. The pose is not saved to the mod. |
| Paint one side only | Turn off **X** at the top of the view |
| Pick a bone when **Alt** moves the window | **Ctrl+Shift+click** the bone |

**Paint weights** also removes the piece's empty vertex groups and sorts the rest.

## Close a seam between two pieces

Two pieces can come apart when a joint bends, because their weights differ. **Match seam** copies the weights from the
piece next to it.

1. Select the piece you want to change. Keep the other one visible.
2. Press **Tab** for Edit Mode.
3. Select the vertices along the seam.
4. Under **Weights**, press **Match seam**. The status bar says `Matched 54 vertices, 120 behind them`.
5. Pose `Rig` and look at the seam.

The rows behind the seam are blended so there is no crease. To blend more or fewer rows, change **Rings** under
**Adjust Last Operation**.

| You see | Do this |
| :--- | :--- |
| `3 touch nothing and stay selected` | Those are more than 2 cm from the other piece. Move them closer, or paint them. |
| `Nothing selected touches another piece` | Show the other piece, or move the two closer |
| `Select the vertices of the seam` | Select them first |
| The seam between two of the game's own pieces still opens | Leave it. The game hides it by overlap. |
| The seam closes but the light differs on each side | Use Blender's **Data Transfer** on **Custom Normals** |
| A hem over a thigh took the wrong weights | Paint it by hand |

## Find the weights a save cut

The game reads only four or eight weights on each vertex, depending on the character. Saving keeps the strongest and
drops the rest. If that changes anything, the status bar says so:
`model.glb taken; 1,204 vertices of Skirt, Belt lost a weight past 8`.

If the piece still looks right when you pose it, leave it. To fix it:

1. Select a piece the status bar named.
2. Under **Weights**, press **Select them**. Those vertices are selected.
3. In Weight Paint, choose **Weights → Limit Total** and set **Limit** to the number in the message.
4. Press **Ctrl+S**. The status bar no longer names the piece.

If **Select them** says `No vertex holds too many weights now`, you already fixed it. Press **Ctrl+S**.

## Keys

| To | Press |
| :--- | :--- |
| Pick a bone while you paint | **Alt+click** |
| Change **Rings** after **Match seam** | **F9** |
| Undo **Match seam** | **Ctrl+Z** |

## What you can't do yet

- **Match several pieces at once.** **Match seam** changes only the active piece. Press it on each one.
- **Protect a locked group.** **Match seam** changes locked vertex groups too.

## Next

- [The character skeleton](SKELETON.md): which bones hold the skin, and common mistakes.
- [Edit a mod in Blender](EDIT-IN-BLENDER.md): add pieces and bring in meshes.
- [When a mod does not draw right](TROUBLESHOOT.md).
