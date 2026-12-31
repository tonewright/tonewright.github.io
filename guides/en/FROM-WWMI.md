---
kind: explanation
summary: What changes when you move from WWMI and the XXMI Launcher, what carries over, and how to keep both.
---

# Coming from WWMI

For players who have used WWMI. Your WWMI mods work in Overtone. Add them in Timbre and it converts them for you. You
don't need the XXMI Launcher.

## What is different

| | WWMI | Overtone |
| :--- | :--- | :--- |
| Graphics | DirectX 11 | DirectX 12, the game's default |
| You start the game from | The XXMI Launcher | The game's own launcher, or Timbre's **Play** |
| Turning a mod off | Rename its folder to `DISABLED…` | A switch in Timbre or in the overlay |
| A mod's switches | Its keys, or its own menu | Its keys, the overlay's **Outfit**, or the mod's page in Timbre |
| Two mods on the same part | Both draw, one over the other | One draws, and you choose which ([Two outfits at once](OUTFITS.md#two-outfits-at-once)) |
| After a game update | Mods often break | Mods keep working when only the bones were renumbered ([What native means](ADD-MODS.md#what-native-means)) |

## Bring your mods

Timbre does not copy your whole XXMI library. Add the mods you wear.

1. Open your XXMI `Mods` folder.
2. Drop a mod's folder on Timbre's window and press **Import**
   ([Add your mods](ADD-MODS.md#from-an-archive-or-a-folder)).
3. Do the same for each mod you want.

Timbre takes copies, so WWMI still has the originals. The mod's keys stay the ones its author gave it.

If you make mods with WWMI-Tools, see [Coming from WWMI-Tools](EDIT-IN-BLENDER.md#coming-from-wwmi-tools).

## What does not carry over

- **Your saved choices.** Every mod starts the way its author set it. Set your switches again once, and Overtone keeps
  them.
- **A mod's own in-game menu.** Its choices are in the overlay's **Outfit** instead.
- **Glow maps.** Overtone does not draw a mod's glow yet. Glowing parts keep the game's glow.

## Keys work a little differently

- **A mod's keys work only while the mod is on screen.** See [A key does nothing](TROUBLESHOOT.md#a-key-does-nothing).
- **A key needs exactly its own modifiers.** In WWMI, Shift+5 also presses `5`. Here it does not.

## Keep WWMI too

You can use both, as long as each has its own mods folder.

1. Leave your XXMI `Mods` folder as it is.
2. To play with WWMI, set the game to DirectX 11 and start it from the XXMI Launcher.
3. To play with Overtone, set the game back to DirectX 12 and press **Play** in Timbre.

Overtone does nothing while the game runs on DirectX 11. If WWMI still does not draw your mods,
[remove Overtone](PLAY.md#remove-overtone). The next **Play** installs it again.

If you use ReShade, rename its file so that both load ([ReShade and other tools](PLAY.md#reshade-and-other-tools)).

## Where things are

| You look for | In Overtone |
| :--- | :--- |
| The mods folder | **Settings → Folders → Mods** |
| Turning mods on and off | The character's page in Timbre, or the overlay (**Home** in game) |
| All mods off | **F8** |
| Reload | Not needed, changes show on their own. **F10** reloads every mod. |
| Your saved switches | `.overtone/state.toml` in each mod's folder, instead of `d3dx_user.ini` |
| The log | [Where to look](TROUBLESHOOT.md#where-to-look) |

## Next

- [Getting started](GETTING-STARTED.md): install Timbre and add your first mod.
- [Play with Overtone](PLAY.md): the overlay and every key.
- [Edit a mod in Blender](EDIT-IN-BLENDER.md): change a mod's shape.
