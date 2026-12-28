---
kind: how-to
summary: Put oil, wet skin, sweat, chrome or another shine on a mod in Timbre, change how it looks and where it goes, and give it a switch.
---

# Give a mod a finish

A finish changes how a surface shines: oiled skin, wet skin, glossy latex, chrome. You pick one in Timbre and see it on
the model and in the game. It doesn't change the mod's textures, and you can take it off at any time.

![An arm on Timbre's model with rain on it: streaks of light and drops run down the skin and the armband](../images/finish-drops.webp)

## Before you start

- Add the mod to your library ([Add your mods](ADD-MODS.md)).
- To see it in the game, start the game with Overtone
  ([See your changes in game](PLAY.md#see-your-changes-in-game)).

## Your first finish

1. In Timbre, open the mod and press **Model**.
2. Press **Finish** at the top. If the mod has no finish yet, **Add a finish** opens on the right.
3. Press **Oil**. The skin on the model starts to shine.
4. Drag **Strength** to 60% and let go. The shine gets weaker.
5. Look at the game. The skin shines there too.
6. Press **Done**.

## Add a finish

1. In **Finish**, press + beside **Finishes**.
2. Press the one you want. It is added to the mod and its settings open.

![Add a finish: ten spheres, Oil, Wet, Sweat, Chrome, Pearl, Satin, Latex, Glitter, Gem and Glass, each with Skin, Clothes or Metal under its name](../images/finish-add.webp)

| Finish | Goes on | Looks like |
| :--- | :--- | :--- |
| **Oil** | Skin | Warm, sharp shine |
| **Wet** | Skin | Softer shine on darker skin. It can also make cloth see-through ([wet cloth](SEE-THROUGH.md#make-cloth-turn-see-through-when-wet)). |
| **Sweat** | Skin | Beads that creep down, and damp patches |
| **Pearl** | Skin | Soft shine with a bluish coat |
| **Satin** | Clothes | Wide, soft shine |
| **Latex** | Clothes | Sharp, dark gloss |
| **Glitter** | Clothes | Golden shine with small star glints |
| **Glass** | Clothes | Sharp white shine for a see-through piece ([clear glass](SEE-THROUGH.md#make-clear-glass-or-vinyl)) |
| **Chrome** | Metal | Mirror |
| **Gem** | Metal | Clear coat with large, glowing star glints |

## Choose where it goes

Click a finish to open its settings.

| Setting | What it does |
| :--- | :--- |
| **On** | Puts the finish on **Skin**, **Clothes**, **Metal** or **Everywhere**. **Clothes** includes metal but not hair. |
| **Parts** | Puts it only on the parts you leave pressed. A part is a section of the character, such as the body or the hair. |

Both count. **Skin** with one part pressed gives a shine on the skin of that part only.

![The Finishes panel with Sweat open: On set to Skin, part buttons 0 to 5, then sliders and a colour](../images/finish-panel.webp)

## Paint it where you want it

You can brush a finish onto the model, such as glitter on the cheeks only.

1. Click the finish.
2. Press **Brush it on**, or **B**.
3. Paint on the model. The finish shows only where you paint.
4. Let go. The game shows it a moment later.

To keep the finish everywhere except some spots, press **Erase**, or **E**, and paint over those spots.

- **Size**, **Softness** and **Both sides** are in the bar above the model.
- Parts that use the same texture get the same painting.
- **Ctrl+Z** undoes a stroke. **Esc** puts the brush down.

## Change how it looks

Every finish has these settings:

| Setting | What it does |
| :--- | :--- |
| **Strength** | How strong the finish is. Above 100% the shine gets brighter. |
| **Reflection** | How much it mirrors what is on screen around the character. You see this only in the game. |
| **Colour** | Tints the shine. White keeps the finish's own colour. |
| **Gloss** | Low is a wide, soft shine. High is a small, sharp one. |
| **Crisp** | How hard the edge of the shine is |

Some have more:

| Setting | What it does | Finishes |
| :--- | :--- | :--- |
| **Darken** | Makes the surface darker, as if wet | **Oil**, **Wet**, **Sweat** |
| **Rim** | How wide the light around the edges is | **Wet**, **Satin** |
| **Drops** | How many drops there are | **Sweat** |
| **Patches** | How much of the surface is damp | **Sweat** |
| **Sparkle** | How many glints there are | **Glitter**, **Gem** |
| **Bloom** | How much the shine glows | **Gem** |

If a setting says `Moved by …`, the mod's author gave it a slider. Move that slider in the overlay instead.

## Turn it on and off

Each finish gets a switch with its own name.

- **In Timbre.** Click the eye beside the finish.
- **In the game.** Use the switch under **Outfit** in the overlay.

To have no switch, click the finish, press ⋯ and set **Shows** to **Always**. The finish then stays on.

## Rename, remove or undo

Click the finish and press ⋯.

- **Name** renames the finish and its switch. Don't use a space, a dot or a name the mod already uses, or the old name
  comes back.
- **Remove** takes the finish and its switch off the mod. If you painted it, the painting stays in the mod's `Finishes`
  folder. Add the finish again under the same name and brush the same place to get it back.

**Undo** and **Redo** at the top step through your changes. **Saved** shows what you changed since you opened
**Finish**.

## When it does not look right

| You see | What to do |
| :--- | :--- |
| The finish shows in Timbre but not in the game | See [A change to a description does not show](TROUBLESHOOT.md#a-change-to-a-description-does-not-show). |
| A **Skin**, **Clothes** or **Metal** finish shows nowhere in the game | Overtone can't tell skin or metal on this part. Set **On** to **Everywhere** and choose the parts under **Parts**. |
| **Clothes** doesn't cover the hair | Set **On** to **Everywhere** and leave only the hair's part pressed. |
| **Reflection** does nothing in Timbre | Look in the game. |
| A part has many finishes and some don't show | The game draws eight on one part. Timbre's model draws four. Remove one, or use fewer **Parts** for it. |

## What you can't do yet

- Make a whole part glow.
- Put a finish on the game's own outfit, or on all of a character's outfits at once. Add it to each mod.
- Fill an area with one click. Paint it with **Brush it on**.
- Change the size, speed or direction of drops in Timbre. An author can write them
  ([For authors: rain and drops](#for-authors-rain-and-drops)).
- Make a finish start and stop with the game's rain. Use its switch.
- See a finish in Timbre on a mix of several mods. Look in the game.

## Next

- [Make a piece see-through](SEE-THROUGH.md)
- [Paint a mod's textures](PAINT.md)
- [Description reference](DESCRIPTION.md#finishes-finishname): every key a finish takes.

## For authors: what Timbre writes

Timbre writes finishes into the mod's description, `overtone.mod.toml`. Adding **Oil** writes this:

```toml
[finish.Oil]
like = "oil"
where = "skin"
when = 'Oil is on'

[option.Oil]
```

`like` is the finish Overtone ships. A setting you move adds its key. Move it back and the key goes away. Keys you write
by hand stay. Without `like`, a finish needs a `shine` of its own.

| In Timbre | Key |
| :--- | :--- |
| **On**, **Parts** | `where`, `on` |
| **Strength**, **Reflection**, **Colour** | `strength`, `mirror`, `colour` |
| **Gloss**, **Crisp**, **Darken**, **Bloom** | `shine.gloss`, `crisp`, `darken`, `bloom` |
| **Rim**, **Drops**, **Patches**, **Sparkle** | `rim.width`, `drops.density`, `patches.cover`, `sparkle.density` |
| **Shows** | `when`, and the switch `[option.<name>]` |
| **Brush it on**, **Erase** | `mask` |

## For authors: rain and drops

This is the rain in the picture at the top:

```toml
[finish.Rain]
like     = "wet"
drops    = { size = 0.01, streak = 6, speed = 0.6, direction = 20, vary = 0.8 }
rivulets = { width = 0.004, density = 0.4 }
```

| Key | What it does |
| :--- | :--- |
| `drops.size` | Width of a drop, in metres on the body |
| `drops.density` | How many drops there are, 0 to 1 |
| `drops.streak` | Length of a drop for its width. 1 is round. |
| `drops.speed` | Metres a second |
| `drops.direction` | `down`, `up`, or degrees from straight down toward your right, -180 to 180 |
| `drops.vary` | 0 moves every drop alike. At 1 most cling and a few slide. |
| `rivulets` | Thin streams: `width`, `density` and `speed` |
| `patches` | Damp patches: `size` and `cover` |
| `flow` | Speed of patches, and of drops with no `speed` |

## For authors: let the player set it

Give `strength` or `mirror` a slider's name instead of a number. The player then moves it in the overlay:

```toml
[slider.Shine]
default = 0.5
range   = [0, 2]

[finish.Oil]
like     = "oil"
strength = "Shine"
```

Leave `range` out and the slider stops at 1.

## For authors: masks, bumps and pictures

| Key | What it does |
| :--- | :--- |
| `on` | Parts and pieces by name, as in a switch's `show`: `["Body/*"]` |
| `mask` | A texture of the mod. Its red says how much finish each spot gets. |
| `sparkle.mask` | Glints only where one channel of `mask` says: `"red"`, `"green"`, `"blue"` or `"alpha"` |
| `normalmap` | Bumps from a texture: `file`, repeated `tile` times |
| `shine` | A matcap or cube map of the mod, in place of a shipped finish's light |

To give each texture its own mask, write a table. `false` means no finish there:

```toml
mask = { "Textures/Face.dds" = "Finishes/Oil-Face.dds", "Textures/Body.dds" = false }
```

A finish whose `mask` is a single file can't be brushed in Timbre. Timbre's model doesn't draw a `normalmap`, a `shine`
from a file or a `sparkle.mask`, so check those in the game.

On a part with no UVs, a finish with a `mask` is not drawn, and one without a mask loses its `normalmap`. It may also
lose its sparkle, patches and drops. The log says so.
