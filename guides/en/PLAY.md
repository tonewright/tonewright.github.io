---
kind: how-to
summary: Start the game with your mods, use the overlay and the in-game keys, and run other tools beside Overtone.
---

# Play with Overtone

Start the game with your mods, then change outfits and settings without leaving it.

## Before you start

- Install Timbre and choose your library folder ([Getting started](GETTING-STARTED.md)).
- Mods may break the game's terms of service. Using them can get your account restricted or banned. Play at your own
  risk.
- Mods show only on DirectX 12. If you set the game's launcher to DirectX 11 for WWMI, set it back.

## Start the game from Timbre

Press **Play**. Timbre installs or updates Overtone, then starts the game.

The first time, Timbre asks for **Texture quality**. It asks again only if the one you picked falls behind. Each
quality says how it stands:

| It says | What to do |
| :--- | :--- |
| **Downloaded** | Pick it and press **Play**. |
| **Out of date** | The game's launcher updates only the quality you play there. Pick another one, or press **Open launcher**, choose this quality there and play once. Then press **Play** in Timbre again. |
| **Not downloaded** | Do the same: the game's launcher downloads it. With no **Open launcher** button, press **Play** and the game downloads it itself. |

If **Play** stays grey for a quality that is out of date, Timbre did not find the game's launcher. Open it yourself.

You can change the quality later in **Settings → Play → Launch options**.

The button then says how it is going:

| Play says | What it means |
| :--- | :--- |
| **Fetching** | Timbre is downloading Overtone. The first time can take minutes. |
| **Installing** | Timbre is putting Overtone in the game's folder. |
| **Starting**, **Loading** | The game is starting. |
| **In game**, **On screen** | Your mods are on. Press it to see what each mod is doing. |
| **Running** | The game is running, but **Live link to Timbre** is off, so Timbre can't see your mods in it. |
| **No mods** | Overtone is missing, or does not match this Timbre. Close the game, update Timbre if it offers to, then press **Play**. |

Does the download fail? Turn on the system proxy or TUN mode in your proxy app, then press **Play** again. It continues
where it stopped.

## Start the game without Timbre

After the first **Play**, you can also start the game from its launcher, Steam or Epic. Your mods and the overlay work
the same. If no mods show, start the game with **Play** instead, as it always picks DirectX 12.

You still need Timbre to add mods and to update Overtone.

## Play a game installed in Program Files

Windows lets only an administrator change that folder, so Timbre can't put Overtone in it. **Play** then says
`Not started:`, and **Settings → Play** says **Your game is in a folder only an administrator can change**.

1. Close the game.
2. In the game's launcher, move the game to a folder outside Program Files. You do that once.
3. In Timbre, open **Settings → Folders**. If **Game** still shows the old folder, choose the new one.
4. Press **Play**. The game starts with your mods.

## See your changes in game

Save a change to a mod in Timbre, in Blender or by hand, and it shows in game a moment later.

If it doesn't, press **F10** to reload every mod. Then check that **Reload when files change** is on, in the overlay's
**Settings → Loading**.

## The overlay

Press **Home**, or press both sticks on a controller. The overlay opens at the right of the screen. Press the same again
to close it.

The sections are at the top:

