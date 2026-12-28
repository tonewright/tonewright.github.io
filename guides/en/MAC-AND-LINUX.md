---
kind: how-to
summary: Install Timbre on Linux, what works there, playing through Proton at your own risk, and a Timbre already on a Mac.
---

# Timbre on a Mac or Linux

On Linux, Timbre manages your mods but does not start the game. Play on a Windows PC, or on Linux
[through Proton](#play-through-proton) at your own risk.

**There is no Mac download right now.** If Timbre is already on your Mac, see
[A Timbre already on your Mac](#a-timbre-already-on-your-mac).

## Before you start

- Linux on a 64-bit Intel or AMD processor.
- To play on Linux: the game already runs there through Proton.

## Install on Linux

1. Open the [releases page](https://github.com/tonewright/overtone-releases/releases) and find the newest release named
   Index and a number, such as Index 30. The Linux file is there, not in the Timbre release.
2. Download `Timbre_<version>_amd64.AppImage` and move it to a folder of yours, such as `~/Applications`.
3. In your file manager, open the file's **Properties** and allow it to run as a program. Or run
   `chmod +x Timbre_*.AppImage`.
4. Double-click it. Timbre opens.

## Play through Proton

Overtone is made for Windows, and we don't test it on Linux. Some players use it through Proton, and some had freezes
and crashes. Mods may be against the game's terms of service and can get your account restricted or banned.

You put Overtone in the game's folder by hand:

1. Download these three files and rename the first two.

   | File | Where | Rename it to |
   | :--- | :--- | :--- |
   | `overtone-dxgi.dll` | the newest Overtone runtime on the [releases page](https://github.com/tonewright/overtone-releases/releases) | `dxgi.dll` |
   | `overtone-d3d12.dll` | the same release | `d3d12.dll` |
   | `dxcompiler.dll` | the folder `bin/x64` of [Microsoft's shader compiler](https://github.com/microsoft/DirectXShaderCompiler/releases/download/v1.9.2607/dxc_2026_07_29.zip) | keep its name |

2. Put them in `Client/Binaries/Win64` in the game's folder, beside `Client-Win64-Shipping.exe`.
3. Find the game's Proton prefix, the folder that holds its `drive_c`. In Steam it is
   `steamapps/compatdata/<number>/pfx`. In another launcher, look in its settings for the game.
4. In the prefix, open or create the file `drive_c/users/steamuser/AppData/Roaming/Overtone/settings.ini`. If
   `users` has a folder with your own name and no `steamuser`, use yours.
5. Write these two lines in it. The path is your mods folder, which Timbre shows as **Mods** under
   **Settings → Folders**. Put `Z:` in front and turn each `/` into `\`. For `/home/you/Mods`:

   ```ini
   [Game.wuwa]
   Library=Z:\home\you\Mods
   ```

6. Set the game's launch options. In Steam:

   ```text
   WINEDLLOVERRIDES="dxgi,d3d12=n,b" %command% -dx12
   ```

   In another launcher, add the environment variable `WINEDLLOVERRIDES` with the value `dxgi,d3d12=n,b`, and add `-dx12`
   to the game's arguments.
7. Start the game and press **Home**. The overlay opens.

After each Timbre update, download Overtone's two files again. An old Overtone may not draw all your mods.

A mod's own [shader effects](SHADERS.md), such as water or snow, don't show on Linux.

| You see | Do |
| :--- | :--- |
| No overlay, and no log | Check the launch options, and the names and folder of the three files. |
| No overlay, but a log | The game may run on DirectX 11. Check `-dx12`, or pick DirectX 12 in the game's launcher. |
| The overlay, but no mods | Check the path in `settings.ini`. The log says which folder the mods were read from. |
| The game crashes or freezes | Take `dxgi.dll` and `d3d12.dll` out of the game's folder and start it again. If it runs now, [report the problem](TROUBLESHOOT.md#reporting-a-problem). Add the log and the files beside it that start with `overtone-` yourself, and say which Proton and graphics card you have. |

The log is `drive_c/users/steamuser/AppData/Local/Overtone/wuwa/overtone.log` in the prefix.

## Updates

When a new Timbre is out, a banner shows. Press **Update**, then **Update now**. Timbre replaces itself and opens again.

If **Settings → About** says **Timbre can't update itself where it is**, Timbre is in a folder it can't write to. Move
it to a folder of yours, such as `~/Applications`, and open it again.

## A Timbre already on your Mac

It still works, but gets no new releases for now.

| You see | Do |
| :--- | :--- |
| **Newer Timbre needed** | A newer Timbre on Windows opened these mods. Use them there until there is a new Mac release. |
| macOS asks if Timbre may open a folder | Press **Allow**. |
| **Timbre can't open your mods** | Press **Open System Settings**, open the row of **Timbre** and turn on the folder your mods are in. Then go back to Timbre. If nothing changes, quit Timbre and open it again. |

## What works here

| | On a Mac or Linux |
| :--- | :--- |
| Add, sort, switch and update mods | Yes |
| The preview and Paint | Yes |
| Delete a mod | Yes. It goes to the Trash. |
| Edit a mod in Blender | Not tested. Timbre looks in **Applications** on a Mac, and for the command `blender` on Linux. If it finds none, press **Choose** under **Settings → Folders → Blender**. |
| The Blender add-on [without Timbre](EDIT-IN-BLENDER.md#edit-without-timbre) | No |
| Play, in-game settings, and a live view of the game | No. On Linux, [Overtone goes in by hand](#play-through-proton). |
| [AI apps](AI-APPS.md) | No |

## When it does not open

These are for Linux.

| You see | Do |
| :--- | :--- |
| Nothing happens on Ubuntu | Install FUSE 2: `sudo apt install libfuse2`, or `libfuse2t64` on Ubuntu 24.04 and later. |
| The window stays white | [Download the newest AppImage](#install-on-linux) and open it instead. |
| **Timbre can't open your mods** | Your account can't read the mods folder. Give yourself permission in the folder's **Properties**, then go back to Timbre. |

## Next

- [Getting started](GETTING-STARTED.md): your first mod, on Windows.
- [Play with Overtone](PLAY.md): the overlay and every in-game key.
- [Add your mods](ADD-MODS.md): more ways to add mods, and updates.
