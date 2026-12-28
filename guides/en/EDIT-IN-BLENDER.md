---
kind: how-to
summary: Open a mod in Blender, change it, add or bring in pieces, undo, and fix a save the mod did not take.
---

# Edit a mod in Blender

Open a mod in Blender, change it and press **Ctrl+S**. The game shows the change a moment later. There is nothing to
export, and bones have names such as `upper arm.L` instead of numbers.

Used WWMI-Tools before? See [what is different](#coming-from-wwmi-tools).

## Before you start

- You have Blender 4.5 or later. If Timbre does not find it, press **Choose** under
  **Settings → Folders → Blender** and pick Blender's program. On a Mac or Linux, see
  [What works here](MAC-AND-LINUX.md#what-works-here).
- The mod is in Timbre: one you added, or a dump you made ([How to create a mod](CREATE-A-MOD.md)). It must be
  [native](ADD-MODS.md#what-native-means), and Timbre does that for you when you add it.
- To see your saves in game, start the game with Overtone
  ([See your changes in game](PLAY.md#see-your-changes-in-game)).

## Open a mod and save it

1. In Timbre, open the mod and press **Blender**.
2. Change something: move vertices, sculpt, paint weights or add a modifier.
3. Press **Ctrl+S**. The game shows it a moment later.

The status bar at the bottom of Blender tells you how the save went:

| Status bar | Means |
| :--- | :--- |
| `taken; the game draws it at its next reload` | It worked |
| `saved; the game or Timbre rebuilds the mod when it next reads it` | It worked, and shows soon |
| `unchanged` | You changed nothing the game draws. Poses do not count. |
| `not taken:` or `was not written:` and why | The game still shows your last good save. See [When a save is not taken](#when-a-save-is-not-taken). |
| `meshes not skinned to an armature left out` | Those meshes are not in a `Part` collection. [Bring them in](#bring-in-a-mesh-from-elsewhere), or ignore it. |

**Modifiers drop shape keys.** A piece with a modifier on, other than **Armature**, loses its shape keys in game. Turn
the modifier off in the viewport to keep them.

To change how saving works, press **N** in the 3D view and open **Overtone → Saves**. All three are on at the start.

| Turn off | And saving |
| :--- | :--- |
| **Send to game on save** | Changes only your Blender file. Press **Export** to update the game. |
| **Skip hidden pieces** | Sends hidden pieces too |
| **Apply modifiers** | Leaves modifiers out, so pieces keep their shape keys |

## What you see in Blender

| In Blender | What it is |
| :--- | :--- |
| `Part 0`, `Face · Part 2` and so on | A collection for each section the game draws. `Part 3` is `Component 3` in WWMI-Tools. |
| An object inside a `Part` | A *piece*. Switches find it by its name. |
| `Rig` | The character's skeleton. [The character skeleton](SKELETON.md) shows it, and [Bone names](BONES.md) explains the names. |
| `model Part 0`, `weapon Rig` and so on | A mod with several models, such as an outfit and a weapon |

## Add a piece

The easiest way is to copy one that already bends right.

1. Click a piece in the part you want, and press **Shift+D**.
2. Reshape the copy into what you want, such as a strap or a longer skirt.
3. Press **F2** and give it a name.
4. Press **Ctrl+S**.

The copy bends with the character at once. To turn it on and off in game, see
[Make a piece switchable](CREATE-A-MOD.md#3-make-a-piece-switchable).

To move a piece to another part, press **M** and pick that part's collection. Leave Edit Mode before you save.

## Bring in a mesh from elsewhere

For a full example, see [Move a piece to another character](MOVE-A-PIECE.md). For a whole `.blend` made with
WWMI-Tools, see [If you have a `.blend` made for WWMI-Tools](CREATE-A-MOD.md#if-you-have-a-blend-made-for-wwmi-tools).

1. Open your mod from Timbre with **Blender**.
2. Bring the mesh in with **File → Append** or **File → Import**. If it has a skeleton, bring that too.
3. Place it on the character.
4. Press **M** and move it into a `Part` collection. Skin goes in a body part and cloth in a clothes part, because the
   game draws the piece the way it draws that part.
5. Check that it has a UV map (**Object Data Properties → UV Maps**). The first one is used for textures.
6. Leave Edit Mode and press **Ctrl+S**.

The status bar says something like `Skirt taken into Part 3: from Carlotta, 61 groups by word`. The mesh now bends
with the character, in the place you put it. It wears the part's textures until you
[give it its own](#give-a-piece-its-own-textures).

**Did it come out wrong?** Press **Take back** under **Overtone → Weights** before you close Blender. **Ctrl+Z** does
not undo this. Anything you did to the mesh after the save is lost.

The mesh now waits, and a save skips it. Fix it, then pick **Comes from** or give it a new name (**F2**), and save
again. Moving vertices or repainting alone does not bring it back in.

### What keeps the weights it came with

| The mesh | What happens | Do this |
| :--- | :--- | :--- |
| Comes from a mod of the same character | Keeps its weights | Nothing |
| Comes with another character's skeleton | Keeps its weights, on this character's bones. Hair, skirts and cloth go to the nearest bones of that kind. | Pose it to check |
| Is a skirt or hair much longer than the character's | Gets swinging bones of its own, whose names start with `borrowed` | Nothing |
| Is a skirt or hair a little longer than the character's | Swings as far down as the character's own. Below that a skirt follows the thighs, and hair the head. | Paint it if you want more |
| Has numbered groups, from WWMI-Tools | Overtone works out the character, or asks you to `pick Comes from` | [Say where it comes from](#say-where-a-mesh-comes-from) |
| Has no skeleton, and groups named like `Rig`'s bones | Keeps its weights | Nothing |
| Has an MMD skeleton | Keeps its weights | Pose it to check |
| Comes from any other tool | Copies the weights of the skin nearest to it | [Paint it](#when-to-paint-weights-yourself), or rename its bones to `Rig`'s names before you save |
| Has shape keys | Keeps them by name. Keys with only a number, such as `Deform 14`, are dropped if they come from another character. | Name them first. [Then add what moves them](CREATE-A-MOD.md#4-add-a-shape-key). |
| Comes in a pose | Goes back to its rest pose | Apply the pose before you save |

### Say where a mesh comes from

A mesh with numbered groups does not say which character the numbers belong to. If Overtone cannot tell:

1. Select the mesh.
2. Press **N** and open **Overtone → Weights**.
3. Pick the character in **Comes from**.
4. Press **Ctrl+S**.

### When to paint weights yourself

A mesh with no weights copies them from the skin under it. That is not always right:

| The mesh | What it gets | Do this |
| :--- | :--- | :--- |
| Lies on the body: a top, straps, stockings | Bends well with the body | Pose `Rig` to check |
| Hangs away from the body: long hair, a loose skirt, a cape | Moves with the back or thigh near it, and does not swing | Paint it on the hair, skirt or cloth bones |
| Should not bend: a hat, a badge, a weapon | Bends with the skin under it | Give every vertex full weight on one bone, such as `head` |
| Is painted only at one end, such as the waist of a skirt | All of it follows that end | Paint the rest, or clear the paint |

[Paint weights in Blender](PAINT-WEIGHTS.md) shows how.

## Give a piece its own textures

Textures you set in Blender show only in Blender. For the game:

1. Put the textures in the mod's `Textures` folder.
2. In Timbre, open the mod's **Inside** and click a row. The description opens beside it.
3. Add this with your own names, and press **Save**:

   ```toml
   [material.hat]
   diffuse = "Textures/Hat_D.dds"

   [piece."Straw hat"]
   material = "hat"
   ```

The name after `piece.` is the piece's name in Blender. The other kinds of texture are in
[Parts and textures](DESCRIPTION.md#parts-and-textures-partn).

## Hide or remove pieces

- **Hide a piece in Blender and it is hidden in game.** Use its eye or monitor icon. Hide or delete every piece of a
  part, and the whole part is gone.
- **A switch wins over the eye icon.** If a switch shows the piece, the switch decides. To try a switch in Blender, use
  the lists under **Overtone → State**.
- **Renamed a piece that a switch names?** Change the name in the description too, or the save is not taken.

## Undo your changes

To go back to an earlier save:

1. Press **N** and open **Overtone → Saves**.
2. Under **Earlier saves**, pick one, such as `Today 14:32`.
3. Press **Restore**. Blender and the game go back to that save.

What you had before stays in the list. Saves are kept for up to 30 days.

| To undo | In Timbre |
| :--- | :--- |
| A save, with Blender closed | Press **Take back** beside it in **History** |
| Changes only Blender has, such as modifiers | Press **Reset** on the mod's page. The scene is made again from the model, and a backup is kept. |
| Every Blender change to a mod that came from WWMI | Close the game and Blender, then press **Re-derive** on the mod's page. The mod is rebuilt from its WWMI files, and your Blender changes go to the Recycle Bin. |

## Edit without Timbre

On Windows you can install the Blender add-on by itself:

1. Download `overtone-blender-windows-x64.zip` from the
   [releases page](https://github.com/tonewright/overtone-releases/releases).
2. In Blender, open **Edit → Preferences → Get Extensions**.
3. In the menu at the top right, choose **Install from Disk** and pick the zip.
4. Press **N** in the 3D view and open the **Overtone** tab.
5. Press **Open Mod** and pick the mod's folder, the one with `overtone.mod.toml` in it. **Ctrl+S** saves it as usual.

To update the add-on, install the newer zip the same way.

Have Timbre? You do not need the zip. Close Blender, open **Settings → Folders** and press **Turn on** beside
**Overtone in Blender**. Blender then always has the **Overtone** tab, and Timbre keeps it up to date.

| You see | Do this |
| :--- | :--- |
| Timbre's **Blender** button is off | Install Blender 4.5 or later, or pick yours under **Settings → Folders → Blender** |
| `Close Blender to finish updating Overtone's add-on, then open the mod again` | Close every Blender window, then open the mod from Timbre |
| `the mod did not open: this folder holds no Overtone mod` | Pick the folder with `overtone.mod.toml` in it. Add a WWMI mod in Timbre first. |

## When a save is not taken

The game keeps showing your last good save until you fix the problem. A red `Part` collection has a piece that does not
reach the game. Select the piece, and **Overtone → Weights** says why. A yellow one
[lost some weights](PAINT-WEIGHTS.md#find-the-weights-a-save-cut).

| You see | Do this |
| :--- | :--- |
| `` object … belongs to no part: put it in the part's `Part N` collection, or name it after one of the part's pieces `` | Press **M** and move it into a `Part` collection |
| `object … has no UV map: give it one, as its textures and tangents are laid out by it` | Add one in **Object Data Properties → UV Maps** and unwrap it |
| `object … has no weights: every piece of a character is skinned` | Weight it to `Rig`'s bones |
| `… no weight on any bone: show and select the piece, press Select them in Overtone's Weights panel and weight them` | Weight those vertices to `Rig`'s bones |
| `is not one of the character's` | Weight it only to `Rig`'s own bones. Bones you add do not work. |
| `pick Comes from` | [Say where the mesh comes from](#say-where-a-mesh-comes-from) |
| `numbers fit no part of this character` | Open the mod it comes from and append the mesh with its `Rig`. Or clear its vertex groups, and it copies the skin's weights. |
| `was not written:` and a list of UV maps | Put the UV maps back as the message lists them |
| `changed outside Blender` | Something else changed the mod, such as an update. Close Blender and open the mod from Timbre again. Your scene is kept. |
| A name from a switch that no piece has | Rename the piece back, or change the name in the description |
| Too many bones | Weight the piece to fewer bones |
| Missing vertex colours | You removed `_COLOR` or `_ATTR6` from the piece. Press **Ctrl+Z**. |
| `part of Overtone's add-on is missing; close Blender, then open the mod from Timbre, or remove the add-on and install it again` | Do what it says. An antivirus may have deleted the file. |

## Coming from WWMI-Tools

| Task | In WWMI-Tools | Here |
| :--- | :--- | :--- |
| Start | Frame dump, then extract objects | Press **F11** in game, or open any mod in Timbre |
| Put a mesh on the character | Move it into `Component 3` and rename it | Move it into `Part 3`. Any name works. |
| Apply transforms | By hand | Done when you save |
| Weights from another mod | Rename every group, or transfer weights | [Kept when you save](#what-keeps-the-weights-it-came-with) |
| Vertex groups | Numbers, with no gaps | Bone names, such as `upper arm.L` |
| Find a bone by its number | The group's name | **Find number** under **Overtone → Weights** |
| UV maps and `COLOR` | Exact names and order | Missing ones are filled in |
| Toggles and textures | The ini | The description ([Write a description](WRITE-A-DESCRIPTION.md)) |

To move your own WWMI-Tools mod here, drop the exported mod on Timbre's window and press **Import**. Then press
**Blender**. Your objects are there, under the same names. To get your quads and modifiers back too,
[bring in its `.blend`](CREATE-A-MOD.md#if-you-have-a-blend-made-for-wwmi-tools).

To make a WWMI version of a mod, see [Copy a mod for WWMI-Tools](COPY-FOR-WWMI.md).

## Keys

| To | Press |
| :--- | :--- |
| Save, and see it in game | **Ctrl+S** |
| Rename a piece | **F2** |
| Copy a piece | **Shift+D** |
| Move a piece to another part | **M** |
| Show the sidebar with the **Overtone** tab | **N** |

## What you can't do yet

- **Add a part.** A mod can only replace parts the game already draws.
- **Add bones by hand.** Weights must be on `Rig`'s bones.
- **Change how the character's own hair and skirt swing.** They keep the game's physics.
- **Use Blender's materials in game.** [Give the piece textures](#give-a-piece-its-own-textures) instead.
- **Show a glow map or your own outline colour.** A glow mask works: give the piece a `glowmask`
  ([Roles](DESCRIPTION.md#roles)).
- **Open an MMD file directly.** Blender needs another add-on to read `.pmx` files.

## Next

- [Paint weights in Blender](PAINT-WEIGHTS.md): paint a piece and close gaps between pieces.
- [Paint a mod's textures](PAINT.md): change the look in Timbre.
- [When a mod does not draw right](TROUBLESHOOT.md).

## For authors: Blender's own glTF export, and where things are

You can also edit `model.glb` without Overtone's add-on. Import and export it with **glTF 2.0 (.glb/.gltf)**. On export,
tick these, or the save is refused or loses weights:

- **Data → Mesh → Tangents** and **Attributes**
- **Data → Skinning → Include All Bone Influences**
- **Include → Custom Properties**

Triangulate faces with more than four sides first (**Ctrl+T**). A new object needs a custom property `overtone_part`
with its part's number.

| File | What it is |
| :--- | :--- |
| `model.glb` | The model. Each save writes it again. |
| `.overtone/blender/model.blend` | Your Blender scene. If the **Overtone** tab is not there, saving it changes only this file. |
| `.overtone/built/` | What the game draws. Never edit it. |
| `.overtone/original/` | What each save is compared with. Keep it when you copy or zip the mod, or it can't be edited in Blender there. |
| `.overtone/legacy/` | The WWMI files the mod came with |
