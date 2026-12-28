---
kind: how-to
summary: Connect Claude, Cursor or another AI app to your mods from Timbre, what to ask it, and how to keep it from changing a mod without your yes.
---

# Use an AI app with your mods

Connect an AI app once, and then:

- Ask it why a mod looks wrong. It reads the mod, the log and the running game to answer.
- Ask it to change a mod. It shows you the change first.

## Before you start

- Timbre is installed on Windows ([Install Timbre](GETTING-STARTED.md#1-install-timbre)). This does not work on a Mac
  or Linux yet.
- Your AI app is installed, and you have opened it once. Timbre finds Claude Desktop, Claude Code, Cursor, VS Code,
  Windsurf, Zed, Codex, Gemini CLI and LM Studio. You can
  [connect another app by hand](#connect-an-app-timbre-does-not-list).

## Your first connection

1. In Timbre, open **Settings → AI apps**. Your app is under **On this computer**.
2. Press **Connect** beside it. Timbre downloads what it needs. The row then says
   `Connected. Restart {app} to use it.`
3. Close the app and open it again. If it still has an icon by the clock, quit it there too.
4. Ask it `Which mods do I have?`. It lists your mods.

## What an AI app can do

| Ask it to | For example |
| :--- | :--- |
| Read your mods | `What switches does my Changli outfit have?` |
| Read the log | `Why didn't my mod load last time I played?` |
| Look at the running game | `Is my Rover mod drawn right now?` |
| Find why a mod looks wrong | `Changli's hair is black in game. Why?` |
| Change a mod | `Turn off the hat in this mod.` |

Name the mod and the character, and keep the game running when you ask about what you see.
[Every tool an AI app has](AI-APP-TOOLS.md) lists all it can do.

## Say yes to each change

The app first shows you a change. To write it, it calls `apply`, and your app should ask you whether to allow that.

- **Check that it asks.** If it changes a mod without asking, turn on asking in the app's own settings.
- **Read the change before you allow it.** `apply` writes only what the app showed you.
- **Allow it once, not always.** An app that may always use `apply` changes mods without asking you.
- **Take care with mods from people you don't trust.** A mod's files can hold text that tries to mislead the app.

To undo a change to a mod's description, ask `Put this mod's description back as it was before.` What you wear can be
put back the same way. The app can't take back other changes.

The app can also record a character from the running game as a new mod. That needs no `apply`, and changes none of your
mods.

## Connect an app Timbre does not list

1. Open **Settings → AI apps** and find **Other apps**.
2. Press **Download** beside **MCP server**. If there is only **Copy**, you have it already.
3. Press **Copy** beside **Entry to paste**.
4. Paste it into your app's list of MCP servers. Your app's help says where that list is.
5. Restart the app. It lists `overtone` among its servers.

Does your app ask only for a program to run? Give it the path shown under **MCP server**.

## What a row says

| The row says | What to do |
| :--- | :--- |
| Nothing but the path of a file | Press **Connect**. |
| `Connected` | Nothing. |
| `Connected. Restart {app} to use it.` | Restart the app. |
| `Starts another copy of the server. Connect to use this one.` | Press **Connect**, unless you set up that other copy yourself and want to keep it. |
| `Timbre can't read this file, so it leaves it alone. Paste the entry below by hand.` | Paste the entry yourself, or fix the app's file. |

If something goes wrong:

| Problem | Do this |
| :--- | :--- |
| Your app has no row | Open the app once, then come back to this page. |
| A banner says the download failed | Check your connection and press the button again. |
| A banner says the app changed its file | Press **Connect** again. |
| **Connect** is back after you restart the app | Quit the app, press **Connect**, then open the app. |
| The app can't do something this guide names | Restart the app. Timbre may have updated the server while the app was open. |

## Disconnect an app

Press **Disconnect** beside it, then restart the app. Uninstalling Timbre disconnects every app for you
([Uninstall Timbre](PLAY.md#uninstall-timbre)).

Timbre keeps a copy of the app's file from before its first change, in `%LOCALAPPDATA%\Overtone\clients`. It can hold
your private keys for other services, so don't send it to anyone.

## What you can't do yet

| You try to | What you can do instead |
| :--- | :--- |
| Connect an app on a Mac or Linux | Nothing yet. |
| Connect an app that takes only a web address | Use an app that can start a program. |
| Ask the app about **Health**, GameBanana, or adding a mod | Do it in Timbre. |

## Next

- [Every tool an AI app has](AI-APP-TOOLS.md): what you can ask of each tool.
- [When a mod does not draw right](TROUBLESHOOT.md): fix a mod yourself, and report a problem.
- [Write a description](WRITE-A-DESCRIPTION.md): what the app changes when it changes a description.
