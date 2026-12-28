---
kind: how-to
summary: "Change a mod by hand: its switches, textures, outfits, sliders and expressions."
---

# Write a description

Every mod has a settings file, `overtone.mod.toml`. It says what each switch shows and what each part wears. Timbre
writes it when you import or dump a mod. Edit it to add things an import can't, such as a third hairstyle or a key for
a whole outfit.

If you know WWMI's ini files:

- You use names, not hashes. Pieces have the names you gave them in Blender.
- A switch is one short table. There are no `if` blocks.
- Timbre marks mistakes as you type.
- You don't reload. A saved change shows in game a moment later.

## Before you start

- You need a mod in your library that Timbre imported ([Add your mods](ADD-MODS.md)) or dumped ([How to create a
  mod](CREATE-A-MOD.md)).
- Start the game and wear the mod, so you see each change.

## Your first change

Give a switch another key.

1. In Timbre, open the mod's page and go to its **Inside** tab. You see its switches.
2. Click a switch. The file opens at that switch, with a line such as `key = "5"`.
3. Change `"5"` to `"Alt+5"`.
4. Press **Ctrl+S**. If you made a mistake, Timbre underlines it.
5. In game, press **Alt+5**. The switch changes. **5** alone does nothing now.

## How it works

- **A piece is one object in Blender.** You use its name from there. A piece you don't mention is always drawn.
- **A part is a section of the character.** The game draws it, and it has a number, such as `Part 3` in Blender.
- **A switch has choices.** Each choice lists the pieces it shows and the textures it puts on.
- **A condition joins switches.** Use one when something depends on two of them.

## Give a piece several looks

