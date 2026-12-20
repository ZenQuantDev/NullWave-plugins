# NullWave plugins

The plugin list for [NullWave](https://github.com/ZenQuantDev/NullWave), a music player and organizer for Windows and Linux.

**Status:** the in-app store is not open yet (planned for v0.7.0). This repository holds the signed list the store will read.

| File | What it is |
|---|---|
| `plugins.json` | The list of plugins NullWave may install. Starts empty. |
| `plugins.json.sig` | The maintainer's signature of that exact file. Added when the first plugin is listed. NullWave uses nothing from a list without a valid signature. |
| `docs/INDEX-FORMAT.md` | Field-by-field description of an entry. |
| `CONTRIBUTING.md` | How to submit a plugin. |
| `SECURITY.md` | How to report a problem, and what the signature does and does not promise. |

Plugin packages (`.zip`) are published as **GitHub Release assets** of this repository, never committed to the source tree.

## How it fits together

1. A developer builds a plugin with the NullWave plugin contracts and publishes its source.
2. They open a pull request here that adds one entry to `plugins.json` (see `CONTRIBUTING.md`).
3. The maintainer reviews the source at the pinned commit, builds the package, signs it and the list with the private key (kept offline on the maintainer's PC), and merges.
4. NullWave downloads `plugins.json`, checks `plugins.json.sig`, then checks each package's SHA-256 and signature before it shows the permission prompt. A plugin never runs before you approve it.

The website (GitHub Pages) reads the same `plugins.json`, so the app and the site never disagree.

## Rules for this repository

- Do not reformat `plugins.json` or change its line endings after it is signed (`.gitattributes` keeps it byte-exact). Only the maintainer edits the signature files.
- Checks run on every pull request: `scripts/validate.mjs`.

License: MIT (see `LICENSE`). Each listed plugin has its own license, stated in its entry.
