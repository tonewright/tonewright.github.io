---
kind: tutorial
summary: Move a skirt from one character's mod to another character in Blender, step by step.
---

# Move a piece to another character

You take a skirt from one mod, put it on another character, and see it swing in game. You do not rename any vertex
groups. A top or a hat works the same way.

Two words: the *donor* is the mod the skirt comes from, and the *wearer* is the mod that gets it.

## Before you start

- Blender is set up ([Before you start](EDIT-IN-BLENDER.md#before-you-start)).
- Both mods are in Timbre. The wearer can be a dump ([Dump the character](CREATE-A-MOD.md#1-dump-the-character)).
- In the donor, the skirt is an object of its own, not joined to the legs.
- The wearer has a skirt of its own. The new skirt swings on its bones.
- The game is running with Overtone, and the wearer's mod is on.

## 1. Get the donor's model

1. In Timbre, open the donor and press **Blender**.
2. When the mod has opened, close Blender.
3. In Timbre, press **Folder** on the donor.

You see a `.glb` file in the folder. That is the donor's model.

## 2. Open the wearer

1. In Timbre, open the wearer and press **Blender**.

You see the character, its `Part` collections and its skeleton, `Rig`.

## 3. Bring in the donor

1. Choose **File → Import → glTF 2.0 (.glb/.gltf)**.
2. Pick the donor's `.glb` file.

The donor's pieces and skeleton appear on top of the wearer.

## 4. Keep only the skirt

1. In the list at the top right, click one of the donor's pieces. It lights up in the view.
2. If it is not the skirt, point at the view, press **X** and confirm.
3. Repeat until only the skirt and the donor's skeleton are left.

The wearer now has the skirt on. Do not delete the donor's skeleton yet. Overtone needs it to place the weights.

## 5. Put the skirt in a part

1. Select every piece of the skirt.
2. Press **M** and pick a part of the wearer's clothes, such as `Lower body · Part 4`.

The skirt is now inside that collection.

## 6. Save

1. Press **Ctrl+S**.

The status bar says `Skirt taken into Part 4`. The game shows the skirt a moment later. It wears that part's textures
for now, so it looks patchy.

If the status bar says `not taken`, see [When a save is not taken](EDIT-IN-BLENDER.md#when-a-save-is-not-taken).

## 7. See it swing

1. In the game, walk and run.

The skirt moves with the legs and swings. It keeps the donor's shape, so it can cut into the body in places.

## 8. Delete the donor's skeleton

1. In the list, click the skeleton that is not `Rig`.
2. Point at the view, press **X** and confirm.
3. Press **Ctrl+S**.

Only `Rig` is left, and the skirt still moves with it.

## 9. Bring its textures

1. In Timbre, open the donor's **Inside** and click a row. The description names the skirt's textures.
2. In the wearer's `Textures` folder, make a new folder, such as `Skirt`. The wearer may have files of the same names,
   and this keeps them safe.
3. Copy the skirt's textures into it.
4. Follow [Give a piece its own textures](EDIT-IN-BLENDER.md#give-a-piece-its-own-textures).

The skirt has its own look in game.

## Next

- Skin shows through? Move the vertices in Edit Mode, or
  [hide what the skirt covers](EDIT-IN-BLENDER.md#hide-or-remove-pieces).
- It swings wrong? See [What keeps the weights it came with](EDIT-IN-BLENDER.md#what-keeps-the-weights-it-came-with),
  or [paint its weights](PAINT-WEIGHTS.md).
- [The character skeleton](SKELETON.md): which bones hold the skin.
