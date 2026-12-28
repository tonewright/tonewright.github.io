---
kind: how-to
summary: "Paint on a character in Timbre: tattoos, freckles, recolours and repairs."
---

# Paint a mod's textures

Paint straight on the character, and the game shows it a moment later.

- **Your work goes in layers.** The mod's own textures are never changed.
- **A stroke crosses seams.** It is also the same size everywhere on the body.
- **There is nothing to export.** Paint saves by itself.

## Before you start

- Have the mod in your library ([Add your mods](ADD-MODS.md)).
- To see your work in game as you paint, start the game with Overtone
  ([See your changes in game](PLAY.md#see-your-changes-in-game)).

## Your first stroke

Put freckles on a character's shoulder. It takes about a minute.

1. In Timbre, open a mod and press **Model**.
2. Press **P**. Paint opens, with its tools on the left and its layers on the right.
3. Above the layers, pick the part with bare skin. A mod with one painted part shows no menu.
4. Press **B** for the brush.
5. In the bar at the top, open the brush list, which reads **Custom**, and pick **Freckles**.
6. Press **I**, then click the skin on the flat texture in the corner. The brush takes that colour.
7. Click the colour at the foot of the tools and make it a little darker.
8. Press **B** again and drag across the shoulder. A layer called `Brush 1` appears on the right.
9. Wait for **Saved** at the top. The freckles are in the game.

Press **Ctrl+Z** to take them back.

## Pick what you paint on

The switch above the layers picks the texture:

| Texture | What it holds |
| :--- | :--- |
| **Diffuse** | The colours you see |
| **Normal map** | Small bumps and creases, such as stitching |
| **Light map** | How the surface takes light and shadow |
| **ID map** | What each spot is made of, such as skin, cloth or metal |
| **Highlight** | The shine on hair |

You can paint on the model or on the flat texture. Press **Tab** to swap them, or press **Side by side** under the
picture to see both.

Some tools work only on the flat texture: **Pick a colour**, **Area** and **Lasso**. On the model, dragging with them
turns the view.

Hold **\\** to see the mod's own texture without your layers.

## Add a tattoo or a logo

1. Press **V**, then **On the model**.
2. Choose a PNG with a transparent background. It lands on the part in view.
3. Drag it into place. Drag a corner to resize it.
4. Set **Size**, **Turn** and **Mirror** in the bar.
5. To raise it like a scar or stitching, set **Relief from** to **Normal map** or **Height**.
6. Press **Done** in the bar.

## Change a colour

1. Press **A**, then **Recolour**. A new layer appears.
2. Press the eyedropper in the bar, then click the colour to change on the flat texture.
3. Set **To** to the new colour. The texture changes at once.
4. Raise **Range** to catch more shades.

If the edges look hard, double-click the layer and raise **Softness**.

**A** has three more choices:

| Pick | To change |
| :--- | :--- |
| **Adjust** | **Hue**, **Saturation** and **Brightness** |
| **Curves** | **Shadows**, **Midtones** and **Highlights** |
| **Gradient map** | Dark and light shades into two colours you pick |

## Change only one area

1. Double-click a layer. Its settings open.
2. Under **Limit to**, pick **Area** or **Lasso**.
3. On the flat texture, click the area, or draw around the spot. The layer now shows only there.

Press **Add an area** to add more areas.

## Remove a mark or a logo

| To remove | Do this |
| :--- | :--- |
| A spot or scar | Press **J**, **Alt**+click clean skin nearby, then paint over the mark |
| A logo or pattern | Press **G** and paint over it. It is filled from around it, on every texture. |
| Something another spot can cover | Press **S**, **Alt**+click the spot to copy, then paint |

**Heal** and **Clone** change only the texture you see. If a bump is left behind, switch to **Normal map** and go
over the spot again.

## Paint with the brush

1. Press **B** and pick a brush from the list in the bar: **Soft round**, **Hard round**, **Airbrush**, **Pencil**,
   **Freckles** or **Fine hair**.
2. Click the colour at the foot of the tools and pick yours.
3. To paint both sides of the body at once, turn on **Both sides**. It works only on the model.
4. Paint.

- **Fine hair lays single hairs.** They are raised on the normal map too.
- **A pen can follow your pressure.** Open **More** and turn on **Pressure sizes** or **Pressure fades**.
- **You can keep your own brush.** Open the brush list, press **Keep this brush**, type a name and press **Enter**.
- **Some textures take values, not colours.** On a **Light map** or an **ID map**, set the value at the foot of the
  tools before you paint.

## Work with layers

- **Tools make layers for you.** A stroke goes into the chosen layer if the same tool made it on this texture.
  Otherwise it starts a new layer.
- **You can also add one by hand.** Press **Add** and pick **Paint layer**, **Image on the sheet**, **Decal on the
  model** or **Adjustment**.
- **The eye hides a layer.** Hide them all to see the mod as it was.
- **A double-click opens its settings.** There you can set **Opacity** and **Limit to**, or use **Rename**,
  **Duplicate** and **Delete**.

## Know when it is saved

| The top bar says | It means |
| :--- | :--- |
| **Saving** | Paint is writing your change |
| **Finishing** | The game can show it already. The finer version is on its way. |
| **Saved** | It is done |
| **Not saved** | Something went wrong. Point at it to read why. |

## Tools and keys

| Tool | Key | What it does |
| :--- | :--- | :--- |
| **Brush** | **B** | Paints |
| **Eraser** | **E** | Rubs out the chosen layer's paint |
| **Clone** | **S** | Copies another spot as it is |
| **Heal** | **J** | Copies another spot and blends it in |
| **Fill** | **G** | Fills what you paint over from around it |
| **Place a picture** | **V** | Puts a PNG on the model or the flat texture |
| **Adjust** | **A** | Adds a layer that changes colours |
| **Lasso** | **L** | Draws an outline to limit a layer to |
| **Area** | **W** | Picks whole areas, such as all the skin, to limit a layer to |
| **Pick a colour** | **I** | Takes a colour from the texture |

| To | Do |
| :--- | :--- |
| Open or leave Paint | **P** |
| Swap the model and the flat texture | **Tab** |
| Fit the flat texture to the window | **0** |
| See the mod's own texture | Hold **\\** |
| Turn the model | Drag with the right button |
| Move the view | Drag with the middle button |
| Zoom | Turn the wheel |
| Open the ring of brushes | Right-click without dragging |
| Undo | **Ctrl+Z** |
| Redo | **Ctrl+Shift+Z** |
| Stop a stroke | **Esc** |

On a Mac, use **⌘** for **Ctrl**.

## What you can't do yet

- **Paint the game's own parts.** Only parts with the mod's own textures are offered.
- **Undo after you close the part.** Your layers stay, but the list of steps does not.
- **Match skin tone, or move makeup to another character.**
- **Paint one arm alone where both share a spot.** Press **Overlaps** over the flat texture to see shared spots.

## Next

- [Put a finish on a mod](FINISHES.md): oil, wet skin, chrome and more.
- [Edit a mod in Blender](EDIT-IN-BLENDER.md): change the shape instead of the look.
- [When a mod does not draw right](TROUBLESHOOT.md).

## For bug reports: where things are

| What | Where in the mod's folder |
| :--- | :--- |
| Your layers | `.overtone/stacks/` |
| What the game draws | `.overtone/built/baked/`. Paint writes it again on each save, so never edit it. |
