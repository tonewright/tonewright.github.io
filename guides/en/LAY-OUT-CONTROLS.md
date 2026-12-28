---
kind: how-to
summary: Put a mod's switches, sliders and looks under your own headings, with pictures and hints.
---

# Lay out a mod's controls

Without a layout, the overlay lists a mod's looks, then its switches, then its sliders. With one:

- Controls stand in your order, under your headings.
- Players see a picture of each choice before they pick it.
- The **Card** tab on the mod's **Model** screen in Timbre shows the same layout.

## Before you start

- Open the mod's description, `overtone.mod.toml` ([Your first change](WRITE-A-DESCRIPTION.md#your-first-change)).

A *control* is a switch, a slider or a look. You use the name in its brackets: `[option.Top]` is `Top`.

## Your first section

1. Add this at the end of the file, with two of your own switches:

   ```toml
   [[card.section]]
   title    = "Outfit"
   controls = ["Top", "Skirt"]
   ```

2. Press **Ctrl+S**.
3. In game, wear the mod and open [the overlay](PLAY.md#the-overlay). The mod has two tabs: `Outfit` with your two
   switches, and **More** with the rest.

## Choose the order

Write one section for each tab. Switches, sliders and looks can be mixed.

```toml
[[card.section]]
title    = "Outfit"
controls = ["Party", "Top", "Skirt"]

[[card.section]]
title    = "Body"
controls = ["Chest", "Tan"]
```

- Use the name in the brackets, not the one in `name`.
- A control listed twice stands only in the first place.
- A control you don't list goes under **More**.
- A section with no `title` stands on the same tab as the one before it.
- A switch whose pieces are not on screen moves to the end, under **not on screen**.

## Show choices as chips or pictures

`as` says how the overlay draws a section:

| `as` | What players see |
| :--- | :--- |
| left out | A row for each control, or tiles where [Overtone drew the pictures](#let-overtone-draw-the-pictures) |
| `"list"` | A row for each control |
| `"chips"` | A button with the name of each choice. An on-off switch stays a row. |
| `"pictures"` | A tile with a picture of each choice |

Sliders always look like sliders. If you add pictures yourself, give every choice of a switch one. Otherwise
the switch stays a row. A look needs one picture.

An on-off switch can have a picture on just one side. It is then one tile, and a click turns it on and off.

## Give a choice a picture

Put the picture in the mod's folder and write its path:

```toml
[[card.section]]
title    = "Outfit"
controls = ["Top", "Hat", "Party"]
as       = "pictures"

[option.Top]
choices       = ["Wine", "Black"]
Wine.picture  = "pictures/wine.png"
Black.picture = "pictures/black.png"

[option.Hat]
on.picture = "pictures/hat.png"

[look.Party]
picture = "pictures/party.png"
```

Use PNG, JPEG or DDS. If a picture cannot be found or read, the tile shows the first letter of the choice.

## Let Overtone draw the pictures

Give a switch no picture, and Overtone draws one for each choice: the pieces that choice shows, in their textures. Your
description does not change.

Pictures are drawn only while the game is closed. Mods you wear get theirs in the background. Any other mod gets them
when you open its page in Timbre. If you change the mod, they are drawn again.

| What you see | Why | Fix |
| :--- | :--- | :--- |
| Rows, in a mod you added or changed while playing | Nothing is drawn while the game runs | Close the game and open the mod's page in Timbre |
| Rows, and one choice has your picture | Overtone draws all of a switch's pictures or none | Give every choice a picture |
| A row for a switch that only changes textures | There is no piece to draw | Write its `picture` |
| A row for a switch that shows mostly skin | Overtone does not draw bare skin. It can mistake leather for it. | Write its `picture` |
| A grey piece | It wears the game's own texture | Write its `picture` |
| A faint outline | That choice shows none of the pieces | None needed |
| A name like `Left arm` or `Skirt 2` | The switch had no real name, so it is named for where its pieces sit | Add a `name` |
| A name like `Skirt colour` | The switch had no real name and only changes textures, so it is named for the part it changes | Add a `name` |

## Add a hint

A hint is a short line about a choice, a look or a slider. The overlay shows it when the player points at the control.

```toml
[option.Top]
Wine.hint = "Silk, open back"

[slider.Chest]
hint = "0 is the game's"
```

## Colour the mod's band

The overlay shows the mod's name and author on a band. Give it a colour and a picture:

```toml
[card]
colour  = "#7a2e3a"
picture = "pictures/card.png"
```

The picture stands at the right. A wide one fits best.

## A mod imported from WWMI

If a WWMI mod has its own menu on screen, Timbre makes a layout from it. Each page of the menu becomes a section, and
the menu's icons become pictures. Some things you may want to fix:

| What you see | Fix |
| :--- | :--- |
| Sections have no headings | Add a `title` to each |
| A choice has no picture | Write its `picture` |
| The menu was a list, and you want tiles | Set `as` to `"pictures"` in its section |
| A look is under **More** | Add it to a section's `controls` |

Once you change the layout, updates of the mod leave it alone. If an update adds a switch, add it to a section
yourself.

## What you can't do yet

- **Pick a picture in Timbre.** Write its path by hand.
- **Use a WebP, GIF or BMP picture.** Convert it to PNG first.
- **Place an Opacity slider.** It always comes last.
- **Give a slider pictures.** Only choices and looks have them.
- **Share one layout between two mods.** Each mod has its own.

## Next

- [Translate a mod's names](TRANSLATE-NAMES.md): headings and hints in each language.
- [Write a description](WRITE-A-DESCRIPTION.md): switches and looks to put in a layout.
- [Description reference](DESCRIPTION.md#the-card-card): every key of a layout.
