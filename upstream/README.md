# Upstream files

The files in this directory are copies of third-party files. Do not edit them. `build.ts` reads
them and writes the painted icons to `icons/`.

## `charmed-icons/`

| Item       | Value                                                                              |
| ---------- | ---------------------------------------------------------------------------------- |
| Repository | <https://github.com/aaa-lt/charmed-icons> (Charmed Nest Icons)                     |
| Commit     | `477e32c795e5ba8c4a0378e4c3287ef2b479ccda`, 2026-05-10                             |
| Fork of    | <https://github.com/littensy/charmed-icons>, commit `a4220310e3bd90870444148a9f062968eae884da`, 2025-05-25 |
| License    | MIT, Copyright 2024 Littensy (`charmed-icons/LICENSE.md`)                          |
| Copied     | `icons/*.svg` (265 files) and `LICENSE.md`, byte for byte                          |

The fork has all 249 icons of Charmed Icons, unchanged, and 16 more icons.

## `material-icon-theme/`

The 16 icons that the fork added come from Material Icon Theme. The fork does not say this.

| Item       | Value                                                                              |
| ---------- | ---------------------------------------------------------------------------------- |
| Repository | <https://github.com/material-extensions/vscode-material-icon-theme>                |
| Commit     | `5aea966e6c80c3db69570e532d6dca604bdb15c6`, 2026-12-06 (the commit of the comparison) |
| License    | MIT, Copyright (c) 2025 Material Extensions (`material-icon-theme/LICENSE`)        |
| Copied     | `LICENSE` only. The 16 icons are in `charmed-icons/icons/`, as the fork has them.  |

- `claude.svg`, `copilot.svg`, `cursor.svg`, `gemini-ai.svg`, and `nest.svg` are equal, byte for
  byte, to the files of the same name in `icons/` of Material Icon Theme.
- The 11 `nest-*.svg` files have the shape of that `nest.svg` with a different fill color.

See `NOTICE` in the repository root for the full notices and license texts.
