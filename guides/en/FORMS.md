---
kind: reference
summary: The name of each character's forms for a `Figure` condition, what each changes, and how to name a group of your own.
---

# A character's forms

Some characters change their look for a while, as in a Resonance Liberation. This page lists the names you use to give
such a look its own textures or pieces.

## What a form is

A form is a look with other textures on the same model. To give it a texture of your own, write `Figure is <name>` in a
rule's `when` ([Conditions](DESCRIPTION.md#conditions)):

```toml
[[rule]]
when   = 'Figure is Liberation'
wear.1 = { diffuse = "Textures/Hair_Liberation.dds" }
```

The rest of the time the character wears your other textures.

Some characters change their whole model instead. Their names are in
[Characters with a second model](#characters-with-a-second-model).

## The names a form has

| Name | Means |
| :--- | :--- |
| `Liberation` | Every form of the character that has this name or short name |
| A word such as `Frost` | That one form |
| `Form` and six characters, such as `Form5da254` | A form with no word yet. The name is the same for every player. |

Old names still work. Overtone writes the new one the next time it changes the condition.

## Forms by character

You can use the short name in place of the form's own. The usual look is how the character looks the rest of the time,
so a texture for it needs no condition.

| Character | Form | Short name | Changes | When |
| :--- | :--- | :--- | :--- | :--- |
| Aemeath | `Pink` | `Liberation` | hair, body, lower body | in play |
| Aemeath | `PinkHair` | `Liberation` | hair | in play |
| Aemeath | `Form6b8ed2` | | as `Pink` | usual look |
| Anna | `Liberation` | | bangs, hair, three body parts, lower body | in play |
| Anna | `Form7ee9cd` | | as `Liberation` | usual look |
| Camellya | `Liberation` | | bangs, hair, eyes | in play |
| Camellya | `Form5b0105` | | as `Liberation` | usual look |
| Carlotta | `Liberation` | | bangs | in play |
| Carlotta | `Form96749b` | | as `Liberation` | usual look |
| Chisa | `Formaf2916` | | three body parts, torn | in play |
| Chisa | `Form874bfb` | | eyes | in play |
| Chisa | `Form08e6cb` | | as `Formaf2916` | usual look |
| Chisa | `Form9a6853` | | as `Form874bfb` | usual look |
| Denia | `Pink` | | bangs, hair, two body parts | usual look |
| Denia | `Liberation` | | as `Pink` | in the Liberation and on the Resonator screen |
| Hiyuki | `Frost` | `Liberation` | bangs, hair, face, eyes, two body parts, lower body | in play |
| Hiyuki | `FrostBody` | `Liberation` | as `Frost`, without the eyes | in play |
| Hiyuki | `Form28a483` | | as `Frost` | usual look |
| Hiyuki | `Form745ab9` | | second outfit: hair, face, eyes, body | in play |
| Hiyuki | `Form5d433e` | | as `Form745ab9`, without the eyes | in play |
| Hiyuki | `Form4b814c` | | as `Form745ab9` | usual look |
| Iuno | `Liberation` | | hair | in play |
| Jingran | `Liberation` | | bangs, hair, face, eyes | in play |
| Jingran | `Forme5d84a` | | as `Liberation` | usual look |
| Lucilla | `Liberation` | | bangs, hair | in play |
| Lucilla | `Form5da254` | | as `Liberation` | usual look |
| Lucy | `Liberation` | | eyes | in play |
| Lucy | `Form22cb18` | | as `Liberation` | usual look |
| Luuk | `Liberation` | | eyes | in play |
| Luuk | `Form82c949` | | as `Liberation` | usual look |
| Qingxiao | `Liberation` | | bangs, hair, face, eyes, three body parts, lower body | in play |
| Qingxiao | `Formed6bf5` | | as `Liberation` | usual look |
| Rover (Male) | `Liberation` | | eyes | in play |
| Rover (Male) | `Formbfa4e1` | | as `Liberation` | usual look |
| Suisui | `Liberation` | | one part | in play |
| Suisui | `Form937443` | | as `Liberation` | usual look |
| Zani | `Formbef74a` | | eyes | in play |
| Zani | `Formf3451b` | | lower body | in play |
| Zani | `Form18c128` | | cloth | in play |
| Zani | `Form08461f` | | one body part | in play |
| Zani | `Forme9effd` | | second outfit: lower body, torn | in play |
| Zani | `Form152ec7` | | as `Formbef74a` | usual look |
| Zani | `Formc9725e` | | as `Formf3451b` | usual look |
| Zani | `Form8859b6` | | as `Form18c128` | usual look |
| Zani | `Form1fb4ab` | | as `Form08461f` | usual look |
| Zani | `Form9018ca` | | as `Forme9effd` | usual look |

A character who is not listed has no forms yet.

## Characters with a second model

The game swaps these characters' whole model. Use the name in a piece's `when`, and the piece shows only on that model.

| Who | Names |
| :--- | :--- |
| Aemeath | `Mecha` |
| Cartethyia | `Cartethyia`, `Fleurdelys` |
| Denia, Lucilla, Zani | `Menu`, `Overworld`, `Liberation` |
| Hsin | `Normal`, `Ascended` |
| Qingxiao, Rebecca | `Overworld`, `Liberation` |

## Give forms a name of your own

To use several forms as one, name them under `[when]`. The name works in that mod only.

```toml
[when]
cast = 'Figure in [Pink, PinkHair]'

[[rule]]
when   = 'cast'
wear.1 = { diffuse = "Textures/Hair_Cast.dds" }
```

## What you can't do yet

| You try | What happens |
| :--- | :--- |
| Use a name that is not listed here | `Figure is` is never true, and `Figure is not` is always true. |
| Give a look from the gacha screen or a story scene its own textures | It has no name to use. |

## Next

- [Description reference](DESCRIPTION.md): every key, and conditions.
- [How to create a mod](CREATE-A-MOD.md): switches and textures, step by step.
