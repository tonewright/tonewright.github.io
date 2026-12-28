---
kind: explanation
summary: What to do, by symptom, when a mod does not show, looks wrong or ignores its key, or the game crashes, and how to report a problem.
---

# When a mod does not draw right

Find what you see, then work down its list. Most problems end at the first or second step.

| You see | Go to |
| :--- | :--- |
| **Play** says the game is in a folder only an administrator can change | [Play a game installed in Program Files](PLAY.md#play-a-game-installed-in-program-files) |
| The game says DirectX 12 or your graphics card is not supported | [The game says your graphics card is not supported](#the-game-says-your-graphics-card-is-not-supported) |
| The game says to use its launcher | [The game says to use its launcher](#the-game-says-to-use-its-launcher) |
| The overlay does not open in game | [The overlay does not open](#the-overlay-does-not-open) |
| Nothing of the mod shows | [The mod does not show at all](#the-mod-does-not-show-at-all) |
| The mod broke after a game update | [It worked before a game update](#it-worked-before-a-game-update) |
| Only part of the mod shows | [Part of the mod shows as the game's own](#part-of-the-mod-shows-as-the-games-own) |
| Wrong colours, plain or missing textures | [Wrong or missing textures](#wrong-or-missing-textures) |
| A black shape or a shadow under an outfit | [Something dark shows under an outfit](#something-dark-shows-under-an-outfit) |
| A saved change does not show | [A change to a description does not show](#a-change-to-a-description-does-not-show) |
| Flicker, stretching, parts vanishing, still faces | [Parts flicker, stretch or vanish](#parts-flicker-stretch-or-vanish) |
| A mod's key does nothing | [A key does nothing](#a-key-does-nothing) |
| A crash or a freeze | [The game crashes or hangs](#the-game-crashes-or-hangs) |

## Where to look

| Where | What it tells you |
| :--- | :--- |
| Timbre's **Health** | Which mods have a problem, and what to do about each. |
| Timbre's **Settings → Help** | Whether something failed the last time you played. |
| The overlay's **Outfit → Browse** (press **Home** in game) | Which mods Overtone loaded, and which are on. |
| The overlay's **Tools → Report** | Whether any mod is drawing. |
| The log, `%LOCALAPPDATA%\Overtone\wuwa\overtone.log` | What Overtone did and why. Paste the path into Explorer to open it. |

Each game start adds a part to the log that begins `=== run started`. Read the last one. Search it for the mod's name:
if the name is not there, Overtone never loaded the mod.

**Is the mod itself broken?** If you have the XXMI Launcher, install the mod there too, from its archive. If it
looks wrong there as well, tell its author.

## The game says your graphics card is not supported

The game stops as it starts, with `DirectX 12 is not supported on your system` or a message about a
`D3D11-compatible GPU`. Windows compatibility settings can cause this even on a good graphics card. Clear them on each
of these programs:

| Program | Where it is |
| :--- | :--- |
| `timbre.exe` | The folder you installed Timbre in |
| The game's own `.exe` | The game's folder |
| `Client-Win64-Shipping.exe` | `Client\Binaries\Win64` in the game's folder |
| Any other launcher you use | Its own folder |

Close the game. Then, for each program:

1. Right-click it and choose **Properties**.
2. Open **Compatibility** and untick every box.
3. Press **Change settings for all users**. If Windows asks, press **Yes**. A second window opens.
4. Untick every box there too.
5. Press **OK** in both windows.

Press **Play** in Timbre. The game reaches its login screen.

## The game says to use its launcher

A shortcut straight to the game's program does not work. Start the game with **Play** in Timbre, or from its own
launcher.

## The overlay does not open

**Home** opens the overlay, unless you changed the key. If it opens nothing, Overtone is not running.

1. Close the game and press **Play** in Timbre. Overtone is installed again if it was missing.
2. Open **Settings → Play**. It must say **Overtone is installed**.
3. Still no overlay? Open [the log](#where-to-look) and search its last run for these words:

| The log says | Do this |
| :--- | :--- |
| `the game was started on DirectX 11` | Set the launcher you use to DirectX 12, or start the game with **Play**. |
| `a device that is not DirectX 12` | The same: start the game with **Play**, not from its launcher. |
| `no DirectX 12 device had been made` | Close Timbre. Start the game once from its own launcher. After that, **Play** works again. |
| `mods cannot draw` and `stopped a run on this machine` or `could not be read` | The game may have crashed before with mods on. Install any waiting Windows update, delete `%LOCALAPPDATA%\Overtone\dxgi-runs.txt`, and play again. |
| Neither of those, but `the game was handed` | Another program got in first, and the line names it. Close that program, or clear the [compatibility settings](#the-game-says-your-graphics-card-is-not-supported). |
| `mods cannot draw` and anything else | Press **Play** in Timbre. |

None of these, or it did not help? [Report it](#reporting-a-problem).

## The mod does not show at all

1. Press **F8**. It turns all mods off and on, so they may be off. If **Home** opens no overlay, see
   [The overlay does not open](#the-overlay-does-not-open).
2. Look at **Health** in Timbre. If the mod is listed there, do this:

   | **Health** says | Do this |
   | :--- | :--- |
   | **New mods** | Press **Describe**. |
   | **Files missing** or **Can't read its files** | Install the mod again through Timbre. |
   | **Made by a newer Overtone** | Update Timbre, then press **Play**. |
   | **Not moved to this version** | Close any other Overtone tool, then press **Try again**. |
   | **Draws nothing**, naming a file that ends in `.INI` | Rename the file so it ends in `.ini`, in lower case. |

3. Find the mod in the overlay's **Outfit → Browse** and turn it on.

   | You see | Do this |
   | :--- | :--- |
   | The mod says **Not read** | Update Timbre, close the game, then press **Play**. |
   | The mod is not there | [Add it through Timbre](ADD-MODS.md), then press **F10** in game. |

4. Check what the character wears. A mod for a skin shows only on that skin.
5. Check for a second outfit. Of two outfits that change the same part, only one shows. Timbre's **Loadout** page marks
   that character **Clash**. Turn one off, or [mix them](OUTFITS.md#mix-pieces-of-several-outfits).
6. Open the overlay's **Tools → Report**. If it says **Ray tracing is on**, turn ray tracing off in the game's
   graphics settings.
7. Search [the log](#where-to-look) for the mod's name. A line that says `not drawn` gives the reason.

A folder left by another mod manager, such as one whose name starts with `IMM_TEMP_`, is never read. Add the mod again
from its download.

## It worked before a game update

The update may have changed the character's model, so the mod no longer fits. Overtone cannot repair this yet. Wait for
the author's new version, then [update the mod](ADD-MODS.md#update-a-mod).

## Part of the mod shows as the game's own

Open **Health** in Timbre and look for the mod:

| **Health** says | Do this |
| :--- | :--- |
| **Files missing** | Install the mod again through Timbre. |
| **Files don't match** | Its files come from two versions of the mod. Get it again from its author. |
| **Not drawn whole** | Overtone can't draw some of its pieces yet. Wait for an update, or take the mod off. |

## Wrong or missing textures

1. Wait a few seconds. Textures can start blurred while they load.
2. Open the mod in Timbre and press **Model**. Click the colour swatch of the part that looks wrong.
3. Look under **Swapped here, no role yet**. Timbre does not know what these textures are for, such as colour or
   bumps. Press **Use** to take Timbre's guess, or choose yourself.

| You see | Why, and what to do |
| :--- | :--- |
| A part is black or flat | A texture may be missing from the mod. Install it again. |
| A glowing part looks plain | Overtone does not draw glow maps yet. |
| Every mod wears the game's textures, or lace and tattoos show as solid panels | You turned off a [developer switch](#for-mod-authors-the-developer-switches). Turn it on again. |

## Something dark shows under an outfit

Some characters wear something of the game's own under their clothes, such as Lynae's black shirt.
[Hide what shows under an outfit](OUTFITS.md#hide-what-shows-under-an-outfit) takes it away. If there is no line for it
there, [report it](#reporting-a-problem).

## A change to a description does not show

1. Press **F10** in game. If the change shows now, turn on **Reload when files change**
   ([See your changes in game](PLAY.md#see-your-changes-in-game)).
2. Open the mod's **Inside** tab in Timbre. It underlines each line with a problem
   ([What each note means](#for-mod-authors-timbres-notes-on-a-line)).
3. Check that nothing else sets the same texture. A switch or a rule wins over a part's own line
   ([Which texture wins](DESCRIPTION.md#which-texture-wins)).
4. Search [the log](#where-to-look) for the mod's name. It names each line it skipped, and why.

## Parts flicker, stretch or vanish

| You see | Do this |
| :--- | :--- |
| The mod turns into the game's model from far away | Turn on **Keep mods at a distance** in the overlay's **Settings → Drawing**. |
| The character fades when the camera is close | The game does that. **F7** stops it. |
| Faces don't blink or speak with ray tracing on | Close the game. In Timbre's **Health**, open **Faces don't move** and press **Use Overtone's line**. Start the game again. |
| Sheer cloth or another see-through part is missing | Turn on **See-through parts** ([The developer switches](#for-mod-authors-the-developer-switches)). |
| Parts stretch or flicker, or the mod copies another character's pose | [Report it](#reporting-a-problem). |

## A key does nothing

1. Check that the mod is on screen. Its keys work only then. The overlay's **Outfit** says **not on screen** beside a
   switch that can't work now.
2. Let go of **Shift**, **Ctrl** and **Alt**, unless the key is shown with one. `5` does nothing while you hold
   **Shift** to run.
3. If the overlay is open, click on the game. Until then the overlay takes some keys itself.
4. Are two characters on screen, with mods that use the same key? The press goes to the one you see most of, or to
   neither.
5. Use the overlay's **Outfit** page. Every switch that works is there, with no key needed.
6. Is the switch missing there? Open the mod's **Inside** tab in Timbre and look for an underlined line.

To give the mod another key, open the mod in Timbre, press **Keys** beside **Variants**, then click the key. Timbre
says **The game uses this** if the game needs that key.

## The game crashes or hangs

1. [Report it](#reporting-a-problem) before you start the game again. The report then holds what the crash left
   behind.
2. Start the game and press **F8** to turn mods off. If it no longer crashes, a mod is the cause. Turn your newest
   mods off in Timbre, press **F8** again, and turn them back on one at a time.
3. If it crashes as it starts, open **Settings → Play**. Turn on **Skip the game's launcher**, and turn off ReShade
   or any other tool under **Add-ons**.

## Reporting a problem

Update first. A problem in an old version isn't looked into: press **Check now** in **Settings → About**.

You need a free GitHub account.

1. In Timbre, press **Report a problem**, near the foot of the left bar. After some crashes, Timbre shows a banner
   with **Report it** that opens the same page.
2. Pick what went wrong: **Game crashed**, **Mod looks wrong**, **Timbre misbehaves** or **Something else**.
3. Say what happened. Tick the mods it is about, if Timbre shows any.
4. If the game froze, press the line that counts the attachments and turn on **Hang dump**. It helps most with
   freezes, but may hold your user name.
5. Press **Send report**. Timbre saves a file, shows it in its folder, and opens GitHub with your note filled in.
6. Drag the file onto the GitHub page, then submit the issue. Without the file, nobody can see your logs.

Your report stays on Timbre's page, with where it stands:

| The card says | What to do |
| :--- | :--- |
| **Waiting for you** | The report is not on GitHub yet. Open the card, press **Open GitHub**, add the file and submit. |
| **On GitHub** | Nothing. It is in the queue. |
| **Fixed** | Update Timbre. |
| **You have the fix** | Nothing. If it still happens, press **Still happening**. |
| **Closed**, **Not planned** or **Duplicate** | It was closed without a fix. Press **Still happening** to say so on GitHub. |
| **Moved or deleted** | The report is no longer on GitHub. Send a new one if you still need help. |

**Known problems** lists what others have reported. For help while you wait, press **Join Discord**.

Without Timbre, attach these files from `%LOCALAPPDATA%\Overtone\wuwa`: `overtone.log`, `overtone-native-crash.txt`
and any file whose name starts with `overtone-hang-`. Copy them before you start the game again.

## Next

- [Play with Overtone](PLAY.md): every key and setting named here.
- [Coming from WWMI](FROM-WWMI.md): what works differently from WWMI.
- [Add your mods](ADD-MODS.md): add a mod again, or its update.

## For mod authors: Timbre's notes on a line

Timbre underlines a problem in the mod's **Inside** tab, with one of these notes.
[When something is wrong](DESCRIPTION.md#when-something-is-wrong) says what Refused and Skipped mean.

| Note | Means |
| :--- | :--- |
| **Doesn't read.** | Not valid TOML. Refused. |
| **Doesn't match its export.** | A value Overtone cannot read, such as a mistake in a piece's `when`. Refused. |
| **Made by a newer Overtone.** | Update Timbre. |
| **Not moved to this version.** | Close other Overtone tools, then try again. |
| **Not read.** | A key Overtone does not know. Skipped. |
| **Unknown section.** | A table Overtone does not know. Skipped, with all in it. |
| **Stated twice.** | A table is written twice. The later one counts. |
| **Unknown switch.** | A condition or a look names a switch the mod does not have. |
| **Unknown condition.** | A name that no switch and no `[when]` has. What it controls does not draw. |
| **Missing texture.**, **Missing file.**, **Missing mesh file.** | The file is not in the mod's folder. |
| **Wrong size.** | A mesh file has the wrong size. That mesh is not drawn. |
| **Not drawn.** | It cannot draw or work as written, such as a piece the model lacks or a switch whose choices do not read. Skipped. |
| **Check this.** | It draws as written, but is probably not what you meant. |

## For mod authors: the report and the log

A *mesh* is one model of a mod, and *sheets* are its textures.

| Where | You see | It means |
| :--- | :--- | :--- |
| **Tools → Report → Mods on screen** | `waiting` | The mesh's files are still loading. |
| The same | `without a palette`, and nothing drawn | Overtone found the mod but not its bones. [Report it](#reporting-a-problem). |
| The same | No `sheets placed` count | The description gives those parts no role. |
| The log | `pressed:` after a key | Why a press moved nothing. |
| The log | `on screen and never drawn:` | The game draws the character, but the mesh no longer matches its model. |
| The log | `Draw has` and a name | A layer or pass tests a name Overtone does not know, so it never draws. Check it against [Roles](DESCRIPTION.md#roles) and [Masks](DESCRIPTION.md#masks-mask). |

**Settings → Help → Log detail** keeps more in the log. Raise it only when asked.

## For mod authors: the developer switches

**Replace textures**, **Cut parts by their masks** and **See-through parts** are on by default. They are in the
overlay's **Settings → Debug**, which shows only in developer mode:

1. In Timbre, open **Settings → About**.
2. Click Timbre's version seven times in a row. It says **Developer mode is on**.

To turn it off, use **Developer mode** in **Settings → Developer**. Without Timbre, add `Developer=1` under
`[Overtone]` in `%APPDATA%\Overtone\settings.ini`.
