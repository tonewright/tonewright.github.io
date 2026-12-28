---
kind: how-to
summary: Make stockings, a veil or a visor see-through with one line of text.
---

# Make a piece see-through

You add one line to the mod's description, the text file that holds its settings. It works on any mod.

- **Only what you name changes.** The rest of the mod stays solid.
- **You get a slider.** It is in Timbre and in the overlay in game.
- **You see it at once.** Save the file and look at the game.

## Before you start

- Have the mod in your library and see that it draws in game ([Add your mods](ADD-MODS.md)).
- Know what you want to change. A *part* is a section of the character, such as hair or body. A *piece* is one
  object in a part, by its name in Blender. Timbre's **Model** lists both.

## Your first see-through part

1. In Timbre, open the mod's **Model** and find the part. Note its number, such as `Part 3`.
2. Open **Inside** and click a row. The description opens beside it.
3. Add this at the end, with your part's number:

   ```toml
   [piece."3/*"]
   opacity = 0.5
   ```

4. Press **Save (Ctrl+S)**. In game, that part is half see-through.
5. In game, press **Home** and open **Outfit**. The mod has a slider called `Part 3 · Opacity`.

If the file names the part, as in `[part.skirt]`, write that name instead: `[piece."skirt/*"]`.

## Choose what it covers

`opacity` runs from 0 to 1. At 1 the piece is solid. At 0 it is gone, and it has no slider.

| Heading | Covers | Slider |
| :--- | :--- | :--- |
| `[piece."3/Frills"]` | The piece `Frills` in part 3 | `Frills · Opacity` |
| `[piece.Frills]` | Every piece named `Frills` | `Frills · Opacity` |
| `[piece."3/*"]` | Every piece of part 3 | `Part 3 · Opacity` |
| `[piece."*"]` | Every piece of the mod | `Opacity` |

- **The narrowest heading wins.** A piece with its own line ignores the line for its part.
- **Write each heading once.** If the file already has it, add your line under it.
- **You can rename the slider.** Add `name = "Lace"` under the piece's heading.

## Fade it from top to bottom

This skirt is nearly solid at the waist and thin at the hem:

```toml
[piece."3/Skirt"]
opacity = { top = 0.9, bottom = 0.1 }
```

This one stays solid for the first 40% of the way down:

```toml
[piece."3/Skirt"]
opacity = { bottom = 0.1, from = 0.4 }
```

| Key | What it sets | Default |
| :--- | :--- | :--- |
| `top` | How solid the top is | 1 |
| `bottom` | How solid the bottom is | 1 |
| `from` | Where the fade starts. 0 is the top, 0.5 is halfway. | 0 |
| `to` | Where the fade ends | 1 |

The fade follows the cloth as it moves. Pieces under one heading fade together, as if they were one.

## Paint where it is thin

A mask lets you choose each spot, such as the holes in lace.

1. In an image editor, open the piece's diffuse texture.
2. Paint its alpha channel: opaque where the cloth is whole, transparent where it is open.
3. Save it in the mod's folder as a BC7 or BC3 DDS, such as `Textures/Skirt mask.dds`.
4. Add the mask to the part, and turn it on for the piece:

   ```toml
   [part.3]
   fx = "Textures/Skirt mask.dds"

   [piece."3/Skirt"]
   opacity = { density = 0.8, mask = true, edge = 0.5 }
   ```

5. Press **Save (Ctrl+S)**. In game, the skirt is open where you painted it open.

| Key | What it sets | Default |
| :--- | :--- | :--- |
| `density` | How solid the cloth is | 1 |
| `mask` | `true` reads the alpha of the part's `fx` texture | `false` |
| `edge` | How much denser the cloth looks where it turns away from you, from 0 to 1 | 0 |

A part has one `fx` texture for all its pieces. You can use these keys with a fade too.

## Make clear glass or vinyl

A see-through piece loses its shine as it gets clearer. The **Glass** finish keeps it:

```toml
[piece.Visor]
opacity = 0.1

[finish.Visor]
like = "glass"
on   = ["Visor"]
```

Press **Save (Ctrl+S)**. In game, you see through the visor and its highlights stay bright.

For clear vinyl, write `"latex"` in place of `"glass"` and add `glare = 1`.

## Make cloth turn see-through when wet

One slider can do both: the `wet` finish darkens the cloth, and `opacity` thins it.

1. Add the slider, the finish and the cloth:

   ```toml
   [slider.Wet]

   [finish.Wet]
   like     = "wet"
   on       = ["Shirt", "Body"]
   strength = "Wet"

   [piece.Shirt]
   opacity = { wet = 0.3, by = "Wet" }
   ```

2. Press **Save (Ctrl+S)**.
3. In the overlay's **Outfit**, drag `Wet` to 1. The shirt darkens, shines and turns see-through.

`by` names the slider. `wet` is how solid the cloth is once the slider is at 1. It goes from 0.1 to 1.

Use it on thin pale cloth, such as a white shirt.

## Tear holes and ladders

A tear opens a hole in tights, with ladders running up and down the leg from it. It needs no texture, and it fits
any mod's tights.

