# Submitting a plugin

Only the maintainer signs and merges. Anyone can propose an entry.

## Before you start

- Build against `NullWave.Plugins.Contracts` (same major version as the entry's `apiVersion`). See [docs/PLUGINS.md](https://github.com/ZenQuantDev/NullWave/blob/main/docs/PLUGINS.md) in the NullWave repository.
- Your source must be public, with an open-source license, and the build must be reproducible from a pinned commit.
- Keep the default free and keyless where you can. A plugin that needs an API key must say so in its description. Never ship someone else's key.
- Declare every permission the manifest needs (network hosts, keys, running programs, library access) and nothing more.

## Steps

1. Create a release of your plugin repository and note the exact commit.
2. Fork this repository and add **one** entry to `plugins.json` (fields in [docs/INDEX-FORMAT.md](docs/INDEX-FORMAT.md)). Leave `sha256` and `signature` empty or as `TBD`: the maintainer fills them after building from your commit.
3. Open a pull request and fill in the checklist. The `validate` check must pass.
4. The maintainer reviews the source, builds the package, uploads it as a release asset here, fills `sha256`, `signature` and `downloadUrl`, signs the list and merges.

## Updating a plugin

Add a new entry with a higher `version` (do not edit the old one). If the new version asks for more permissions, say so in the pull request; NullWave will ask users again.

## What gets refused

Obfuscated code, hidden network calls, bundled secrets, code that downloads and runs other code, copying a built-in plugin's id, or anything that conflicts with the [NullWave acceptable-use request](https://github.com/ZenQuantDev/NullWave/blob/main/DISCLAIMER.md).
