# Changelog

All notable changes to Madoe Icons are documented in this file.

## [0.1.0] - Unreleased

Initial local release. Not published anywhere.

### Added

- Three ports from one set of sources, each with the icons of `Madoe Icons Night` and
  `Madoe Icons Day`:
  - Orca plugin (`orca/`), with two icon themes.
  - Zed extension (`zed/`), with two icon themes that Zed selects by mode.
  - VS Code extension (`vscode/`), with one file icon theme that shows the Day icons with a
    light color theme. `npm run package:vscode` makes a local `.vsix`.
- 264 file and folder icons for each variant, painted from the 265 icons of
  `aaa-lt/charmed-icons` (a fork of Charmed Icons by Littensy) with the colors of Madoe 0.1.0.
- `associations.json`: the full table for Zed and VS Code (503 file names, 541 file extensions,
  453 folder names, and 78 language IDs).
- `associations.orca.json`: 512 mappings (110 file names, 197 file extensions, 101 folder names,
  and 3 generic icons), the maximum that Orca accepts.
- `build.ts` and `scripts/`: paint the icons, write the theme files of each port, and write the
  SVG sources of the Orca plugin cover and icon. Node 26 runs them directly.
- The build stops on an upstream color without a role, on a key that Orca refuses, on more than
  512 Orca mappings, and on manifests with different versions.
- Tests for the color roles, the contrast on the Madoe sidebar (3:1 or more), the theme files of
  each port, the two tables, and the limits of Orca.
- `LICENSE` (Apache-2.0) and `NOTICE`, which records the origin of the icons (Charmed Icons, the
  fork, and Material Icon Theme) and of the colors (Madoe, Grok Build, and Tokyo Night). Each port
  has a copy.
- Oxlint with type-aware rules (`npm run lint`) and Oxfmt (`npm run fmt`, `npm run fmt:check`).
- GitHub Actions CI for the tests, the checks, and the VSIX package.
