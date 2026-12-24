# Mod Design Rules

This page lists the standing rules for every Starfield mod that Richard Bejtlich builds or fixes with Claude Code. It starts with ten design tenets, gives 29 numbered requirements a mod must meet before a test and a release, and explains the reasons behind them.

**View it here:** https://taosecurity.github.io/starfield-mod-design-rules/

For AI assistants: [AGENTS.md](AGENTS.md) describes the files in this repository.

## Example

Say you want to know why our mods never edit a vanilla record.

1. Open the page and choose "Records and scripts" in the menu.
2. It explains that only the last plugin's copy of a record wins, so two mods that edit the same weapon silently undo each other.
3. It then shows how our mods reach vanilla things from the outside with scripts and their own records instead.

## What's on the page

- **Design tenets.** The ten goals every mod and tool aims for, with a Copy button.
- **The rules at a glance.** One diagram of the path from design to test, and the short version of the rules.
- **Requirements.** R1 to R29, grouped by the kind of mod, each with how it is checked, and a Copy button for the list.
- **The details.** Records and scripts, logging, text players read, gameplay, fixing someone else's mod, names and packages, build tools, saves and testing, documents and store pages, and the Creations-ready rules.

What's new: see the top of the [live page](https://taosecurity.github.io/starfield-mod-design-rules/).

## Found a mistake?

Open an issue: https://github.com/taosecurity/starfield-mod-design-rules/issues

## Credits and license

Richard Bejtlich of [Richard Presents Starfield Essentials](https://www.youtube.com/@RichardBejtlich) made this page with Claude, Anthropic's AI model. The tools it names are on the [Richard Presents Development Hub](https://taosecurity.github.io/).

This is an unofficial page, not made or endorsed by Bethesda. Starfield is a trademark of ZeniMax Media.

The page is `index.html`, with its styles and scripts in `assets/` and no external dependencies. Its code (layout, menu and Copy buttons) is under the MIT license; see [LICENSE](LICENSE). Starfield and its names, text and data belong to their owners.
