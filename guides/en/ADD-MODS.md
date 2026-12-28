---
kind: how-to
summary: Add WWMI mods in Timbre, update them, split a pack, and save one as a file to send.
---

# Add your mods

Add a mod from its GameBanana link, its archive or its folder. Timbre puts it on its character's page and makes it
ready for Overtone. You don't have to prepare it.

## Before you start

- Timbre is set up and your library is chosen ([Getting started](GETTING-STARTED.md#3-choose-your-library)).

## From GameBanana

1. Copy the link of the mod's page.
2. Press **Ctrl+V** in Timbre's window (**⌘V** on a Mac). The mod opens.
3. If it has several files, pick one.
4. Press **Download**. The mod appears on its character's page once it is in.

**Downloads** on the left bar shows how far it is.

You can also look for mods inside Timbre. Press **Browse** on the left bar, then press a mod to open it. To search,
press **Ctrl+K** (**⌘K**) and type.

## From an archive or a folder

For a `.zip`, `.rar` or `.7z` you downloaded, or a mod's folder.

1. Drop it on Timbre's window. To pick an archive instead, press **Add a mod**, then **Choose files**.
2. If the archive has a password, type it and press **Unlock**.
3. Press **Import**. The mod appears on its character's page once it is in.

Timbre makes a copy, so your archive or folder stays as it was.

A folder with several mods in it becomes several mods, each on its own character's page. Mods that use each other's
files stay together as one.

Added the wrong mod? Open **History** and press **Take back**.

## Choices when you add a mod

Most mods need none of these.

| Choice | What it does |
| :--- | :--- |
| **Wear after adding** | Turns the mod on as soon as it is in. Timbre remembers your choice. |
| **Name** | What Timbre calls the mod. |
| **Character** | Whose page it goes on. Timbre reads this from the mod's files. Change it only if it is wrong. |
| **Edit author, version and link** | Corrects what the mod says about itself. |

To keep the archives you download, choose a folder in **Settings → Folders → Downloaded archives**.

## Update a mod

When GameBanana has a newer file, the mod's page says **New version available**. Press **Update**. Timbre keeps
your switches and picks where they still fit.

A model you edited in Blender is replaced by the new one. Your version is kept in the mod's `.overtone/backups/` folder.

To check every mod at once, press **Ctrl+K** (**⌘K**) and pick **Check for updates**.

| You see | What to do |
| :--- | :--- |
| No **Update** button | The mod has no GameBanana link yet. Press **Edit author, version and link**, paste the link of its page and press **Enter**. |
| You already have the new archive | Drop it on the mod's page, keep **Update** chosen and press **Update**. |
| The new version is worse | Open **History** and press **Take back**. This works for 30 days. |

An archive dropped on a mod's page can also be added as a new mod. Choose **Separate** to give it a tile of its own,
or **Group** to put it on the same tile ([Group mods](OUTFITS.md#group-the-mods-of-one-outfit)).

## Weapon mods

A weapon mod changes a weapon, whoever holds it. Once you have one, the top of the library shows **Characters** and
**Weapons**. Press **Weapons** to see them.

A weapon that came inside a character's mod turns on and off with that mod. You can also turn off just the weapon.

## Split a mod holding several

Sometimes several outfits of one character land as one mod, so you can only turn them on together.

1. Open the mod's page and press **Split**. The button is there only when the mod holds more than one.
2. Press **Split** again to confirm. Each outfit is now a mod of its own.

You can't undo a split. A [body shape](BODY.md) is lost, so set it again afterwards.

If part of the mod stays together, Timbre says why:

| Timbre says | What to do |
| :--- | :--- |
| `… stayed: … reads its files by their path` | Another mod uses its files. Delete that mod, then split again. |
| `… stayed one mod: its folders draw together` | It can't be split. Use the mod's own switches. |
| `… stayed: it holds …, which is no mod` | Nothing to fix. Delete the folder that is left if you don't need it. |

## Save a mod as a file

**Export** saves a mod as one `.zip`. Use it to send the mod to a friend or to keep a copy. To add it again, drop the
file on Timbre like any other archive.

1. Open the mod's page and press **Export**.
2. Turn **Your switches** off to save the mod the way its author set it. Left on, it is saved the way you wear it.
3. Press **Export** and choose where to save the file. The button says **Saved** when it is done.

To save everything a character wears as one mod, open the character's page and press **Export** in the row with
**Mix**. It is there when the character wears two or more mods.

The file holds what the game needs. Your Blender file, Paint layers, backups and [body shape](BODY.md) are not in it.

| You see | What to do |
| :--- | :--- |
| `Make this mod native to send it.` | Open **Health** to see why the mod isn't [native](#what-native-means) yet. |
| `This mod uses … from another download, so it can't be sent.` | Copy that file into the mod's folder and change the mod's description to use the copy. |
| `This mod only changes or hides the game's own parts. It can't be sent yet.` | Zip the mod's folder yourself. |
| `Your friends need the next Timbre update to add this.` | Send it. Your friend can add it once the next Timbre is out. |

## What native means

Timbre rebuilds each mod once in Overtone's own format. A mod rebuilt this way is *native*.

- You can edit it in Blender ([Edit a mod in Blender](EDIT-IN-BLENDER.md)).
- It keeps working when a game update renumbers the character's bones. If the update changes the character's model, the
  mod needs a new version from its author.
- It no longer loads in XXMI. Its old files are kept in the mod's `.overtone/legacy/` folder.

A mod Timbre can't rebuild is listed in **Health → Couldn't be made native**, with the reason. It still draws from its
ini files.

## If your library is XXMI's folder

Timbre needs a library of its own, so it refuses XXMI's folder when you pick it. Add the mods you wear from there one
at a time ([From an archive or a folder](#from-an-archive-or-a-folder)). XXMI keeps the originals.

If an older Timbre already uses XXMI's folder as your library, its mods still draw, but they are not native. You can't
edit them in Blender, and some draw wrong with ray tracing. To fix that:

1. Close the game.
2. Open **Health** and pick **Not native yet**.
3. Press **Copy to a new folder**, then **Copy**. Timbre copies every mod to a new library and makes the copies native.
   XXMI's folder stays as it was.

You can press **Convert here** instead if you no longer use XXMI. It changes the mods where they are, and they may stop
working in WWMI.

## Put every game's mods in one folder

If your games keep their mods in different folders, Timbre offers once to put them together when it starts. You can
also do it later with **Combine** in **Settings → Folders**.

1. Check the folder under **Into**. Press **Change** to pick another.
2. Close your games.
3. Press **Move mods**. When it is done, **All set** lists what moved.

Press **Skip** to leave everything as it is. If XXMI's `Mods` folder is one of them, its mods move out and XXMI has none
left. A folder that can't move stays where it is, and its row says why.

## Copy a folder in by hand

1. Close the game and Timbre.
2. Copy the mod's folder anywhere into your library.
3. Start Timbre. It makes the mod native.
4. Turn the mod on.

Timbre may ask to organize your mods by character. **Organize** moves each folder into its character's folder, and
**Keep as it is** moves nothing. Mods draw the same either way.

## Where things are

| Folder in your library | What it holds |
| :--- | :--- |
| `character/<character>/` | That character's mods. |
| `weapon/<weapon>/` | That weapon's mods. |
| `character/others/` | Mods Timbre couldn't match to a character. |

To move mods to another character, select them with the round check on their tiles and press **Move to**.

To try changes on a copy, select a mod and press **Duplicate**. The copy starts turned off. Your Paint layers are not
copied. What you painted stays in its textures.

## Next

- [Play with Overtone](PLAY.md): start the game with your mods.
- [Mix outfits and loadouts](OUTFITS.md): wear several mods on one character.
- [Edit a mod in Blender](EDIT-IN-BLENDER.md): change a mod's shape.
- [When a mod does not draw right](TROUBLESHOOT.md): fixes by symptom.
