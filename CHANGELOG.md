# Changelog

All notable changes to Madoe Icons are documented in this file.

## [0.1.0] - Unreleased

Initial local release. Not published anywhere.

### Added

- Orca plugin `madoe-icons` with two icon themes, `Madoe Icons Night` and `Madoe Icons Day`.
- 264 file and folder icons for each theme, painted from the 265 icons of
  `aaa-lt/charmed-icons` (a fork of Charmed Icons by Littensy) with the colors of Madoe 0.1.0.
- `associations.json`: 512 mappings (110 file names, 197 file extensions, 101 folder names, and 3
  generic icons), the maximum that Orca accepts.
- `build.ts` and `scripts/`: paint the icons, write the Orca icon theme files, and write the SVG
  sources of the plugin cover and the plugin icon. Node 26 runs them directly.
- The build stops on an upstream color without a role, on a key that Orca refuses, and on more
  than 512 mappings.
- Tests for the color roles, the contrast on the Madoe sidebar (3:1 or more), the theme files, and
  the limits of Orca.
- `LICENSE` (Apache-2.0) and `NOTICE`, which records the origin of the icons (Charmed Icons, the
  fork, and Material Icon Theme) and of the colors (Madoe, Grok Build, and Tokyo Night).
- Oxlint with type-aware rules (`npm run lint`) and Oxfmt (`npm run fmt`, `npm run fmt:check`).
