---
kind: how-to
summary: Copy a character from the game, edit it in Blender, and add switches, shape keys and textures.
---

# How to create a mod

Copy a character from the game, change it in Blender, and see each change in game when you save. There is nothing to
export and no ini to write.

Want to change a mod you already have? Add it in Timbre ([Add your mods](ADD-MODS.md)) and start at
[step 2](#2-edit-it-in-blender).

| Word | Means |
| :--- | :--- |
| *dump* | A copy of a character from the game, saved as a mod |
| *part* | A section of the character the game draws, such as hair or a jacket |
| *piece* | One of your objects in Blender, inside a part |
| *description* | `overtone.mod.toml`, the mod's settings file |

## Before you start

- Overtone is installed and the game starts with it ([Getting started](GETTING-STARTED.md)).
- Blender is set up ([Edit a mod in Blender](EDIT-IN-BLENDER.md#before-you-start)).

## 1. Dump the character

1. In game, bring the character close to the camera. From far away the game draws a simpler model, and you would get
   that one.
2. Press **F8** to turn off all mods. The character wears the game's own outfit.
3. Press **F11**. A message says **Dumping** and the character's name. It takes a few seconds.
4. Press **F8** again to turn your mods back on.
5. In Timbre, open the new mod and turn on **Wear**. It looks the same as the character did.

| You see | Do this |
| :--- | :--- |
| **No known character on screen** | Use the picker ([Dump someone else](#dump-someone-else)) |
| **Already capturing** | Wait for the last dump to finish |

Will you paint weights or add clothes that bend? [Record](#record-better-bones) instead. You get more accurate bones.

### Dump someone else

**F11** dumps the character with the largest model on screen. To choose another:

1. Open the overlay (**Home**), then **Tools → Picker**.
2. Point at a row. That character lights up in game. Ones Overtone does not know are under **Others**.
3. Click the row.
4. If **Who is this?** shows, pick the character's name.
5. Press **Dump** or **Record**. The line at the top says **Dumped:** and the folder, or **Failed:** and why.

Timbre's **In game** page has a **Dump** button too.

A character the game draws in pieces, such as the Waybreaker, is dumped whole: each piece on screen at that moment is a
model of its own in one dump. The weapon a character holds is not in it.

### Record: better bones

Overtone finds the bones by watching them move. If the character stands still, many bones are guesses.

1. Press **F12**.
2. Run, turn, jump, attack and crouch. A line at the top of the screen counts the bones that have moved:

   ```text
   REC 0:24    60 poses    151 of 180 bones moved
   ```

3. When most bones have moved, press **F12** again. It also stops by itself after 3,600 frames, a minute at 60 FPS.

Each new dump or recording of the same character makes the bones better.

### Where the dump goes

It goes in the character's folder in your library ([Where things are](ADD-MODS.md#where-things-are)).

| Name | What it is |
| :--- | :--- |
| `Carlotta - Vanilla` | No mod on |
| `Carlotta - <outfit> - Vanilla` | Another outfit. If Overtone does not know its name, it is `Carlotta (costume 2) - Vanilla`. |
| `Carlotta - Overworld - Vanilla` | One look of a character who has several |
| `Carlotta - <mod> - Snapshot` | A mod was on |
| `Carlotta - Vanilla (lower detail)` | The far-away model. Move closer and dump again, or press **Dump full detail** in the picker. |
| `Unknown-<code> - Vanilla` | A character Overtone does not know, in `character/others/`. Pick a name at **Who is this?** and dump again. |

**A new dump replaces the last one of the same name.** If you changed the old one in Blender, in **Paint** or in
Timbre's **Model**, it is kept, and its name then ends in `- Edited`. If you only changed its description or its texture
files, it is gone. Rename the folder first, so its name no longer ends in `- Vanilla` or `- Snapshot`.

| In the folder | What it is |
| :--- | :--- |
| `overtone.mod.toml` | The description |
| `model.glb` | The model, which you edit in Blender. Some characters have more than one. |
| `Textures/` | The textures, such as `c3-diffuse.dds` for part 3. A texture several parts share is there once. |
| `Textures/unnamed/` | Textures Overtone found no use for |
| `.overtone/` | Overtone's own files. Never edit them. |

## 2. Edit it in Blender

1. In Timbre, open the mod and press **Blender**.
2. Change what you like: sculpt, move vertices, paint weights, or copy a piece with **Shift+D**.
3. Press **Ctrl+S**. The game shows the change a moment later.

[Edit a mod in Blender](EDIT-IN-BLENDER.md) has the rest.

### If you have a `.blend` made for WWMI-Tools

Bring its pieces into a dump of the same character in the same outfit. Your `.blend` is only read, never changed. The
pieces keep their quads, modifiers and materials.

1. Open the dump in Blender from Timbre.
2. Press **N** and open **Overtone → To and from WWMI-Tools**.
3. Press **Bring in from WWMI-Tools** and pick your `.blend`. Leave **Mirror Mesh was off** ticked, unless you used
   **Mirror Mesh** in WWMI-Tools.
4. Confirm. Objects named like `Component 3 Skirt` are now in their parts, and the dump's own pieces of those parts are
   hidden. A message lists them.
5. Are left and right swapped? Press **Ctrl+Z** and do it again with the other tick.
6. Press **Ctrl+S**. The pieces now bend with the character.

| You see | Do this |
| :--- | :--- |
| Two versions of a piece | Your file had both. Delete one. |
| A piece is missing | Its name has no `Component` and number. Press **Ctrl+Z**, rename it in your `.blend` and start again. |
| `numbers fit no part of this character` | The dump is another character or outfit, or left and right are swapped |
| Hair or cloth that moves a little wrong | [Paint its weights](PAINT-WEIGHTS.md) |
| A face that does not move in game | Turn off its modifiers in the viewport. A piece with a modifier on loses its shape keys. |

The pieces wear the dump's textures until you [change them](#5-swap-a-texture).

## 3. Make a piece switchable

1. In Blender, name the object, for example `Straw hat`, and save.
2. In Timbre, open the mod's **Inside** and click a row. The description opens beside it.
3. Add this and press **Save**:

   ```toml
   [option.Hat]
   key     = "5"
   default = "off"
   on.show = ["Straw hat"]
   ```

4. In game, press **5**. The hat goes on and off. The overlay's **Outfit** has a switch for it too.

A piece no switch names is always drawn. A switch can also have several choices
([Switches](DESCRIPTION.md#switches-optionname)).

## 4. Add a shape key

1. In Blender, select the piece and open **Object Data Properties → Shape Keys**.
2. Add a key and shape it. The first one, `Basis`, is the normal shape.
3. Name it, for example `Belly`, and press **Ctrl+S**.
4. In the description, add a slider for it and press **Save**:

   ```toml
   [slider.Belly]
   drives = [{ shapekey = "Belly" }]
   ```

The overlay's **Outfit** now has the slider. A switch can move a shape key too
([Switches](DESCRIPTION.md#switches-optionname)).

A key with one of the game's own names, such as `E_Close`, moves with the character's face. Does your mod's face not
move? Bring in the face of a fresh dump ([Bring in a mesh](EDIT-IN-BLENDER.md#bring-in-a-mesh-from-elsewhere)).

| If you | Then |
| :--- | :--- |
| Rename a key | Rename it on every piece that has it. Saving renames it in the description too. |
| Rename a key and reshape it in one go | Change the name in the description yourself |
| Want to delete every key of a model | Leave one. If you delete them all, the mod keeps them all. |

## 5. Swap a texture

To change how a texture looks, paint it in Timbre ([Paint a mod's textures](PAINT.md)). To use another file, change the
description. It lists each part's textures by what they do, such as `diffuse` for the colours:

```toml
[part.3]
diffuse = "Textures/c3-diffuse.dds"
```

`3` is `Part 3` in Blender.

| To | Do this |
| :--- | :--- |
| Use another file | Write its path |
| Use the game's own texture | Write `"game"` |
| Use one flat colour | Write it as `"#rrggbb"` |

Overwriting a texture file changes every part that uses it. All the names are in
[Parts and textures](DESCRIPTION.md#parts-and-textures-partn).

To change a texture with a key:

```toml
[option.Colour]
choices = ["Black", "Blue"]
key     = "6"
Blue.wear.3 = { diffuse = "Textures/Jacket_Blue.dds" }
```

To change the texture of one piece, see
[Give a piece its own textures](EDIT-IN-BLENDER.md#give-a-piece-its-own-textures).

## 6. Check the result

| Where | What it tells you |
| :--- | :--- |
| Blender's status bar | Whether the save was taken. If not, Timbre shows **Last Blender save not applied:** and why. |
| Timbre's **Inside** | Mistakes in the description, marked on their line |
| Timbre's **Model** | The model. Point at a choice on its **Card** to try it. Click to keep it. |
| The overlay's **Outfit** | The mod's switches and sliders |

Does a change not show? See [When a mod does not draw right](TROUBLESHOOT.md#a-change-to-a-description-does-not-show).

## What you can't do yet

- **Add new parts or bones.** See [Edit a mod in Blender](EDIT-IN-BLENDER.md#what-you-cant-do-yet).
- **Dump effects.** Only models with a skeleton can be dumped, and only while they are on screen.

## Next

- [Edit a mod in Blender](EDIT-IN-BLENDER.md): add pieces and bring in meshes from other mods.
- [Paint a mod's textures](PAINT.md): tattoos, freckles and recolours.
- [Write a description](WRITE-A-DESCRIPTION.md): more examples of switches, sliders and looks.
