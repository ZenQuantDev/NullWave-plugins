# Security

## Reporting a problem

Use GitHub's private vulnerability reporting: **Security > Report a vulnerability** on this repository (or on [NullWave](https://github.com/ZenQuantDev/NullWave/security)). Please do not open a public issue for a security problem. This is a one-person project: expect a first answer within about a week.

Report, for example: a listed plugin that does more than it declares, a download URL that serves a different file than the listed hash, or a way to get an unsigned entry accepted.

## What the signature means

- `plugins.json.sig` proves that the list was published by the maintainer. Each entry also carries a signature over its package's SHA-256, so a changed package is refused by NullWave.
- It does **not** prove that a plugin is safe. The maintainer reviews the source at the pinned commit, but plugin code can still contain mistakes. NullWave shows each plugin's declared permissions and asks before running it.
- The private signing key is held only by the maintainer, offline, and is never stored in CI or in this repository.

## If a plugin must be withdrawn

The entry is removed from `plugins.json`, the list is signed again, and NullWave stops offering it. Already-installed copies are disabled by the app's update check when it next reads the list (planned; see the NullWave roadmap).
