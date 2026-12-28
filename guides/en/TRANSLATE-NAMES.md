---
kind: how-to
summary: Give a mod's switches, choices, sliders, hints, headings and pieces a name in each language.
---

# Translate a mod's names

Players then read the names in the language they set in Timbre, both in Timbre and in game. Keys, conditions and looks
keep working.

## Before you start

- Open the mod's description, `overtone.mod.toml` ([Your first change](WRITE-A-DESCRIPTION.md#your-first-change)).
- Players need an up-to-date Timbre and Overtone. Old versions do not draw a mod with translated names.

## Your first translation

Give a switch an English and a Chinese name.

1. In the mod's **Inside** tab, click the switch. The file opens at it.
2. Write its `name` like this. If it has a `name` already, replace it.

   ```toml
   [option.Hat]
   name = { en = "Hat", zh = "帽子" }
   ```

3. Press **Ctrl+S**.
4. In **Settings → Appearance**, set **Language** to `简体中文`. On the mod's page, the switch is now called 帽子.
5. Set the language back to yours.

## What you can translate

| To translate | Write | Under |
| :--- | :--- | :--- |
| A switch's name | `name` | `[option.<switch>]` |
| Its choices | `names` | `[option.<switch>]` |
| A line under a choice | `<choice>.hint` | `[option.<switch>]` |
| A slider's name | `name` | `[slider.<slider>]` |
| A line under a look or slider | `hint` | `[look.<look>]`, `[slider.<slider>]` |
| A heading | `title` | `[[card.section]]` |
| A piece's name | `name` | `[piece.<piece>]` |

```toml
[option.Hat]
name    = { en = "Hat", zh = "帽子", ko = "모자" }
names   = { on = { en = "Straw hat", zh = "草帽" } }
on.show = ["StrawHat"]

[[card.section]]
title    = { en = "Accessories", zh = "配饰" }
controls = ["Hat", "Scarf"]

[piece.StrawHat]
name = { en = "Straw hat", zh = "草帽" }
```

Don't change `choices` itself. Write the translations in `names`, beside it. You can leave out `off`: players see a
word for it in their own language.

## Languages

| Language | Write |
| :--- | :--- |
| English | `en` |
| Chinese | `zh` (or `zh-CN`, `cn`) |
| Korean | `ko` (or `kr`) |
| Japanese | `ja` (or `jp`) |
| German | `de` |
| French | `fr` |
| Spanish | `es` |
| Ukrainian | `uk` (or `ua`) |

A player whose language is missing reads `en`. If there is no `en`, they read the first one you gave, in the order of
this table.

## Change a translation in Timbre

1. On the mod's page, open **About** and double-click a switch's name under **Variants**.
2. Type the new names and press **Save**.

This changes only the name in the language Timbre is set to. If the name is one plain text, it changes for everyone.

## When a name does not show

Timbre marks the line and says why:

| Timbre says | Fix |
| :--- | :--- |
| `… is no language Overtone speaks, and is kept without being shown` | Use a code from [Languages](#languages) |
| `… gives no text, and is read as not there` | Write a text, or delete the entry |
| `… are one language, and … is shown` | Two codes mean the same language, such as `zh` and `cn`. Keep one. |
| `names calls … already, which is this choice, and is shown` | Two entries name the same choice. Keep one. |
| `names calls …, which is no choice of …` | Spell the choice as in `choices` |
| `… takes one text, and a text a language is not read` | This one cannot be translated. Write one text. |

## What you can't do yet

- **Translate the mod's own name, author or description.** Each takes one text.
- **Translate the name of a look or an expression.** Players see the name in its brackets.
- **Tell Simplified and Traditional Chinese apart.** Both count as Chinese.

## Next

- [Write a description](WRITE-A-DESCRIPTION.md): switches, textures and looks.
- [Read switch and piece names your way](PLAY.md#read-switch-and-piece-names-your-way): what players see where you give
  no name.