List the choices in order. Here **/** goes from short to long to braid, and **Alt+/** goes back.

```toml
[option.Hair]
name       = "Hairstyle"
choices    = ["Short", "Long", "Braid"]
default    = "Long"
key        = "/"
back       = "Alt+/"
Short.show = ["HairShort"]
Long.show  = ["HairLong"]
Braid.show = ["HairBraid", "Ribbon"]
```

- `Ribbon` shows only with the braid.
- `default` is where it starts. `name` is what players see.
- Set `wrap` to `false` to stop at the last choice.

For a simple on-off switch, leave `choices` out and write `on.show`. Set `default` to `off` to start it off.

## Change textures with two switches

`wear` changes a texture while a choice is on. If a texture depends on two switches, add a rule.

Here `Dye` makes the jacket gold. With the hood up, the gold jacket needs another file.

```toml
[option.Dye]
choices           = ["Plain", "Gold"]
key               = "8"
Gold.wear.3       = { diffuse = "Textures/Jacket_Gold_D.dds" }
Gold.wear.Buttons = { diffuse = "Textures/Buttons_Gold_D.dds" }

[option.Hood]
key     = "7"
on.show = ["Hood"]

[[rule]]
when   = 'Dye is Gold and Hood'
wear.3 = { diffuse = "Textures/Jacket_Gold_Hood_D.dds" }
```

- `wear.3` changes all of part 3. `wear.Buttons` changes only that piece.
- The rule wins over `Gold.wear.3`, because it asks for more.
- Don't let two switches set the same texture of the same part. If both can be on at once, the file is refused. Let one
  switch set it and write a rule for each mix ([Which texture wins](DESCRIPTION.md#which-texture-wins)).

## Show a piece only when two switches agree

Give the condition a name, then use it on the piece. Here the tattoo shows only with no socks and a short skirt.

```toml
[when]
bare_legs = 'not Socks and Skirt is Short'

[piece.Tattoo]
when = 'bare_legs'
```

`[piece."*"]` does this for every piece, and `[piece."3/*"]` for every piece of part 3. More you can write is in
[Conditions](DESCRIPTION.md#conditions).

## Put on a whole outfit with one key

A look sets several switches at once. The switches you don't name stay as they are.

```toml
[look.Beach]
key   = "F5"
Top   = "Bikini"
Shoes = false
Hair  = "Braid"

[look.Weather]
key   = "F6"
steps = [{ Top = "Coat", Shoes = true }, { Top = "Bikini" }]
```

**F5** puts on the beach look. **F6** puts on the coat and shoes, and the next press puts on the bikini. Players also
find looks in the overlay's **Outfit**.

## Hide one of the game's parts

Overtone already hides the parts your pieces replace. To hide another one, write its number:

```toml
[remove.6]
```

The game also wears some meshes under an outfit, such as a skirt's shadow. Hide one by the name **Mix** shows for it.
Here it is hidden only while the skirt is short:

```toml
[remove.shadow]
underlayer = "skirt shadow"

[mesh.shadow]
when = 'Skirt is Short'
```

## Make a body-shape slider move smoothly

An imported mod that changes the body's shape already has a slider. Give it keys to hold:

```toml
[slider.Chest]
range  = [0.0, 1.0]
key    = "Up"
back   = "Down"
rate   = 0.5
drives = [{ shapekey = "Chest" }]
```

- `shapekey` is the shape key's name in Blender. You can [add one](CREATE-A-MOD.md#4-add-a-shape-key).
- `rate` is how far it moves in a second.
- To move it in steps, write `stops = [0.0, 0.5, 1.0]` instead of `rate`.

## Let a stocking be rolled down

A stocking, sock, glove or sleeve can roll along the leg or arm with a slider.

1. In Timbre, open the mod and press **Model**.
2. Click the stocking on the model, or click its name under **Parts**.
3. Press **Make it pullable**. A slider for it appears in the **Card** tab, under **More**. If both legs are one piece,
   you get one for each side.
4. Drag the slider. The stocking rolls down on the model, and in game when you let go.

If you can't press the button, Timbre says why:

| Timbre says | What to do |
| :--- | :--- |
| `Can't be pulled: it crosses no knee, ankle, elbow or wrist` | Nothing. It is too short to roll. |
| `Can't be pulled: it doesn't go all the way round the limb` | Close the gap in Blender. |
| `Can't be pulled: its left and right are one surface` | Split the legs into two pieces in Blender. |
| `Can't be pulled: it has no opening at its far end` | Nothing. It is closed there, like a glove with fingers. |
| `Can't be pulled: nothing is under it, so a hole would show` | Add the skin under it in Blender. |
| `Can't be pulled: its mesh has no room for more bones` | Make fewer pieces of the mod pullable. |
| `Can't be pulled: its mesh can't be cut as it stands` | [Report it](TROUBLESHOOT.md#reporting-a-problem) with the mod. |
| Nothing, and there is no button | It is not worn on an arm or leg, or it has a slider already. |

You can also write it by hand:

```toml
[slider.left_stocking]
name   = "Left stocking"
key    = "Alt+Down"
back   = "Alt+Up"
drives = [{ pull = "Stocking.L" }]
```

| Key | What it does |
| :--- | :--- |
| `pull` | The piece. Use a list if one stocking is several pieces, such as `["Leg.L", "Foot.L"]`. |
| `side` | `"left"` or `"right"`, if one piece is on both limbs. Give each side its own slider. |
| `from` | `"end"` rolls it from the far end, like a sleeve from its cuff. |

## Give the character an expression

Use the face's shape keys. Timbre's **Expressions** page lists their names under **Shape keys**. Write the character's
`object` at the top of the file, or the mod offers no expressions.

```toml
[expression.Wink]
keys  = { E_Close_L = 1.0, M_Smile_L = 0.5 }
takes = 0.2

[expression.Cheeky]
keys   = { B_Happy = 0.4 }
varies = [{ to = "Wink", every = [8, 20], hold = 0.4 }]

[expression.Chew]
steps = [{ keys = { A = 0.3 }, takes = 0.25 }, { keys = { M_Nutcracker = 0.4 }, takes = 0.25 }]
ends  = "loop"
```

- `Wink` eases in over 0.2 seconds and stays.
- `Cheeky` is a happy face that winks every 8 to 20 seconds.
- `Chew` plays its steps over and over.

You can use a shape key you made. Start its name with `B_` for brows, `E_` for eyes, `Pupil_` for gaze or `M_` for
mouth: `M_Blush`, not `Blush`. If Timbre shows **Check this.** on the line, a name is wrong and the expression is not
offered.

## Add a wet or oil layer

For a plain shine you need no shader: [give the part a finish](FINISHES.md). To use a shader of your own, draw it over
the part with a layer. Here it shows while the `Oil` switch is on.

```toml
[material.sheen]
over        = "own"
hlsl        = { pixel = "Shaders/Oil.hlsl" }
blend       = "alpha"
depth_write = false
depth       = "equal"

[layer.Oil]
on       = "Body"
material = "sheen"
when     = 'Oil'
```

Timbre compiles the shader on Windows. Until then nothing is drawn, and the log says why. How to write one is in [Draw
with your own shader](SHADERS.md).

The game draws a part several times a frame. To put the layer only on the draws that use a certain effect texture, add
`Draw has` and the texture's [role](DESCRIPTION.md#roles). The file also needs the character's `object` at the top.

```toml
[layer.Oil]
on       = "Body"
material = "sheen"
when     = 'Oil and Draw has glowmask'
```

## Take the outline off a piece

The game draws a dark line round the character. On lace or thin cloth it can show as dark edges. Take it off:

```toml
[piece."Lace bra"]
outline = 0
```

You can also write it on a part, or on a choice, as in `Lace.outline = 0`. The choice wins over the piece, and the
piece over the part.

A piece that its shader cuts into holes has no outline to begin with. Write `outline = 1` to bring it back.

## Take the shadow off a piece

A doubled cloth layer or a glow can throw hard dark patches on the character. Stop it:

```toml
[piece."Coat back"]
shadow = false
```

This also works on a part and on a choice.

## Fix what an import wrote

| What you see | Fix |
| :--- | :--- |
| A switch has a name that says nothing | Right-click its row in **Inside** and pick **Rename a switch**, or add a `name` |
| Choices are called `0`, `1` and `2` | Add `names`: `{ 0 = "Short" }` |
| Names are in another language | [Translate them](TRANSLATE-NAMES.md) |
| A slider moves too fast or too slow | Change its `rate` |
| An update changed something you changed too | Pick **Yours** or **Update** under **Changed by you and the update**, then press **Apply** |

## What you can't do yet

- **Add a part.** You can use only the parts the game has.
- **Make the outline thinner or thicker.** It is on or off.
- **Choose the order pieces are drawn in.** It comes from the model.
- **Roll up a skirt or a top.** Only pieces around an arm or a leg roll.
- **Make a slider for your own shader.** A shader can read switches, not sliders.
- **Give a slider two keys for one direction.** Only the first one works.

## Next

- [Description reference](DESCRIPTION.md): every key and value.
- [Lay out a mod's controls](LAY-OUT-CONTROLS.md): headings, order and pictures for your switches.
- [Make a piece see-through](SEE-THROUGH.md): fade a piece, or make sheer cloth.
- [When a mod does not draw right](TROUBLESHOOT.md#a-change-to-a-description-does-not-show): a change that does not
  show.