1. Open the mod in Blender ([Edit a mod in Blender](EDIT-IN-BLENDER.md)).
2. Hold Shift and right-click the spot where the knit breaks, such as a knee. The 3D cursor moves there.
3. Press N, open the **View** tab, and copy the three numbers of **Location** under **3D Cursor**.
4. Add this to the description, with your numbers and the tights' piece names:

   ```toml
   [tear.Knee]
   on   = ["Right tights", "Right foot tights"]
   at   = [-0.074, 0.010, 0.438]
   hole = 32
   up   = 150
   down = 90
   ```

5. Press **Save (Ctrl+S)**. In game, the knee has a hole, and a bundle of ladders runs up the thigh and down the shin.

Sizes are in millimetres. `hole` is how wide the hole is; `up` and `down` are how far the longest ladders run. Leave
out `hole` for a ladder with no hole, or `up` and `down` for a hole alone. Name every piece a ladder should run into,
such as a foot: it stops where they end. Every key is in [Tears](DESCRIPTION.md#tears-tearname).

To tear the legs on every side, leave out `at` and say how many. Each tear gets a size and shape of its own:

```toml
[tear.Worn]
on    = ["Right tights", "Left tights"]
count = 8
hole  = 30
up    = 150
down  = 110
seed  = 3
```

Change `seed` to any other number to move them. Renaming the tear moves them too; adding or reordering tears does not.

To tear tights a step at a time, give each tear a `when`:

```toml
[option.Ladders]
choices = ["Whole", "Runs", "Torn"]
key     = "7"

[tear.Shin]
on   = ["Right tights"]
at   = [-0.07, 0.02, 0.30]
up   = 60
down = 80
when = 'Ladders in [Runs, Torn]'

[tear.Knee]
on   = ["Right tights"]
at   = [-0.074, 0.010, 0.438]
hole = 16
when = 'Ladders is Torn'
```

Torn tights are see-through only where they are torn, unless you give them an `opacity` too. Their slider thins the
cloth and leaves the holes open.

## Change it with a switch

A switch can have a thick choice and a thin one:

```toml
[option.Stockings]
choices      = ["Thick", "Thin"]
key          = "6"
Thick.show   = ["Stockings"]
Thin.show    = ["Stockings"]
Thin.opacity = 0.3
```

While `Thin` is chosen, its `opacity` wins over the piece's own line. It has no slider.

## Move the slider

The slider is in the overlay's **Outfit** and in the mod's **Variants** in Timbre. It starts at what the description
says. The game keeps the value you leave it at.

The slider goes down to 0.1. It thins the whole piece, so a mask or a fade keeps its shape.

## When it does not look right

**Inside** marks a line it cannot use and says why.

| You see | Do this |
| :--- | :--- |
| `opacity = 1.5 is not a number from 0 to 1` | Write a value from 0 to 1 |
| `from = 0.6 is not below to = 0.4` | Make `from` the smaller number |
| `opacity's wet = 0.3 names no value in by` | Add `by` with the slider's name |
| `opacity's by names Wet, which is no slider of the mod, so it stays dry` | Add `[slider.Wet]`, or fix the name |
| `Skirt is cut and sheer through its mask, so the cut wins and it fades flat` | Write `cut = false` on the piece |
| `Stockings Thin states opacity and shows no piece, so it fades nothing` | Add `show` to that choice |
| `[piece.3/*] names no piece` | Use the part's name, or name the piece itself |
| The mask does nothing | Add `fx` to the part. If it is there, check the piece wears no shader of the mod's own. |
| The mask leaves only whole spots and holes | Save the texture as BC7 or BC3, not BC1 |
| A fine pattern of dots | Nothing. Some menus draw it this way, and so does the first moment after a switch. |
| No slider | The line says 0, or every piece has a line of its own |
| The slider moves nothing | A switch sets the opacity. Pick another choice, or edit that one. |
| `` `hole` is 0.004 millimetres: write millimetres, not metres `` | Write sizes in millimetres: 4, not 0.004 |
| `` `count` is beside `at`: a tear is at a point or scattered `` | Keep `at` or `count`, not both |
| ``[tear.Knee] is on `Legs`, which names no part or piece, and is read past`` | Use a piece name from Timbre's **Model** |
| A ladder stops short | Add the piece it runs into to `on`. On the top of a foot, it stops anyway. |
| No tear in game | Take off the `[layer]` over the piece. If there is none, the log says why. |
| The piece is gone | Turn on **See-through parts** ([Parts flicker, stretch or vanish](TROUBLESHOOT.md#parts-flicker-stretch-or-vanish)) |

## What you can't do yet

- **Make the game's own parts see-through.** It works only on a mod's pieces.
- **Move the slider with a key.** You can only drag it.
- **Keep the slider in a loadout.** A loadout does not hold it.
- **See the slider move in Timbre's Model.** It shows what the description says, and it shows wet cloth dry.
- **Fade sideways or along an arm.** Paint a mask for that.
- **See through a layer.** A `[layer]` over a see-through piece covers its gaps.
- **See more than two see-through layers at one spot.** Two show, different cloths before layers of the same one.
- **Tint or bend what is behind glass.**
- **Grow a tear with a slider.** A switch adds tears; each is whole at once.
- **Tear in play.** Tears are where the description puts them, not where the cloth stretches.
- **See tears in Timbre's Model.** It shows the piece whole.

## Next

- [Give a mod a finish](FINISHES.md): more about wet cloth and glass.
- [Description reference](DESCRIPTION.md#pieces-piecename): every key a piece takes.
- [When a mod does not draw right](TROUBLESHOOT.md).
