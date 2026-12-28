---
kind: reference
summary: Every tool and file an AI app gets from Overtone's MCP server, what to ask of each, and which ones change your mods.
---

# Every tool an AI app has

Once [your AI app is connected](AI-APPS.md), it uses the tools below. You never call one yourself. Ask in your own
words, name the mod and the character, and the app picks the tool.

| Tools | What they change |
| :--- | :--- |
| `apply` | Your mods and what you wear |
| `look` | The running game, for a moment. It can also write a dump, which is a new mod. |
| All the others | Nothing. Some show a change that `apply` can then write. |

Your app should ask you before it uses `apply` ([Say yes to each change](AI-APPS.md#say-yes-to-each-change)).

If you have mods for more than one game, name the game too. `live` and `look` use the game that is running.

## Read your mods

A mod's description is its file `overtone.mod.toml`. It says what the mod draws.

| Tool | What it gives the app | For example |
| :--- | :--- | :--- |
| `mods` | Your mods, 20 at a time: by name, by character, on or off, [native](ADD-MODS.md#what-native-means) or not | `Which of my Changli mods are drawn?` |
| `mod` | One mod's pieces, switches and credits | `What switches does my Changli outfit have?` |
| `explain` | What a mod draws at the switch positions you name, or why one piece does not draw | `Why isn't the cape drawn when the hat is off?` |
| `check` | The mistakes in a description, line by line, or in the folder of facts Overtone has about a game | `Is anything wrong in this mod's description?` |
| `records` | What Overtone noted beside the mod: textures with no known use, the textures you picked, the switch positions you chose | `Which textures of this mod still need a use?` |
| `sheet` | A picture of one texture of a mod or a dump, with its format and size | `Show me this mod's hair texture.` |
| `history` | Earlier versions of a description, with its Blender saves, or of what you wear: when, who and what changed | `What changed in this mod's description last?` |

## Find why a mod looks wrong

| Tool | What it gives the app | For example |
| :--- | :--- | :--- |
| `diagnose` | All that may be wrong with one mod, and the next step for each | `Changli's hair is black in game. Why?` |
| `log` | The log of Overtone, of Timbre or of the MCP server: the last session, or only what is new | `Why didn't my mod load last time I played?` |

## The game while it runs

Start the game with Overtone first.

| Tool | What it does | For example |
| :--- | :--- | :--- |
| `live` | Says which mods and characters are on screen, and whether each mod draws. It may open the overlay's **Tools → Picker** for a moment. | `Is my Rover mod drawn right now?` |
| `look` | Takes a screenshot and sends it to the app, lights up a character or a part, gives a character an [expression](FACES.md) for a minute, or dumps a character | `Take a picture of Changli.` |

A dump is written at once, with no `apply`. It is a new mod of that character
([Dump the character](CREATE-A-MOD.md#1-dump-the-character)).

## Dumps and the game's textures

| Tool | What it gives the app | For example |
| :--- | :--- | :--- |
| `dump` | Your newest 20 dumps, or the parts and textures of one | `What did my last dump record?` |
| `asset` | Which game texture a hash in a mod's ini is. With the game's keys added in Timbre, the game's own textures and models too. | `Which game texture is hash 1bcf4e3e?` |

## Change your mods

Each of these shows a change. Only `apply` writes it.

| Tool | What it can change | For example |
| :--- | :--- | :--- |
| `profile` | What you wear: mods on or off, their pieces, switches and sliders, [a mix](OUTFITS.md#mix-pieces-of-several-outfits), a loadout, or an earlier version put back | `Turn off the hat in this mod.` |
| `describe` | A mod's [description](WRITE-A-DESCRIPTION.md), or an earlier version or Blender save put back | `Put this mod back as it was before my last Blender save.` |
| `pick` | Which texture a part uses, or which character the mod is for | `This mod is for Changli, not Camellya.` |
| `borrow` | Puts a mod's pieces on a character you dumped, as a new mod | `Put this skirt on my Changli dump.` |
| `dry` | Brings up to 20 mods up to date, makes them native, or makes them afresh. Afresh drops every pick and edit, and is refused for a mod you saved from Blender. | `Would updating my mods change anything?` |
| `apply` | Writes the changes you were shown. If a mod changed since, it writes nothing. | The app calls it after the others |

## Files it can read

`<game>` is the game's short name, such as `wuwa`. `<id>` is the mod's folder in your library.

| Address | What it holds |
| :--- | :--- |
| `overtone://<game>/mod/<id>/description` | The mod's description |
| `overtone://<game>/mod/<id>/export` | Its meshes and parts |
| `overtone://<game>/mod/<id>/state` | The switch positions you chose |
| `overtone://<game>/mod/<id>/import` | What adding the mod left to settle, and the textures you picked |
| `overtone://<game>/mod/<id>/observed` | What the game showed of it |
| `overtone://<game>/profile` | What you wear, and your loadouts |
| `overtone://<game>/dump/<name>` | What one dump recorded |

## Next

- [Use an AI app with your mods](AI-APPS.md): connect an app, and say yes to each change.
- [When a mod does not draw right](TROUBLESHOOT.md): the symptoms to ask the app about.
- [Write a description](WRITE-A-DESCRIPTION.md): what `describe` changes.
