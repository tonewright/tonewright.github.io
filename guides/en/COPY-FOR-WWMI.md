---
kind: how-to
summary: Write a copy of a mod that WWMI-Tools can export, to make a WWMI version of it.
---

# Copy a mod for WWMI-Tools

Overtone can save a copy of your mod as a `.blend` that WWMI-Tools can export. The names and vertex groups are changed
to the ones WWMI-Tools needs. Your own mod is not changed.

The copy has only the model. You add textures and toggles to the WWMI mod yourself.

## Before you start

- The mod is open in Blender ([Open a mod and save it](EDIT-IN-BLENDER.md#open-a-mod-and-save-it)).
- You have the character's folder from WWMI-Tools, made from a frame dump with **Extract Objects From Dump**. It is the
  folder with `Metadata.json` in it. If the game has updated since, extract it again.

## Copy the mod

1. Press **Ctrl+S**.
2. Press **N** and open **Overtone → To and from WWMI-Tools**.
3. In **Object Sources**, pick the character's folder.
4. Press **Copy for WWMI-Tools**. A file window opens.
5. Pick a place outside the mod's folder and confirm. A message says where the copy is and what was left out.

## Export it

1. Open the copy in a Blender that has WWMI-Tools.
2. Open the WWMI-Tools panel in the sidebar. It is filled in for you. If the message told you to set **Mode**, fill it
   in from the table below.
3. Press **Export Mod**. The mod goes in a folder beside the copy, with the same name.
4. Add your textures and toggles to that mod.

| In WWMI-Tools | Set it to |
| :--- | :--- |
| **Mode** | **Export Mod** |
| **Skeleton** | **Merged** |
| **Components** | The `WWMI` collection |
| **Object Sources** | The character's folder |
| **Mod Folder** | A new, empty folder. Do not leave it blank. |
| **Mirror Mesh** | On |

## If something is missing in the copy

| You see | Why | Do this |
| :--- | :--- | :--- |
| A piece is missing | It was hidden, or it is in another of the mod's models | Show it and copy again, or copy again with that model's folder |
| A piece no longer swings | WWMI has no number for its bones | Weight it to the character's own hair or skirt bones and copy again |
| A shape key is missing | It is your own, not the game's, or it is muted | Add it in WWMI-Tools, or unmute it and copy again |
| All of a piece's shape keys are missing | The piece has a modifier on | Turn off the modifier in the viewport, save and copy again |
| Pieces lie over each other | The copy has every choice of a switch | Delete the ones you do not want, or give them toggles |

## When nothing is written

| The message | Do this |
| :--- | :--- |
| `Save the scene first` | Press **Ctrl+S** |
| `there is no … in …: pick the folder … extracted the character into` | Pick the folder with `Metadata.json` in it, not the frame dump |
| `… does not hold this mod's parts: it is another character's, another outfit's, or from another version of the game` | Pick the folder of the right character and outfit, or extract it again |
| `… is from a version of the game Overtone does not know: extract the character again with …, or update Overtone if you just did` | Extract again. If you just did, update Overtone. |
| `… and this mod are of two versions of the game, as they number … apart: extract the character again with …, or if you just did, this mod is the older one and cannot be copied` | Extract again. If you just did, the mod is too old. Look for an update of it. |
| `… weighs on …, and neither it nor a bone above it has a number in …` | Weight that piece to the character's own bones |

For any other message, see [When a save is not taken](EDIT-IN-BLENDER.md#when-a-save-is-not-taken).

## What you can't do yet

- **Copy textures, switches, sliders or finishes.** Add those to the WWMI mod by hand.
- **Copy several models at once.** Make one copy for each model.

## Next

- [If you have a `.blend` made for WWMI-Tools](CREATE-A-MOD.md#if-you-have-a-blend-made-for-wwmi-tools): the other way
  round.
- [Bone names](BONES.md#wwmi-numbers): how WWMI's numbers match the bones.