| Section | What you do there |
| :--- | :--- |
| **Outfit** | Change the outfit and its switches, sliders and looks. **Browse** lists all your mods. |
| **Body** | [Shape the body](BODY.md#shape-it-in-game). |
| **Expressions** | [Give the character an expression](FACES.md). |
| **Loadouts** | [Save what you wear and put it back on](OUTFITS.md#loadouts). |
| **Settings** | Change how mods look and load, and the keys. |
| **Tools** | **Picker** names what you click on. **Report** shows what Overtone is doing. |

At the top right you can turn all mods off, hide the game's UI and take a screenshot. The bottom of the overlay shows
the keys you can use on the open page.

### Try before you choose

Point at a choice, and the character wears it at once. Click to keep it, or move away to drop it.

Hold **Shift** or the right mouse button to see the character without it. If you don't want things tried as you point,
turn off **Try by pointing** in **Settings → Keys**.

### Play while it is open

You can play with the overlay open. Click the game, and your keys go to the game. Click the overlay, and they go back to
the overlay. The bottom of the screen says **Keys go to the game** while they do.

### Change the settings

A change in the overlay's **Settings** shows at once. Press **Save** to keep it, or it is gone the next time you play.
Timbre has the same settings in **Settings → In game**.

| To | Change this in **Settings → Drawing** |
| :--- | :--- |
| Make the overlay bigger or smaller | **Overlay size** |
| Change how fast pieces fade in and out | **Switch fade**, where 0 is at once |
| Let a mod's long skirt swing freely, if it looks wrong over the legs | Turn off **Drape long skirts over the legs** |
| Show your UID, which is hidden at first | Turn off **Hide UID**, press **Save**, then restart the game |
| Hide your coordinates too | Turn on **Hide coordinates**, press **Save**, then restart the game |

## Hide the gourd

Some characters carry a gourd on their back. To hide it on everyone, turn on `Hide gourd` in the overlay's
**Settings → Drawing**. You don't need to press **Save**.

In Timbre the same switch is in **Settings → In game**. A mod that has its own gourd still shows it.

## Hide any part of the game's screen

You can hide parts of the game's own screen, such as the minimap.

1. In the overlay, open **Settings → Drawing** and find **Hide an element**.
2. Press **Pick** beside it. The overlay steps aside.
3. Drag a box over what you want to hide. A list of what is in the box opens.
4. Point at a row to see an outline around it on screen.
5. Untick what you want to keep.
6. Press **Hide**. A field opens with a name in it.
7. Change the name if you like, and press **Hide** again. It is gone, now and every time you play.

A row that starts with `Picture` is hidden wherever the game shows that picture. **Text** and **Drawn art** are hidden
only inside the box. Drag an edge of the box to make it smaller.

What you hid is listed under **Hidden elements** on the same page. Turn off its switch to show it again, or press
**Forget** to remove it.

| What you see | What to do |
| :--- | :--- |
| `Nothing in the box can be hidden. Drag another box` | Try another box. Some things can't be hidden. |
| Part of it still shows | Pick it again with a bigger box |
| Something else went with it | Pick it again with a smaller box, or untick more rows |
| It came back after a game update | Pick it again |

## Read switch and piece names your way

Timbre and the overlay translate the names of switches and pieces into your language when they can. To see the names
the authors wrote:

1. In Timbre, open **Settings → Appearance**.
2. Set **Switch and piece names** to **As the authors wrote them**. The names change in Timbre and in game.

A name you typed yourself always stays as you typed it.

## ReShade and other tools

ReShade and OptiScaler work with Overtone. Each loads by itself from the game's folder, under its own name:

| Tool | Its file is named |
| :--- | :--- |
| ReShade | `dxgi.dll`, as its setup names it |
| OptiScaler | `winmm.dll` |

1. Close the game.
2. If Overtone is installed, open **Settings → Play** in Timbre and press **Remove**. ReShade's setup refuses to install
   over it.
3. Install the tool in the folder of the game's `Client-Win64-Shipping.exe`. To use both, start with OptiScaler and rename
   it before you install ReShade.
4. For OptiScaler, rename its `dxgi.dll` to `winmm.dll`. Leave its other files where they are.
5. Press **Play** in Timbre. Overtone is installed again, and the game starts with both.

The tool is now in **Settings → Play** under **Add-ons**, where you can turn it off.

| Problem | What to do |
| :--- | :--- |
| ReShade or OptiScaler stopped loading after an update of Overtone | Update Timbre, close the game and press **Play**. From version 27.101.0, Timbre gives the tool its name back and keeps its settings. |
| Play says `Not started:` and names `d3d12.dll` | Another tool has the name Overtone needs. Give ReShade or OptiScaler its name from the table, and remove any other tool. |
| Play says `Not started:` and names `dxgi.dll` | This game does not accept a `dxgi.dll`. Remove it. |
| Play says `Not started:` and names `d3d11.dll` | Remove that ReShade and install it again for DirectX 12. Its file is then `dxgi.dll`. |
| You updated OptiScaler, and its new file is `dxgi.dll` | Delete the old `winmm.dll`, then rename the new `dxgi.dll` to `winmm.dll` |

## Remove Overtone

Close the game, open **Settings → Play** in Timbre and press **Remove**. Overtone leaves the game's folder. Your other
tools stay where they are, and your mods stay in your library.

Mods that Timbre made native don't work in XXMI ([What native means](ADD-MODS.md#what-native-means)).

The next **Play** installs Overtone again.

## Uninstall Timbre

Your library stays as it is, wherever it is. Everything else goes: Overtone in every game's folder, Timbre, settings,
caches and logs, Overtone's add-on in Blender, and the connection to each AI app. If you install Timbre again, you set
it up again.

1. Close the game and Blender.
2. In Windows, open **Settings → Apps → Installed apps**, find Timbre and choose **Uninstall**.
3. Press **Uninstall** again when Windows asks. Timbre closes if it is open, and leaves the list.

Timbre says nothing more unless something is in the way:

| You see | What to do |
| :--- | :--- |
| `A game with Overtone is running. Close it, then remove Timbre again.` | Close the game, then uninstall again. |
| `Blender is open with Overtone's add-on. Close it, then remove Timbre again.` | Save your work, close Blender, then uninstall again. |
| `Timbre is still open. Close it, then remove it again.` | Close Timbre, then uninstall again. |
| `Timbre could not tell which games have Overtone, so nothing was removed.` | Open Timbre once, then uninstall again. |
| `Overtone could not be taken out of a game, so Timbre stays.` | Open Timbre to see why, then uninstall again. |
| `Timbre is removed. These could not be:` | Check each one listed, and delete it if nothing else uses it. |

Your screenshots stay in `Pictures\Overtone`.

## In-game keys

| Key | What it does |
| :--- | :--- |
| **Home**, or both sticks on a controller | Open or close the overlay |
| **F6** | Hide or show the game's UI |
| **F7** | Keep the character solid when the camera is close, or let it fade |
| **F8** | Turn all mods off or on |
| **F9** | Save a screenshot to `Pictures\Overtone`, without the game's UI |
| **F10** | Reload all mods |
| **F11** | Dump the character on screen as a mod ([How to create a mod](CREATE-A-MOD.md#1-dump-the-character)) |
| **F12** | Record the character in motion, then dump it as a mod. Press again to stop early. |

In the overlay:

| Key | What it does |
| :--- | :--- |
| **Ctrl+1** to **Ctrl+6**, or **Tab** | Change section |
| **Q** and **E** | Wear the outfit before or after |
| **Ctrl+Z** | Take back the last outfit you put on |
| **Esc** | Go back, or close the overlay |

To change a key, open the overlay's **Settings → Keys**, set it and press **Save**. In Timbre it is
**Settings → In game → Keys**. A note beside the key tells you if something else uses it too.

Two more keys are yours to set there. **Quick loadouts** lets you
[change loadout with one key](OUTFITS.md#change-loadout-with-one-key), and **Quick expressions** lets you
[change expression with one key](FACES.md#change-expression-with-one-key).

If pressing both sticks gets in your way, set other buttons in **Overlay on a pad**, or turn off **Use a game pad**.
Both are in the overlay's **Settings → Keys**.

A mod can have keys of its own. They work only while that mod is on screen
([A key does nothing](TROUBLESHOOT.md#a-key-does-nothing)).

## Next

- [Mix outfits and loadouts](OUTFITS.md): wear several mods on one character.
- [Add your mods](ADD-MODS.md): get more mods and update them.
- [When a mod does not draw right](TROUBLESHOOT.md).
