---
kind: how-to
summary: Turn on a mod's water, oil or snow effect, then write a shader of your own in HLSL.
---

# Draw with your own shader

Some mods draw an effect of their own: water running over skin, an oil sheen, falling snow. A small program called a
shader draws it.

- **To use an effect, you need no code.** Read the first three sections.
- **To write one, you need HLSL.** Start at [Your first shader](#your-first-shader).

## Before you start

- Use Timbre on Windows. On Linux or a Mac, it can't prepare shaders.
- Open **Settings → Play → Add-ons**. **Shader compiler** should say **Ready**. If it doesn't, press **Download**.
- Have the mod in your library and see that it draws in game ([Add your mods](ADD-MODS.md)).

## Turn on a mod's effect

1. Start the game with mods ([Play with mods](PLAY.md)).
2. Press the key the mod's author gave the effect. You can also press **Home** and turn its switch on in **Outfit**.

The effect shows on the character a moment later.

## When an effect does not show

First close the game, then close and open Timbre, and start the game again. Timbre prepares shaders when it opens,
and only while the game is closed.

If that does not help, search the log for the shader's file name ([Where to look](TROUBLESHOOT.md#where-to-look)):

| What you see | What to do |
| :--- | :--- |
| `is not compiled yet` | Check that **Shader compiler** says **Ready**, then open Timbre again with the game closed |
| `did not compile:` and an error | Send the error to the mod's author |
| `of its draws are left out, as they draw on bones a pass of its own builds` | Nothing. Overtone can't follow how this mod moves those pieces yet. |
| In Timbre's **Model**, `Not drawn here: its shader is made for another of the game's shaders` | Tell the mod's author |

## Your first shader

This lays a red tint over one part. It takes about a minute.

1. In Timbre, open the mod's **Model** and note a part's number, such as `Part 3`.
2. In the mod's folder, make `Shaders/Tint.hlsl`:

   ```hlsl
   float4 main(float4 pos : SV_Position) : SV_Target0
   {
       return float4(0.25, 0.0, 0.0, 0.0);
   }
   ```

3. Open the mod's **Inside** and click a row. Its description, `overtone.mod.toml`, opens beside it.
4. Add this at the end, with your part's number:

   ```toml
   [material.tint]
   over  = "own"
   hlsl  = { pixel = "Shaders/Tint.hlsl" }
   blend = "add"
   depth = "equal"
   write = "rgb"

   [layer.Tint]
   on       = "3"
   material = "tint"
   ```

5. Press **Save (Ctrl+S)**.
6. Close the game, then close and open Timbre. It compiles the shader.
7. Start the game. The part is redder.

Repeat steps 6 and 7 each time you edit an `.hlsl` file.

If the file names the part, as in `[part.skirt]`, write that name in `on` instead of the number.

## How your shader runs

- **It compiles like a 3DMigoto shader.** The entry point is `main`. `VERTEX_SHADER`, `GEOMETRY_SHADER` or
  `PIXEL_SHADER` is 1 for its stage. The shader model is 6.0.
- **A stage you leave out is the game's.** With a pixel shader alone, you read what the game's vertex shader writes.
  The first UV is `TEXCOORD0`, and the normal in world space is `TEXCOORD11`.
- **One file can hold both stages.** Write `hlsl = "Shaders/Water.hlsl"`, and put each stage under
  `#if VERTEX_SHADER` or `#if PIXEL_SHADER`.
- **It can include other files.** They must be inside the mod's folder, or in the folder that holds all its versions.

A register reads the first of these that has it:

1. What the material's `inputs` names there.
2. Your numbers and switches, at `t120`.
3. In a pixel shader, the part's own texture.
4. What the game bound there, if its shader reads it.
5. Zeros.

## Lay an effect over a part

A *layer* draws a *material* on top of a part or piece, as in [Your first shader](#your-first-shader). The material
says how it mixes in:

| Key | For an effect on the surface |
| :--- | :--- |
| `over` | `"own"`, to use the textures of what it covers |
| `blend` | `"add"` for light, `"alpha"` to cover, `"multiply"` to darken |
| `depth` | `"equal"`, to draw only on the surface itself |
| `write` | `"rgb"`, to change only the colour |

To turn it on with a switch, give the layer a `when` with the switch's name, such as `'Oil'`. Without `when`, it always
draws.

A layer covers the whole part or piece. To draw it only where the game uses a texture, such as `glowmask`, add
`Draw has` to `when` ([Add a wet or oil layer](WRITE-A-DESCRIPTION.md#add-a-wet-or-oil-layer)).

## Use a switch, a number or the clock

`params` fills the values your shader reads from `t120`, named `x0` to `w255`:

```toml
[material.wet]
params = { x200 = "Wet", y200 = 0.5, x255 = { time = 1 }, y255 = { screen = "width" }, z255 = { screen = "height" } }
```

```hlsl
Texture1D<float4> IniParams : register(t120);

float4 main(float4 pos : SV_Position) : SV_Target0
{
    float  wet    = IniParams[200].x;  // the Wet switch: 0 off, 1 on
    float  amount = IniParams[200].y;  // the number
    float  time   = IniParams[255].x;  // seconds
    float2 size   = IniParams[255].yz; // the size the game draws at, in pixels
    float  wave   = 0.5 + 0.5 * sin(time + pos.y / size.y * 20);
    return float4(0, 0, wet * amount * wave, 0);
}
```

A switch with several choices gives the choice's place, counted from 0. In a switch that came from a WWMI mod, it
gives the value the mod used. A slider can't be read.

## Read a texture

Name what each register holds in the material's `inputs`:

```toml
[material.wet]
inputs.ps-t10  = "Textures/WetMask.dds"
inputs.ps-t12  = { worn = "diffuse" }
inputs.ps-t13  = { game = "matcap", part = 3 }
inputs.ps-cb13 = { game = "ps-cb4" }
```

| Write | The register holds |
| :--- | :--- |
| A path | A file in the mod's folder |
| `worn` | The part's own texture |
| `game` and a `part` | A texture of the game's, from that part of the character |
| `{ game = "ps-cb4" }` | A constant buffer of the game's |
| `false` | Nothing |

```hlsl
Texture2D<float4> WetMask : register(t10);
```

The names of textures are under [Roles](DESCRIPTION.md#roles).

### Read the part's own textures

The game puts a part's textures at different registers from part to part. `worn` puts the one you name where you want
it:

```toml
[material.wet]
over          = "own"
inputs.ps-t12 = { worn = "diffuse" }
```

`t12` now holds the part's colour texture, with your Paint on it. It works at `ps-t0` to `ps-t63`.

## Draw an effect with no mesh

Snow and sparks have no mesh. A layer with `vertices` draws points that your vertex shader places.

1. Save this as `Shaders/Square.hlsl`:

   ```hlsl
   #if VERTEX_SHADER
   void main(uint id : SV_VertexID, out float4 pos : SV_Position)
   {
       float2 corner = float2(id & 1, id >> 1);
       pos = float4(0.7 + corner * 0.2, 0.5, 1.0);
   }
   #endif
   #if PIXEL_SHADER
   float4 main(float4 pos : SV_Position) : SV_Target0
   {
       return float4(0.25, 0.2, 0.0, 0.0);
   }
   #endif
   ```

2. Add this to the description:

   ```toml
   [material.square]
   hlsl      = "Shaders/Square.hlsl"
   blend     = "add"
   depth     = "off"
   write     = "rgb"
   two_sided = true

   [layer.Square]
   on       = "3"
   material = "square"
   vertices = 4
   ```

3. Follow steps 5 to 7 of [Your first shader](#your-first-shader). A yellow square shows near the top right of the
   screen while part 3 is in view.

- **Place points by `SV_VertexID`.** The shader can't read the part's vertices. Use `SV_InstanceID` for copies.
- **Name a whole part in `on`.** A piece is refused.
- **Give the layer a material of its own.** Nothing else can wear it.

## Build on each triangle with a geometry shader

A geometry shader takes each triangle and writes new ones. This one keeps every other triangle of the red tint:

```hlsl
struct Corner { float4 pos : SV_Position; };

[maxvertexcount(3)]
void main(triangle Corner tri[3], uint id : SV_PrimitiveID, inout TriangleStream<Corner> kept)
{
    if (id % 2 == 0) {
        kept.Append(tri[0]);
        kept.Append(tri[1]);
        kept.Append(tri[2]);
    }
}
```

```toml
[material.mosaic]
over  = "own"
hlsl  = { geometry = "Shaders/Mosaic.hlsl", pixel = "Shaders/Tint.hlsl" }
blend = "add"
depth = "equal"
write = "rgb"

[layer.Mosaic]
on       = "3"
material = "mosaic"
```

It must take `triangle`, not points or lines. Name every buffer it reads in `inputs`, such as
`inputs.gs-cb0 = { game = "vs-cb1" }`.

## Replace a part's own shader

Give the piece the material, with no layer:

```toml
[material.glass]
over = "own"
hlsl = { pixel = "Shaders/Glass.hlsl" }

[piece.Visor]
material = "glass"
```

If your shader can't draw, the game's draws instead. To draw nothing instead, add `only`. The part then also casts no
shadow:

```toml
[material.glass]
over = "own"
hlsl = { pixel = "Shaders/Glass.hlsl", only = true }
```

## Draw a texture with your shader

A shader can make a texture, such as a coat dyed by a switch. Timbre draws it once for each choice, and the game uses
it like a file:

```toml
[render.Dyed]
replaces     = "Textures/Coat.dds"
hlsl         = "Shaders/Dye.hlsl"
inputs.ps-t0 = "Textures/Coat.dds"
params       = { x200 = "Red" }
```

```hlsl
Texture1D<float4> IniParams : register(t120);
Texture2D<float4> Coat      : register(t0);
#if VERTEX_SHADER
void main(uint id : SV_VertexID, out float4 pos : SV_Position)
{
    float2 corner = float2(id & 1, id >> 1);
    pos = float4(corner.x * 2 - 1, 1 - corner.y * 2, 0, 1);
}
#endif
#if PIXEL_SHADER
float4 main(float4 pos : SV_Position) : SV_Target0
{
    float4 coat = Coat.Load(int3(pos.xy, 0));
    return IniParams[200].x == 1 ? coat * float4(1, 0.4, 0.4, 1) : coat;
}
#endif
```

With the `Red` switch on, the coat is redder. The vertex shader above covers the whole texture, so you can copy it for
any texture you draw. Until Timbre has drawn the new texture, the game uses the old file.

Then follow steps 5 to 7 of [Your first shader](#your-first-shader), and again each time you edit the shader.

Every key is under [Renders](DESCRIPTION.md#renders-rendername).

## Draw several textures at once

One shader can draw up to 8 textures. Give each a size, and wear it by its name:

```toml
[texture.Skin]
size   = [4096, 4096]
format = "R8G8B8A8_UNORM_SRGB"

[texture.SkinNormal]
size = [4096, 4096]

[render.Assemble]
into         = ["Skin", "SkinNormal"]
hlsl         = "Shaders/Assemble.hlsl"
inputs.ps-t0 = "Textures/Base.dds"
inputs.ps-t1 = [{ when = 'Tattoo is 1', value = "Textures/Tattoo.dds" }]
inputs.ps-t2 = "Textures/BaseNormal.dds"

[part.0]
diffuse   = "Skin"
normalmap = "SkinNormal"
```

Write the first texture to `SV_Target0` and the second to `SV_Target1`. The game draws them again only when a switch
they use changes. Timbre's **Model** does not show them.

A name with no `.` or `/` in it is one of your textures. With one, it is a file.

## Read pieces drawn into a picture

Some effects need to see other pieces, such as lace under a stocking. Draw those pieces into a picture and read it
like a texture:

```toml
[render.LaceBehind]
draws = ["Lace", "Lace trim"]
size  = "game"
clear = "transparent"

[material.Stocking]
hlsl           = { pixel = "Shaders/Stocking.hlsl" }
inputs.ps-t118 = "LaceBehind"
```

```hlsl
Texture2D<float4> LaceBehind : register(t118);

float4 main(float4 pos : SV_Position) : SV_Target0
{
    return LaceBehind.Load(int3(pos.xy, 0)); // the lace behind this pixel
}
```

The pieces in `draws` no longer show on screen by themselves. They must all be in one part, and each needs a material
with a shader.

## Compute a texture before a piece draws

A compute shader can write a texture just before a piece draws, such as skin blended where an arm meets the body:

```toml
[texture.JoinedSkin]
size   = [1024, 1024]
format = "R16G16B16A16_FLOAT"

[pass.ArmJoin]
hlsl         = "Shaders/ArmJoin.hlsl"
runs         = "before Body"
again        = "on change"
threads      = { groups = [128, 128, 1] }
into         = ["JoinedSkin"]
inputs.cs-t1 = "Textures/Feather.dds"

[material.Skin]
inputs.ps-t3 = "JoinedSkin"

[piece.Body]
material = "Skin"
```

```hlsl
Texture2D<float4>   Feather    : register(t1);
RWTexture2D<float4> JoinedSkin : register(u0);

[numthreads(8, 8, 1)]
void main(uint3 id : SV_DispatchThreadID)
{
    JoinedSkin[id.xy] = Feather[id.xy];
}
```

The textures in `into` go to `u0`, `u1` and on, in order. `again` says how often it runs:

| `again` | It runs |
| :--- | :--- |
| `"every draw"` | Each time the part draws. This is the default. |
| `"once per model"` | Once a frame for each character |
| `"on change"` | Only when something it reads changes |

Every key is under [Passes](DESCRIPTION.md#passes-passname-texturename-and-buffername).

## Change the game's numbers before a piece draws

A compute shader can also change the numbers the game gives a piece's shader, such as a material's colours:

```toml
[buffer.Masked]
rows = 256

[pass.Mask]
hlsl          = "Shaders/Mask.hlsl"
runs          = "before Coat"
threads       = { groups = [4, 1, 1] }
into          = ["Masked"]
inputs.cs-cb0 = { game = "ps-cb4" }

[material.Hem]
inputs.ps-cb4 = "Masked"

[piece.Coat]
material = "Hem"
```

```hlsl
cbuffer Native : register(b0) { float4 native[256]; };
RWBuffer<float4> Masked : register(u0);

[numthreads(64, 1, 1)]
void main(uint3 id : SV_DispatchThreadID)
{
    Masked[id.x] = native[id.x] * float4(1, 0.5, 0.5, 1);
}
```

It works only for a pixel shader's constant buffer. Leave `again` out, as the pass must run at every draw.

## When your own shader does not draw

**Inside** marks a line it can't use. For the rest, search the log for the shader's file name:

| What you see | What to do |
| :--- | :--- |
| **Inside** marks the layer's `on` | It names nothing, or two pieces. Add the part: `"3/Skin"`. |
| `its vertex shader reads the part's streams` | A layer with `vertices` may read only `SV_VertexID` and `SV_InstanceID` |
| `a constant buffer its statement binds nothing at` | Name that buffer in `inputs` |
| `a buffer or a multisampled texture read where nothing is bound` | Name that register in `inputs` |
| A register its import could not state | Name it in `inputs` and take it out of the material's `unknown` |
| ``pass `Name` is not run:`` and a reason | Most often, no material reads what the pass writes |
| In **Model**, `In the part's own shader: its shader is made for another of the game's shaders` | Your shader reads a game buffer that the game's shader for this part doesn't have |

## What you can't do yet

- **Cover part of a piece.** A layer covers all of it. Use a mask in your shader.
- **Change the game's own shader.** A mod's `[ShaderRegex]` section is left out.
- **Draw shadows or outlines with your shader.** It draws only the colour.
- **Draw a texture from the clock, a slider or the game's textures.** A `[render]` reads only files, your own textures
  and switches.
- **Use `params` or a picture of pieces in a compute shader.** Its pass is not run.
- **See a compute shader's work in Timbre's Model.** Look in game.
- **Use a hull or domain shader.**
- **Use a geometry shader with ray tracing on.** Its layer is left out.
- **Draw pieces of two parts into one picture.** Only the first part's are drawn.

## Next

- [Write a description](WRITE-A-DESCRIPTION.md): switches, conditions and layers.
- [Description reference](DESCRIPTION.md#materials-materialname): every key a material takes.
- [When a mod does not draw right](TROUBLESHOOT.md).
