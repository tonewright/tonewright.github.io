---
kind: reference
summary: Every key you can write in a mod's `overtone.mod.toml`, and what it does.
---

# Description reference

## What a description is

Each mod has one settings file, `overtone.mod.toml`, its *description*. Timbre writes it when you
import or dump a mod. After that it is yours, and updates keep your changes.
New to it? Start with [Write a description](WRITE-A-DESCRIPTION.md).

The file is [TOML](https://toml.io). These three mean the same:

```toml
[option.Hair.Long]
show = ["Hair 1"]
```

```toml
[option.Hair]
Long.show = ["Hair 1"]
```

```toml
[option.Hair]
Long = { show = ["Hair 1"] }
```

## Edit it

- Open the mod's **Inside** tab in Timbre and click a row. The file opens at that line.
- Press **Ctrl+S** to save. **History** can undo a save.
- Timbre does not save a file that could not be drawn or has changed since, and says why.
- Never edit the `.overtone` folder beside it.

## When something is wrong

| Kind | What happens |
| :--- | :--- |
| Refused | The whole mod is not drawn. |
| Skipped | Only that key or table is ignored. |
| No effect | The key is kept in the file but does nothing in game. |

Timbre marks the line and says why.

## The top of the file

```toml
format = 98
name   = "Summer Dress"
object = "carlotta"
```

| Key | What it is |
| :--- | :--- |
| `format` | Required. Write `98`. Timbre updates `24` to `97` automatically. |
| `id` | Made for you. Delete this line in a copy of a mod's folder, or only one of the two draws. |
| `name` | The mod's name in Timbre and in game. Left out, the folder's name. |
| `object` | The character or weapon, such as `carlotta`. Left out, read from the meshes. Expressions and effect textures need it. |
| `game` | `wuwa`, also when left out. |
| `author`, `link`, `about`, `version` | Your credits, and the mod's version, such as `1.0.0`. |
| `drape` | `false` stops a long skirt from another model lying over the legs. Legs can then show through. |
| `folders` | The mod's own folders, if it has several. |
| `outfit` | Makes this file an outfit of several mods: their folders, in the order they turn on. It can then hold only the keys of this table, without `drape`, which goes in each mod. |

## Switches: `[option.<name>]`

A switch turns something on and off, or steps through choices.

```toml
[option.Hat]
key     = "5"
default = "off"
on.show = ["Straw hat"]

[option.Hair]
choices    = ["Short", "Long"]
default    = "Long"
key        = "/"
Short.show = ["Hair 0"]
Long.show  = ["Hair 1"]
```

| Key | What it does |
| :--- | :--- |
| `choices` | The choices, in the order a press steps through them, all names or all numbers. Left out, `on` and `off`. |
| `default` | The choice it starts at. Left out, the first one, or `on`. |
| `key` | The key that steps it, such as `5` or `Ctrl+Up`, or a list of keys. |
| `back` | The key that steps it backwards, or a list. |
| `wrap` | `false` stops it at the last choice. |
| `when` | A [condition](#conditions). While false, the key does nothing and what the choice shows stays drawn. |
| `name` | Its name on screen. |
| `names` | Names for its choices, [in several languages](TRANSLATE-NAMES.md) too: `{ 0 = "Short" }`. Works for `on` and `off` too. |

These mistakes skip only their line:

- a `default` that is no choice or number
- keys for a choice that is not in `choices`, or a choice named like a key above
- a switch's name starting with `@`, which skips the switch

These stop the switch at its `default`:

- `choices` that mix names and numbers
- a renamed choice on a mod imported from WWMI: use `names` instead

Until you fix all of these, no save in Blender and no update is taken.

To rename a switch, right-click its row in **Inside** and pick **Rename a switch**. The player's choice is then kept.
`Hat` and `hat` are the same switch.

Keys you can use: letters, digits, punctuation, `F1` to `F24`, `Numpad0` to `Numpad9`, `Up`, `Down`, `Left`, `Right`,
`Space`, `Enter`, `Tab`, `Backspace`, `Escape`, `Insert`, `Delete`, `Home`, `End`, `PageUp`, `PageDown`, `Pause`,
`CapsLock`, `NumLock`, `ScrollLock`, `Add`, `Subtract`, `Multiply`, `Divide` and `Decimal`. Put `Ctrl`, `Alt` or
`Shift` in front with a `+`. A key works only with exactly the modifiers you wrote. A key spelled wrong does nothing.

An import also writes `kind`, `smart`, `drawn`, `also`, `follows` and `does`. Leave them as they are.

### What a choice does

Write these after the choice's name, such as `Long.show`.

| Key | What it does |
| :--- | :--- |
| `show` | The pieces drawn while it is chosen, by their names in Blender. `3/Name` is only the one in part 3. |
| `wear.<name>` | What the part or piece of that name wears while it is chosen: a material's name, or a table of textures ([Roles](#roles)). |
| `shapekeys` | Shape keys and their weights: `{ Chest = 0.5 }`. Of several switches on one key, the highest wins. |
| `scale` | The size of the mesh. Left out, 1. |
| `opacity` | How see-through the pieces it shows are ([Pieces](#pieces-piecename)). |
| `outline`, `shadow` | As on a [piece](#pieces-piecename), for the pieces it shows. |
| `still` | Face shape keys held at 0 while it is chosen, as a list. |
| `hint`, `picture` | A line and a picture for the overlay ([The card](#the-card-card)). |

## Looks: `[look.<name>]`

A look sets several switches at once. It changes only the switches you name.

```toml
[look."Night out"]
key  = "F5"
Hair = "Long"
Hat  = false

[look.Swim]
key   = "-"
steps = [{ Top = "Bikini", Shoes = false }, { Top = "Shirt" }]
```

| Key | What it does |
| :--- | :--- |
| a switch's name | The choice to put it at: a name, a number, or `true` and `false`. |
| `steps` | A list of sets, one for each press. While a step's `when` is false, its press changes nothing. |
| `key`, `back`, `when`, `wrap` | As on a switch. |
| `hint`, `picture` | As on a choice. |

`steps` ignores switches written beside it. A step can also be a list of sets with a `when` each: the first true one
is used. If a switch or slider has the same key, the look does not get the press. An import also
writes `smart` and `drawn`.

## Conditions

A condition goes in a `when`, or in a piece's `cut`. Put it in single quotes.

```toml
[when]
long     = 'Hair is Long'                   # the switch is at that choice
not_long = 'Hair is not Long'               # it is at another one
either   = 'Hair in [Short, Long]'          # it is at one of these, or "not in" for none of these
hat_on   = 'Hat'                            # an on-off switch is on
hat_off  = 'not Hat'                        # it is off
both     = 'Hat and not (Socks or Shoes)'   # "and", "or" and brackets join them
spaces   = 'Outfit is "Night out"'          # double quotes around a choice with a space
above    = 'Heat >= 2'                      # also <, <=, >, == and !=
form     = 'Figure is Ice'                  # the character is in that form
nothing  = 'never'                          # never true
```

A condition under `[when]` can be used by its name in the rest of the file, but not in `[when]`: `when = 'hat_off'`.

- A switch name with a space in it cannot be used in a condition.
- Choice names need the same capitals as in `choices`. `is` and `and` are lowercase.
- Numbers compare the number of a choice. `on` is 1 and `off` is 0. A choice with a name counts from 0 in the order of
  `choices`, or has its WWMI number in an imported mod.
- `Figure` is the character's [form](FORMS.md), such as a Resonance Liberation. It does not work in a finish's
  `when`, and in a mask's it refuses the file.
- `Draw has glowmask` is true only at draws where the game uses that effect texture. It works only in a layer's or
  pass's `when`, joined with `and`. You can name a [role](#roles) or a [mask](#masks-mask).

A mistake in a condition, or over 4,096 combinations in it, refuses the file in `[when]` and in the `when` of a rule,
mask, piece or mesh. Elsewhere the line or its table is skipped.

## Parts and textures: `[part.<n>]`

A part is one section of the character that the game draws. Its number is the one in Blender, such as `Part 3`.

```toml
[part.3]
diffuse   = "Textures/Body_D.dds"
normalmap = "game"

[part.skirt]
replaces = 4
diffuse  = "Textures/Skirt.dds"
```

| Key | What it does |
| :--- | :--- |
| a role | The texture it wears, from the list below. |
| `replaces` | The part's number. Needed if you gave the part a name. |
| `material` | The [material](#materials-materialname) its pieces wear. |
| `draws` | `"game"` gives the part back to the game, as without the mod. |
| `mesh` | Its mesh, if the mod has several. |
| `outline`, `shadow` | As on a [piece](#pieces-piecename), for all its pieces. |

For a texture that changes with a switch, use a choice's `wear` or a [rule](#rules-rule).

### Roles

A role says what a texture is for. A role you leave out keeps the game's texture.

| Role | Timbre calls it | What it is |
| :--- | :--- | :--- |
| `diffuse` | **Diffuse** | The colours |
| `normalmap` | **Normal map** | The bumps |
| `lightmap` | **Light map** | How the surface takes light and shadow |
| `materialmap` | **Material map** | Which material each spot is |
| `highlight` | **Highlight** | The shine on hair |
| `fx` | **FX map** | The mask for `cut` and for sheer cloth |

These work only where the game uses that kind of texture on the part.

The rest are *effect textures*, the game's own pictures for shines, sparkles and glows:

| Roles | Timbre calls them |
| :--- | :--- |
| `glowmask`, `pattern`, `effectmask` | **Glow mask**, **Glow pattern**, **Effect mask** |
| `matcap`, `ramp`, `sparkle`, `star` | **Matcap**, **Ramp**, **Sparkle**, **Resonance star** |
| `hairuv`, `hairramp`, `hairnoise` | **Hair UV map**, **Hair ramp**, **Hair noise** |
| `eyeglow`, `eyehighlight`, `faceshadow` | **Eye glow**, **Eye highlight**, **Face shadow** |
| `wetnoise`, `noise`, `fur` | **Wet noise**, **Noise**, **Fur** |

An effect texture needs `object` at the top of the file. Your file replaces all the game's textures of that role on
that part. `"#00000000"` turns the effect off. If Overtone does not know the game's texture there, nothing changes,
as the log says.

`glow`, `cutoutmap` and `specialmap` have no effect in game. `glowgradient` and `wenginefx` are another game's.

### Values

| Value | Means |
| :--- | :--- |
| `"Textures/Body_D.dds"` | A file in the mesh's folder. Start with `/` for the mod's folder. |
| `"game"` | The game's own texture. |
| `"#rrggbb"` or `"#rrggbbaa"` | One flat colour as the texture. In a `diffuse` it looks lighter than in a paint program. |
| `"neutral"` | The same as `"game"` for now. |

Other text is read as a file name. A list of values refuses the file.

| File | What works |
| :--- | :--- |
| DDS | BC1 to BC7, R8, RG8, RG16 (signed too), RGBA8, BGRA8, RGBA16, RGBA16F and R11G11B10F. No cube maps. |
| PNG, JPEG | Up to 16384 pixels a side. |
| TGA, BMP, WebP | Not read. Convert them first. |

A missing file draws blank. One that cannot be read leaves the game's texture, and the log says why.

### Colour space: `[color_space]`

If a PNG or JPEG looks too light or dark in game, say how to read it, `"srgb"` or `"linear"`:

```toml
[color_space]
"Textures/Skin_D.png" = "srgb"
```

Without this line a PNG marked as sRGB is read as sRGB, other PNGs and every JPEG as linear.

## Materials: `[material.<name>]`

A material is a set of textures with a name. Parts, pieces and choices can wear it.

```toml
[material.leather]
diffuse   = "Textures/Leather_D.dds"
normalmap = "Textures/Leather_N.dds"

[material.leather_red]
over    = "leather"
diffuse = "#8a1010"

[piece.Buttons]
material = "leather_red"
```

| Key | What it does |
| :--- | :--- |
| a role | As on a part, its files from the mod's folder. |
| `over` | Where the roles you leave out come from: another material, `game`, `neutral`, or `own`, the part that wears it. |
| `like` | A material of the mod this one draws like, with its own textures. |
| `two_sided` | `true` draws both sides. |

A material cannot be called `game` or `own`, or have a `/` in its name.

For a material with [a shader of its own](SHADERS.md):

| Key | What it does |
| :--- | :--- |
| `hlsl` | Your shader: one file, or a table of `vertex`, `geometry` and `pixel` files. With `only` set to `true`, the part draws with your shader or not at all, and casts no shadow. Timbre compiles it on Windows. |
| `inputs` | What each register reads (below). |
| `params` | The numbers your shader reads from `t120` (below). |
| `blend` | How it mixes with what is behind: `"alpha"`, `"add"`, `"multiply"`, `"premultiplied"`, or two factors. |
| `depth_write` | `false` lets what is behind it show. |
| `depth` | The depth test: `"equal"`, `"less_equal"`, `"off"` or another of an ini's `depth_func` words. |
| `write` | The colour channels it writes, such as `"rgb"`. |
| `game_shader` | A part of the game whose shader draws it. Used before `hlsl`. **Ship with the mod** in **Inside** adds `vertex`, `pixel`, `words` and `textures` to it. |
| `unknown` | What an import could not read. |

```toml
[material.sheen]
hlsl  = { pixel = "Shaders/Sheen.hlsl" }
blend = ["one", "source alpha"]   # the first multiplies your colour, the second what is behind
# factors: zero, one, source colour, source alpha, target colour, target alpha, and "one minus" any of those four
write = { 0 = "rgb", 2 = "rgb" }  # blend and write can also be a table, by render target

[material.sheen.inputs]
ps-t10  = "Textures/Noise.dds"                               # a file
ps-t11  = { worn = "diffuse" }                               # the part's own texture
ps-t12  = { game = "matcap", part = 3 }                      # the game's texture of a part
ps-t13  = { file = "Data/Points.buf", format = "R32_FLOAT" } # a buffer
ps-t14  = false                                              # nothing
ps-t15  = [{ when = 'Hat', value = "Textures/Hat.dds" }]     # the first row that is true
ps-cb13 = { game = "ps-cb4" }                                # a buffer of the game

[material.sheen.params]
x200 = 0.5                    # a number
y200 = "Hat"                  # a switch
z200 = { time = 1 }           # the clock
w200 = { screen = "width" }   # or "height"

[material.borrowed]
game_shader = { object = "galbrena", part = 15702 }
```

## Layers: `[layer.<name>]`

A layer draws a material on top of a part or piece.

```toml
[layer.Oil]
on       = "Body"
material = "Oil"
when     = 'Oil is on'
opacity  = 0.85
```

| Key | What it does |
| :--- | :--- |
| `on` | The part or piece it covers, or a list. |
| `material` | Its material. It needs an `hlsl` or a `game_shader`, or nothing is drawn. |
| `when` | Drawn only while this is true. |
| `opacity` | 0 to 1, for a material with no `blend`. |
| `vertices` | Draws this many points that your vertex shader places, instead of a mesh. |
| `topology` | How those points join: `"strip"` (the default) or `"list"`. |
| `instances` | How many copies to draw. Left out, 1. |

## Rules: `[[rule]]`

A rule sets textures while a condition is true. Use it when a texture depends on two switches.

```toml
[[rule]]
when   = 'Colour is Red and Hat'
wear.3 = { diffuse = "Textures/Brim_Red.dds" }

[[rule]]
when  = 'Mouth is not Free'
still = ["A", "E", "I", "O", "U"]
```

| Key | What it does |
| :--- | :--- |
| `when` | The condition. Needed, or the file is refused. |
| `wear.<name>`, `still` | As on a choice. |

Two rules or choices can set the same role of the same part. If both can be true at once, the one that asks for more
wins: a rule for the hat and the red dye wins over one for the hat alone. If neither asks for more, the file is
refused.

## Masks: `[[mask]]`

Some effects read a mask of the game that fits only the game's own UVs. If your mod has its own UVs, replace it.

```toml
[[mask]]
name = "hiyuki 3"
file = "Textures/blank.dds"
```

| Key | What it does |
| :--- | :--- |
| `name` | The mask: its character and a number. A name Overtone does not know is skipped. |
| `file` | Your texture. Both keys are needed, or the file is refused. |
| `when` | Used only while this is true. |

## Which texture wins

Overtone takes each role from the first of these that sets it:

1. A `wear` table for the piece. With several, the narrowest condition.
2. A `wear` table for the part, then the part's own roles.
3. A material that a choice or rule puts on the piece.
4. A material that a choice or rule puts on the part, then the part's `material`.
5. The game's texture.

A material on the piece itself, written in `[piece]` or given in Blender, comes before the part's `wear` tables and
roles, until a choice or rule puts another material on the piece. If the material has `over` set to `own`, the part
fills in what it leaves out.

## Renders: `[render.<name>]`

A render is a texture your shader draws. Timbre makes it on Windows as the mod arrives or changes, while you play too.
Until then the mod wears the file it replaces.

```toml
[render.Patterns]
replaces     = "Textures/main.dds"
hlsl         = "Shaders/Patterns.hlsl"
inputs.ps-t1 = [{ when = 'Socks is 0', value = "Textures/Socks.png" }]
params       = { x202 = "Socks" }
size         = [1024, 1024]
```

| Key | What it does |
| :--- | :--- |
| `replaces` | The file it is worn in place of. |
| `hlsl` | Your shader, one file for both stages. |
| `inputs` | As in a [material](#materials-materialname), but each is a file of the mod, `false`, or, with `into`, one of your own textures or buffers. No `worn`. |
| `params` | As in a [material](#materials-materialname), but not the clock or a slider. |
| `size` | Width and height, up to 16384. Left out, those of the replaced file. |
| `srgb` | Whether it is sRGB. Left out, as the replaced file. |
| `vertices`, `topology` | How many points to draw, and as `"strip"` or `"list"`. Left out, 4 and `"strip"`. |
| `when` | Drawn only while this is true. |
| `into` | Instead of `replaces`: a list of up to 8 `[texture]` names ([how](SHADERS.md#draw-several-textures-at-once)). Drawn in game. |
| `draws`, `clear` | Instead of a shader: the pieces drawn into this picture, and its background ([how](SHADERS.md#read-pieces-drawn-into-a-picture)). Its `size` is `"game"`. |
| `unknown` | What an import could not read. |

## Passes: `[pass.<name>]`, `[texture.<name>]` and `[buffer.<name>]`

A pass runs a compute shader just before a piece draws ([how](SHADERS.md#compute-a-texture-before-a-piece-draws)). It
writes into textures and buffers you declare.

```toml
[texture.JoinedSkin]
size   = [1024, 1024]
format = "R16G16B16A16_FLOAT"

[buffer.Colours]
rows = 256

[pass.ArmJoin]
hlsl    = "Shaders/ArmJoin.hlsl"
runs    = "before Body"
again   = "on change"                 # or "once per model", or "every draw" when left out
threads = { groups = [128, 128, 1] }
into    = ["JoinedSkin", "Colours"]
```

| Key | What it does |
| :--- | :--- |
| `size` | A texture's width and height, up to 16384. |
| `rows` | A buffer's number of rows. A buffer holds up to 64 KiB. |
| `format` | Left out, `R8G8B8A8_UNORM` for a texture and `R32G32B32A32_FLOAT` for a buffer. |
| `hlsl`, `runs`, `threads`, `into` | All four are needed: the shader, the piece it runs before, its thread groups, and what it writes. |
| `again` | How often it runs. |
| `when` | Runs only while this is true. |
| `inputs` | As in a material, at `cs-t` registers. A buffer of the game goes at a `cs-cb` register. |
| `params` | No effect yet. A pass whose shader reads `t120` does not run. |
| `unknown` | What an import could not read. A pass that reads it does not run. |

A pass also does not run if nothing reads what it writes.

## Pieces: `[piece.<name>]`

A piece is one object in Blender, by its name there. A piece you do not mention is always drawn.

```toml
[piece."*"]
when = 'Outfit is not Swim'

[piece."skirt/Frills"]
opacity = { density = 0.5, mask = true }
```

| Key | What it does |
| :--- | :--- |
| `when` | Drawn only while this is true. A switch that shows the piece must agree too. |
| `material` | The material it wears. |
| `cut` | `true`, `false` or a condition. Cuts holes where the part's `fx` mask is clear or dark. |
| `opacity` | How see-through it is: 0 to 1, or a table of `density`, `mask`, `edge`, `top`, `bottom`, `from`, `to`, `wet` and `by` ([how](SEE-THROUGH.md)). The player gets an **Opacity** slider. |
| `name` | Its name on screen. |
| `outline` | `0` takes the game's outline off. `1` brings it back on a piece that its shader cuts into holes. |
| `shadow` | `false` stops it casting a shadow. |

`[piece."*"]` means every piece and `[piece."3/*"]` every piece of part 3. If several lines fit one piece, the most
exact wins: `3/Name`, then `Name`, then `3/*`, then `*`. For `when`, all of them must be true.

## Hide the game's parts: `[remove.<key>]`

The game's parts under your own are hidden for you. Use this to hide another one.

```toml
[remove.6]

[remove.hair_accessory]
mesh     = "hair_accessory"
replaces = [0]

[remove.shadow]
underlayer = "skirt shadow"

[mesh.shadow]
when = 'Skirt is Short'
```

`[remove.6]` hides part 6. With a name instead of a number, add:

| Key | What it does |
| :--- | :--- |
| `replaces` | The part or parts to hide. |
| `mesh` | Their mesh, if it is not the one the mod draws. |
| `underlayer` | Instead of the other two: a mesh the game wears under an outfit, by its exact name in **Mix**. |

To hide it only some of the time, add a `[mesh]` table with the same key and a `when`.

`[adjust.<key>]` has no effect in game yet.

## Meshes: `[mesh.<key>]`

Timbre writes these. `main` is the mod's own model, built from `model.glb`.

| Key | What it does |
| :--- | :--- |
| `when` | Drawn only while this is true. |
| `scale` | The size of the whole mesh. |
| `model` | Its `.glb` file. Saving that in Blender rebuilds the mod. |
| `folder` | The mod folder it came from. |

## The card: `[card]`

The card puts the mod's controls under your own headings ([how](LAY-OUT-CONTROLS.md)).

```toml
[card]
colour  = "#7a2e3a"
picture = "pictures/card.png"

[[card.section]]
title    = "Outfit"
controls = ["Top", "Skirt", "Night out"]
as       = "pictures"

[option.Top]
Wine.hint    = "Silk"
Wine.picture = "pictures/wine.png"
```

| Key | What it does |
| :--- | :--- |
| `colour`, `picture` | The band with the mod's name in the overlay: its colour, and a picture at its right. |
| `title` | The section's heading. |
| `controls` | The switches, sliders and looks in it, by the names in their brackets. |
| `as` | How the overlay draws them: `"list"`, `"chips"` or `"pictures"`. Left out, it is a list, or pictures where Overtone drew some. |
| `hint` | On a choice, look or slider: a line about it. |
| `picture` | On a choice or look: its picture, a PNG, JPEG or DDS in the mod's folder. |

## Sliders: `[slider.<name>]`

```toml
[slider.Chest]
range  = [-0.2, 1.0]
key    = "Up"
back   = "Down"
rate   = 0.6
drives = [{ shapekey = "Chest" }]

[slider.Size]
drives = [{ mesh_scale = true }]
```

| Key | What it does |
| :--- | :--- |
| `drives` | What it moves, or a list: a `shapekey`, the size of the mesh with `mesh_scale`, or a stocking with `pull` ([how](WRITE-A-DESCRIPTION.md#let-a-stocking-be-rolled-down)). |
| `range` | The lowest and highest value. Left out, 0 to 1, or 0.1 to 5 for `mesh_scale`. |
| `default` | Where it starts. Left out, 0, or 1 for `mesh_scale`. |
| `key`, `back` | Hold to move it up and down. Of a list, only the first key works. |
| `rate` | How far it moves in a second. Left out, the whole range. |
| `stops` | Values that a press steps through, instead of holding the key. |
| `name`, `hint` | Its name on screen, and a line about it. |

A slider that moves nothing is skipped, unless a finish uses it.

## Expressions: `[expression.<name>]`

An expression is a face the player can put on while the mod is worn ([how](FACES.md#wear-an-expression-a-mod-ships)).

```toml
[expression.Smirk]
keys  = { M_Smile_L = 0.8, B_Up_Add_L = 0.4 }
takes = 0.3

[expression.Playful]
keys   = { B_Happy = 0.6 }
varies = [{ to = "Smirk", every = [6, 14], hold = 0.5 }]

[expression.Peek]
steps = [{ keys = { T_Out = 0.4 }, takes = 0.3, hold = 0.5 }, { to = "Smirk" }]
ends  = "turn"
```

| Key | What it does |
| :--- | :--- |
| `keys` | The face's shape keys and their weights, from 0. 1 is the game's full shape. Above 1 the face may tear. |
| `takes` | Seconds to ease into it. Left out, 0.2. |
| `varies` | Now and then the face changes to the expression in `to` and back. `every` is the shortest and longest wait in seconds. `hold` is how long it stays, 0.3 if left out. |
| `steps` | Faces played one after another. Each has `keys` or a `to`, and can have `takes` and `hold`. |
| `ends` | After the last step: `stop` (the default) stays there, `loop` starts again, `turn` plays back and forth. |

- `keys` takes the game's names, as Timbre's **Expressions** page lists them, or [your own shape
  keys](WRITE-A-DESCRIPTION.md#give-the-character-an-expression).
- The tongue is `T_Out`. `T_Up`, `T_Down`, `T_Left` and `T_Right` curl it, and `T_Lip` rests it on the lip.
- An expression has `varies` or `steps`, not both.
- `to` finds an expression of yours first, then one of the game's, never one with `varies`, nor in `steps` one with
  `steps`.

## Finishes: `[finish.<name>]`

A finish adds oil, chrome or another shine. Timbre can write it for you ([how](FINISHES.md)).

```toml
[finish.oil]
like     = "oil"
on       = ["Body/*", "Legs"]
where    = "skin"
strength = 0.8
when     = 'Wet is on'

[finish.pearly]
shine   = { gloss = 0.7, metal = 0.1, colour = "#f4eee8", coat = { gloss = 0.95 } }
sparkle = { points = 4, length = 6 }

[finish.rain]
like      = "wet"
normalmap = { file = "Textures/Drops.dds", tile = 8 }
drops     = { size = 0.01, streak = 6, speed = 0.6, direction = 20 }
rim       = { colour = "#a0c8ff", width = 0.4 }
```

Every finish needs `like`, `shine` or both. With `like`, the other keys change only what they name.

| Key | What it does | Left out |
| :--- | :--- | :--- |
| `like` | Starts from a shipped finish: `oil`, `wet`, `sweat`, `chrome`, `pearl`, `satin`, `latex`, `glitter`, `gem` or `glass` | |
| `shine` | A matcap or cube map of yours, or a table of `gloss`, `metal`, `colour` and a `coat` with its own `gloss` and `colour` | |
| `on` | The parts and pieces it covers, named as in `show` | All |
| `where` | `skin`, `clothes` (not hair), `metal` or `everywhere` | `everywhere` |
| `when` | Shown only while this is true | Always |
| `mask` | A texture whose red says how much of the finish each spot gets. Or a table: `{ "Textures/Face.dds" = "Finishes/Face.dds" }` gives each `diffuse` its own mask, and `false` there means no finish | None |
| `strength` | How strong it is, or a slider's name | 1 |
| `colour` | A tint | White |
| `blend` | `add`, `screen`, `multiply` or `over` | `add` |
| `crisp` | The edge of the highlight, 0 soft to 1 hard | 1 |
| `fresnel` | How much shines head on, 0 to 1. The edges always shine fully | The surface's own |
| `darken` | Makes the part darker and deeper, 0 to 1 | 0 |
| `bloom` | How much the highlight glows | 0 |
| `mirror` | How much of the scene it mirrors, 0 to 1, or a slider's name | 0 |
| `glare` | On a see-through piece, how much the highlight hides what is behind, 0 to 1 | 0 |
| `rim` | Light along the edges: `colour`, `width` | White, 0.3 |
| `normalmap` | Bumps of its own: `file`, and `tile` to repeat it | `tile` 1 |
| `sparkle` | Glints: `colour`, `size`, `density`, `points` (0, 4, 6 or 8), `length`, and `mask` for one colour channel of the finish's mask | White, 0.004, 0.3, 0, 8 |
| `drops` | Drops: `size`, `density`, `streak`, `speed`, `direction`, `vary` | 0.02, 0.3, 1, `flow`, `down`, 0 |
| `rivulets` | Thin streams: `width`, `density`, `speed` | 0.004, 0.3, as `drops` |
| `patches` | A drying film: `size`, `cover` | 0.1, 0.5 |
| `flow` | How fast bumps, patches and drops run down | 0 |

Sizes are in metres on the body. What each part of
`drops` does is in [rain and drops](FINISHES.md#for-authors-rain-and-drops).

- A finish on a part that does not exist is skipped.
- A part can have up to eight finishes.
- On a part with no UVs, a finish with a mask is not drawn, and any other loses its `normalmap`.
- Layers get no finish.

## Tears: `[tear.<name>]`

A tear opens a hole and ladders in a sheer piece ([how](SEE-THROUGH.md#tear-holes-and-ladders)).

```toml
[tear.Knee]
on   = ["Right tights", "Right foot tights"]
at   = [-0.074, 0.010, 0.438]
hole = 32
up   = 150
down = 90
when = 'Ladders is Torn'
```

| Key | What it does | Left out |
| :--- | :--- | :--- |
| `on` | The pieces it opens | Needed |
| `at` | Where it breaks, in metres, as in Blender | Scattered |
| `count` | How many to scatter, 1 to 64, without `at` | 1 |
| `seed` | Another shape and scatter | 0 |
| `hole` | The hole's width | 0 |
| `up`, `down` | How far the longest ladders run | 0 |
| `width` | All its ladders' width | `hole`, or 6 |
| `rungs` | Its threads' spacing. 0 for none | 1.6 |
| `when` | Shown only while true, never naming `Figure` | Always |

Each needs `hole`, `up` or `down`. Sizes in mm.

## Bones: `[bones.<name>]`

```toml
[bones.Body]
bones = ["chest", "hips", "thigh"]
like  = "soft"
```

| Key | What it does | Left out |
| :--- | :--- | :--- |
| `bones` | `chest`, `hips` (glutes), `upper glute`, `lower glute`, `thigh` or any [bone](BONES.md). Add `.L` or `.R` for one side | Needed |
| `like` | `soft` swings wide and slow, `firm` short and quick | Needed |
| `swing_solver` | `directional` resists lengthwise motion and softens hard stops | `classic` |
| `swing`, `settle` | Seconds a swing, 0.05 to 2; to rest, 0.05 to 10 | By `like` |
| `limit` | The most it turns, 1 to 45° | By `like` |
| `when` | A [condition](#conditions), not `Figure` | Always |

Save with Timbre open to add missing pairs. Known chest pairs stay.
32 bones per mesh. While flesh swings, sliders pull no stockings.

```toml
# Replace hips for a quicker return above and a slower one below.
# Keeping hips splits both sides. Each half uses hips unless its own settings are active.
# Use hips alone again for one spring per side.
[bones.Upper]
bones = ["upper glute"]
like = "firm"

[bones.Lower]
bones = ["lower glute"]
like = "soft"
limit = 10
```

## Next

- [Edit a mod in Blender](EDIT-IN-BLENDER.md): the pieces a description names.
- [When a mod does not draw right](TROUBLESHOOT.md#a-change-to-a-description-does-not-show).
