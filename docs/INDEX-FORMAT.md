# `plugins.json` format (formatVersion 1)

```json
{
  "formatVersion": 1,
  "serial": 1,
  "plugins": [
    {
      "id": "example-radio",
      "name": "Example Radio",
      "author": "Jane Doe",
      "version": "1.0.0",
      "description": "Plays stations from the Example directory. No key needed.",
      "kinds": ["Radio"],
      "downloadUrl": "https://github.com/ZenQuantDev/NullWave-plugins/releases/download/example-radio-1.0.0/example-radio-1.0.0.zip",
      "allowedDomains": ["api.example.com"],
      "sha256": "64 lowercase hex characters",
      "signature": "base64 Ed25519 signature over the 32 bytes of the package SHA-256",
      "apiVersion": "1.0",
      "minHostVersion": "0.7.0",
      "license": "MIT",
      "repoUrl": "https://github.com/janedoe/example-radio",
      "sourceCommit": "40 hex characters"
    }
  ]
}
```

`serial` belongs to the whole list: a whole number that starts at 1 and goes up by one every time the list is signed. NullWave remembers the last one it saw and refuses a list with a lower number or none, so nobody can serve an old signed list again. Only the maintainer changes it; pull requests leave it as it is.

Fields of an entry:

| Field | Required | Notes |
|---|---|---|
| `id` | yes | Unique, lowercase letters, digits and `-`. Must not equal a built-in plugin id. |
| `name`, `author`, `description` | yes | Plain text shown in the store. |
| `version` | yes | SemVer. A new version is a new entry. |
| `kinds` | yes | Only `Radio` for now: the app refuses every other kind from the store. More kinds are planned (see the NullWave roadmap). |
| `downloadUrl` | yes | `https://` link to a Release asset of this repository. |
| `allowedDomains` | yes | The websites the plugin contacts: the same list as `permissions.allowedDomains` in its `plugin.json`, empty if there are none. NullWave shows them before Install is pressed and refuses a package whose list differs. |
| `sha256` | yes | SHA-256 of the zip, 64 lowercase hex characters. |
| `signature` | yes | Ed25519 signature over those 32 bytes (set by the maintainer). |
| `apiVersion`, `minHostVersion`, `license`, `repoUrl`, `sourceCommit` | recommended | `sourceCommit` is the commit the maintainer builds from. |

The file is signed byte for byte (`plugins.json.sig`). Do not reformat it or change its line endings after signing.
Pending pull requests may carry empty or `TBD` values for `sha256`, `signature` and `downloadUrl`; the maintainer fills them. The `validate` check allows this only while `signature` is empty or `TBD`.
