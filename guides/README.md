# Guides

The guides of [overtone.tools](https://overtone.tools/guides.html), for players and mod authors. The English ones are in
[en](en), and a translation of one is in its language's folder under the same name. The pictures they share are in
[images](images), where one stays while any translation still shows it. A merged change is on the site a few minutes later, so a guide to something no release has yet waits in
an open pull request until the release is out.

To translate one, see [Translate a guide](../CONTRIBUTING.md#translate-a-guide). The rest of this page is about writing the
English.

## Its head

```yaml
---
kind: how-to
summary: Start the game with your mods, use the overlay and the in-game keys.
---

# Play with Overtone
```

`summary` is the sentence under the title and in the index. Put it in double quotes if it holds a colon and a space. The
file's name is the page's address, so it stays as it is. A new guide shows under More guides until
[guide-pages.ts](../src/guide-pages.ts) gives it a topic.

## Writing one

The reader is a player who has read no other doc.

- **Voice.** Second person, present tense, short sentences. A character is never her or him: drop the pronoun, or say the
  character or its name. Never write the game's name or its publisher's.
- **Terms.** No word of Overtone's insides (claim, sheet, run, register, palette) unless the screen shows it. Define a word
  the guide needs once, where it is first used.
- **Bold is the screen's own words**, copied from Timbre, the overlay, the Blender add-on or another program's screen. Write
  a label shown in capitals in sentence case (**Wardrobe**), a menu path as **Settings → Folders → Blender**, and a key as
  Overtone prints it (**Ctrl+S**, **F10**). A paragraph or list item may open with a sentence in bold, its full stop inside.
  Bold is nothing else.
- **Backticks** hold a message, a log line, and words the player supplies or a count composes (a switch's name, `Brush 1`).
- **Steps are numbered, one action each**, and say what the player sees once it worked. Choices, keys, folders and symptoms
  are tables.
- **Each fact once**, in the guide [listed](#the-guides) as its owner. Another guide says it in a clause at most and links the
  heading that owns it.
- **Links** go to another guide (`PLAY.md#in-game-keys`), a picture (`../images/skeleton.webp`), a section of the page
  (`#next`) or an https address.
- **What only an author or a bug report needs** goes last, under a heading starting `For` (`## For authors: …`).
- **Limits.** Where Timbre or Overtone does part of a job (weights copied, roles guessed, mods filed), say when that is not
  enough and what to do by hand, as a table of case, result and fix
  ([Edit a mod in Blender](en/EDIT-IN-BLENDER.md#when-to-paint-weights-yourself)).
- **Length.** At most 24,000 characters outside code blocks.

## The four kinds

After [Diátaxis](https://diataxis.fr). A guide's `kind` names its sections; those in between are its own.

| Kind | It answers | Sections |
| :--- | :--- | :--- |
| tutorial | Show me once, start to finish | What the player ends up with; `## Before you start`; one path of numbered sections (`## 1. Install Timbre`), no options, each ending on what the player sees; `## Next` |
| how-to | How do I do this | What the player gains, in three or four bullets, beside the old way where readers come from one; `## Before you start`; a first win where the task has a small complete case (`## Your first stroke`: about a minute, ending on what they see); the two or three ideas everything rests on, once; one job a section, named for what the player wants ("Add a tattoo", not "The decal tool"); a keys table where the feature has keys; `## What you can't do yet`, in the player's words; `## Next` |
| reference | What does this key, setting or file do | What the thing is and where it is edited; a section per group in the thing's own order, each a table of every entry and a short example; `## Next` |
| explanation | What is different, what is wrong, and why | Who it is for and what it answers; a table that maps (WWMI to Overtone, symptom to section); a section per topic or symptom, each ending on what to do; `## Next` |

## Reviewing one

`npm run check` holds the head, the sections of its kind, the links, the length and the wording about characters. Building the
site holds each link to a section that exists, and that no game is named. The review checks:

1. Its kind fits the task, and its first screen says what the player gains and what they need.
2. Every bold word, key, default, path, number and quoted message is what the released version shows, and each behaviour is
   what it does. Leave out what nobody has seen in game.
3. No fact another guide owns is restated, and each link lands on the heading that owns it.
4. Every step is one action and ends on what is seen; every choice, key and symptom is in a table.
5. Every feature that does part of a job says when that is not enough, and every limit a player would hit is listed.
6. Read as a newcomer, top to bottom: no term undefined, nothing obvious, no history.

## The guides

Each row gives the facts the guide owns.

- [Getting started](en/GETTING-STARTED.md): install Timbre, add a first mod and see it in game: one path, no options.
- [Add your mods](en/ADD-MODS.md): add a WWMI mod through Timbre, update a mod, split one holding several, save one as a file to send, leave a library in XXMI's folder, the library's folders, and what native means.
- [Timbre on a Mac or Linux](en/MAC-AND-LINUX.md): install Timbre on Linux, its updates, what works there, playing through Proton at your own risk, and a Timbre already on a Mac, which has no download right now.
- [Coming from WWMI](en/FROM-WWMI.md): what changes for a player coming from WWMI and the XXMI Launcher, adding the mods they wear, what carries over, and keeping both.
- [Play with Overtone](en/PLAY.md): start the game with mods, from Timbre or without it, a game in Program Files, DirectX 12, seeing a saved change in game, the overlay, hiding any part of the game's screen, switch and piece names in your language or as written, every in-game key, other tools beside Overtone, removing Overtone, and uninstalling Timbre.
- [Mix outfits and loadouts](en/OUTFITS.md): several outfits on one character, a mix of their pieces, and loadouts in Timbre, the overlay and a key away.
- [Give a character an expression](en/FACES.md): give a character an expression in game: the overlay's **Expressions** page, eight of them a key away, Timbre's **Expressions** page and the character's model on it, the expressions Overtone ships, strength, faces of your own, a mod's, the tongue, and what a game update leaves.
- [Shape a character's body](en/BODY.md): shape a character's body in one mod from the mod's **Body** page in Timbre, seen in game as you drag: each part's sliders, what 0 and below 0 mean, the pieces that hold it back, and taking a shape off.
- [Use an AI app with your mods](en/AI-APPS.md): connect an AI app to your mods from Timbre's **AI apps** settings, what it can do, saying yes to each change, an app Timbre does not list, and what a row says.
- [Every tool an AI app has](en/AI-APP-TOOLS.md): every tool and file an AI app gets from Overtone's MCP server, what to ask of each, which change your mods, and the one that writes without asking.
- [How to create a mod](en/CREATE-A-MOD.md): dump or record a character, edit it in Blender, bring in a `.blend` made for WWMI-Tools, and give it switches and textures.
- [Edit a mod in Blender](en/EDIT-IN-BLENDER.md): set up Blender and edit a dump or any native mod in it, from Timbre or, on Windows, with the add-on installed from disk: save to see it in game, add pieces, bring in meshes from elsewhere, hide pieces, and what changes from WWMI-Tools.
- [Move a piece to another character](en/MOVE-A-PIECE.md): move a skirt from one character's mod to another character in Blender and see it swing in game: one path, no options.
- [Copy a mod for WWMI-Tools](en/COPY-FOR-WWMI.md): write a copy of a mod that WWMI-Tools can export from Overtone's panel in Blender, what the copy changes and leaves out, and what to do when nothing is written.
- [Paint weights in Blender](en/PAINT-WEIGHTS.md): paint a piece's weights in Blender from one button, close a seam between two pieces, and find the weights a save cut.
- [Paint a mod's textures](en/PAINT.md): paint a mod's textures in Timbre: tattoos, freckles, recolours and repairs, in layers seen in game as you work.
- [Give a mod a finish](en/FINISHES.md): put oil, wet skin, sweat, chrome or another shipped finish on a mod in Timbre's **Finish**, where it goes, its settings and switch, and for authors the keys it writes, rain and drops, a player's slider and masks.
- [Make a piece see-through](en/SEE-THROUGH.md): make a piece or part of a mod see-through by a line of its description, as an even fade or sheer cloth with a mask, its **Opacity** slider, and what to do when it does not look right.
- [Draw with your own shader](en/SHADERS.md): turn on a mod's water, oil or snow effect, and give a mod a shader of its own in HLSL: a layer over a part, an effect with no mesh that places its own vertices, its textures, switches and the clock, the game's buffers, a texture the shader draws in a file's place, a compute shader writing a texture before a piece draws, and what does not draw.
- [Write a description](en/WRITE-A-DESCRIPTION.md): change a description by hand, with examples: choices, textures by switch, conditions, looks, hidden game parts, sliders, expressions, layers, outlines, and fixing what an import wrote.
- [Lay out a mod's controls](en/LAY-OUT-CONTROLS.md): put a mod's controls under your headings, in your order, as chips or pictures, with a picture and a line under each choice and the mod's colour, and the layout an import writes from a WWMI menu.
- [Translate a mod's names](en/TRANSLATE-NAMES.md): give a mod's switches, choices, sliders, hints, headings and pieces a name in each language: what can be translated, each language's code, what a player whose language has no text reads, and which names take one text.
- [Description reference](en/DESCRIPTION.md): every key a description takes, what each does in game and what is not drawn yet, what refuses or skips a line, and which texture wins.
- [A character's forms](en/FORMS.md): the name of each character's forms for a `Figure` condition, what each changes, and how to name a group of your own.
- [Bone names](en/BONES.md): what a bone's name says in Blender and everywhere else, every word a bone can have, `~` in front of a name, and how a WWMI number finds its bone.
- [The character skeleton](en/SKELETON.md): what a character's skeleton looks like, which bones every character shares, which hold the skin, and what catches authors out when weighting.
- [When a mod does not draw right](en/TROUBLESHOOT.md): when a mod does not draw right, by symptom, Timbre's notes on a description's lines, the log, and reporting a problem.
