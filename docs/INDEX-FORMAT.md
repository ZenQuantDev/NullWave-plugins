# `plugins.json` format (formatVersion 1)

```json
{
  "formatVersion": 1,
  "plugins": [
    {
      "id": "example-lyrics",
      "name": "Example Lyrics",
      "author": "Jane Doe",
      "version": "1.0.0",
      "description": "Finds lyrics from the Example site. No key needed.",
      "kinds": ["Lyrics"],
      "downloadUrl": "https://github.com/ZenQuantDev/NullWave-plugins/releases/download/example-lyrics-1.0.0/example-lyrics-1.0.0.zip",
      "sha256": "64 lowercase hex characters",
      "signature": "base64 Ed25519 signature over the 32 bytes of the package SHA-256",
      "apiVersion": "1.0",
      "minHostVersion": "0.7.0",
      "license": "MIT",
      "repoUrl": "https://github.com/janedoe/example-lyrics",
      "sourceCommit": "40 hex characters"
    }
  ]
}
```

| Field | Required | Notes |
|---|---|---|
| `id` | yes | Unique, lowercase letters, digits and `-`. Must not equal a built-in plugin id. |
| `name`, `author`, `description` | yes | Plain text shown in the store. |
| `version` | yes | SemVer. A new version is a new entry. |
| `kinds` | yes | One or more of: `Download`, `Metadata`, `Search`, `PlaylistImport`, `Radio`, `Mood`, `Weather`, `Scrobble`, `Lyrics`, `Discovery`. |
| `downloadUrl` | yes | `https://` link to a Release asset of this repository. |
| `sha256` | yes | SHA-256 of the zip, 64 lowercase hex characters. |
| `signature` | yes | Ed25519 signature over those 32 bytes (set by the maintainer). |
| `apiVersion`, `minHostVersion`, `license`, `repoUrl`, `sourceCommit` | recommended | `sourceCommit` is the commit the maintainer builds from. |

The file is signed byte for byte (`plugins.json.sig`). Do not reformat it or change its line endings after signing.
Pending pull requests may carry empty or `TBD` values for `sha256`, `signature` and `downloadUrl`; the maintainer fills them. The `validate` check allows this only while `signature` is empty or `TBD`.
