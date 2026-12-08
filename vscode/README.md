# Madoe Icons

File and folder icons in the colors of the Madoe theme, for three places from one set of sources:
**Orca**, **Zed**, and **VS Code**. Each port has the icons of **Madoe Icons Night** and of
**Madoe Icons Day**.

The icon shapes come from [Charmed Icons](https://github.com/littensy/charmed-icons) by Littensy.
The build paints each icon with the Madoe palette. See [NOTICE](NOTICE) for the origin and the
license of each part. No trademark, sponsorship, or endorsement of a credited project is implied.

The source is at <https://github.com/anjaloh/madoe-icons>. No port is published to a catalog or a
marketplace. Install each port from this repository.

![A file tree with Madoe Icons Night on the left and Madoe Icons Day on the right](orca/images/cover.png)

## Repository layout

| Path                        | Role                                                                                                                                                                                                                      |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `palette.json`              | The Madoe colors of each variant. Hand-edited copy of Madoe tokens.                                                                                                                                                       |
| `associations.json`         | The full table: the language IDs, file names, file extensions, and folder names of each icon. Hand-edited. Zed and VS Code use it.                                                                                        |
| `associations.orca.json`    | The table for Orca: the 512 most common mappings of the full table. Hand-edited.                                                                                                                                          |
| `upstream/charmed-icons/`   | The 265 upstream icons and their license, unchanged. See `upstream/README.md`.                                                                                                                                            |
| `build.ts`                  | Reads the sources above and writes each generated file below.                                                                                                                                                             |
| `scripts/palette.ts`        | Resolves a color role to a Madoe color. Mixes colors and calculates contrast.                                                                                                                                             |
| `scripts/recolor.ts`        | The role of each upstream color. Paints one icon.                                                                                                                                                                         |
| `scripts/associations.ts`   | The shared type of the two tables, and the icon names that a table uses.                                                                                                                                                  |
| `scripts/orca.ts`           | Writes the Orca icon theme file of one variant and applies the limits of Orca.                                                                                                                                            |
| `scripts/zed.ts`            | Writes the Zed icon theme of one variant, with the case variants of each name.                                                                                                                                            |
| `scripts/vscode.ts`         | Writes the VS Code file icon theme, with the Day icons in its `light` section.                                                                                                                                            |
| `scripts/art.ts`            | Writes the SVG sources of the Orca plugin cover and icon.                                                                                                                                                                 |
| `scripts/version.ts`        | Reads the version of each manifest. The build stops when the versions are different.                                                                                                                                      |
| `scripts/*.test.ts`         | Unit tests, and tests of the generated files. Run with `node --test`.                                                                                                                                                     |
| `orca/`                     | Orca plugin. `orca-plugin.json` is hand-written. `icons/{night,day}.json`, `icons/{night,day}/`, `LICENSE`, and `NOTICE` are generated. `images/` has the rendered cover and icon.                                        |
| `zed/`                      | Zed extension. `extension.toml` is hand-written. `icon_themes/madoe-icons.json`, `icons/{night,day}/`, `LICENSE`, and `NOTICE` are generated.                                                                             |
| `vscode/`                   | VS Code extension. `package.json` and `.vscodeignore` are hand-written. `themes/madoe-icons-icon-theme.json`, `icons/{night,day}/`, and the copies of `LICENSE`, `NOTICE`, `README.md`, and `CHANGELOG.md` are generated. |
| `art/`                      | Generated. SVG sources of the Orca plugin cover and icon. See [Orca plugin images](#orca-plugin-images).                                                                                                                  |
| `LICENSE`, `NOTICE`         | Project documents. `build.ts` copies both into `orca/`, `zed/`, and `vscode/`, so that each extension ships them.                                                                                                         |
| `CHANGELOG.md`, `README.md` | Project documents. `build.ts` copies both into `vscode/`.                                                                                                                                                                 |

The generated files are in Git on purpose. Each platform directory is then usable without a build
step. Each platform directory has its own copy of the painted icons, because an extension must
contain all its files.

## Where the icons come from

| Part                    | Source                                                                                                                                                      |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Icon shapes             | [aaa-lt/charmed-icons](https://github.com/aaa-lt/charmed-icons) at commit `477e32c`, MIT. This fork has all 249 icons of Charmed Icons and 16 more.         |
| The 16 added icons      | [Material Icon Theme](https://github.com/material-extensions/vscode-material-icon-theme), MIT. The fork does not say this. `NOTICE` records the comparison. |
| Colors                  | Madoe 0.1.0 (`../madoe/palette.json`), Apache-2.0. `palette.json` in this repository has a copy of 14 tokens for each variant.                              |
| File and folder mapping | The association tables of the fork. See [Differences from the upstream mapping](#differences-from-the-upstream-mapping).                                    |

The fork was the most complete open-source variant of Charmed Icons on 2026-12-08. `NOTICE` lists
the other variants that were compared.

## How the build paints an icon

`scripts/recolor.ts` gives each upstream color a role: a hue and a shade. `scripts/palette.ts`
resolves a role to a color of one Madoe variant.

| Role                                                           | Madoe color                                                                                                     |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| blue, purple, red, orange, yellow, green, seafoam, teal (base) | `textAccent`, `syntaxKeyword`, `error`, `syntaxConstant`, `warning`, `success`, `syntaxLinkText`, `syntaxLabel` |
| magenta (base)                                                 | An equal mix of `error` and `syntaxKeyword`. Madoe has no magenta token.                                        |
| tint                                                           | The base, 40% nearer to `text`. Used for the symbol on a folder.                                                |
| pale                                                           | The base, 60% nearer to the lightest neutral color.                                                             |
| deep                                                           | The base, 60% nearer to the darkest neutral color.                                                              |
| generic file and folder                                        | An equal mix of `textMuted` and `editorForeground`.                                                             |
| light details                                                  | `editorForeground` or `text`.                                                                                   |

Thus each color in an icon is a Madoe color or a mix of two Madoe colors. A tint is lighter in
Madoe Icons Night and darker in Madoe Icons Day, because `text` is light in Night and dark in Day.

The build stops when an upstream icon has a color that has no role.

### Contrast

The tests make sure that each base color and each tint has a contrast of 3:1 or more on the Madoe
sidebar color, for both variants. The generic file and folder icons are 70% opaque. The muted text
color of Madoe alone is below 3:1 at that opacity, so the generic role is a lighter mix.

The pale and the deep shades can be below 3:1. They are used only for the details of five icons
(Bun, Wally, their lock files, and Vue).

## Build, check, and test

Node.js 26 or later is necessary. Node runs the TypeScript files directly, so the build and the
tests need no `npm install`.

```sh
npm run build   # write the generated files
npm run check   # fail if a generated file does not agree with the sources
npm test        # run the tests
orca plugin validate orca
```

For development, run `npm install` to get TypeScript, Oxlint, and Oxfmt:

```sh
npm run typecheck
npm run lint
npm run fmt:check
```

Run `npm run build` after each change to `palette.json`, an association table, `scripts/`,
`upstream/`, `README.md`, `CHANGELOG.md`, `LICENSE`, or `NOTICE`.

### Continuous integration

`.github/workflows/ci.yml` runs the commands above on each push to `main` and on each pull request:

- **test:** `npm test` and `npm run check`.
- **quality:** `typecheck`, `lint`, and `fmt:check`.
- **package:** After the other jobs pass, it runs `npm run package:vscode`. It fails if the
  committed files change. The VSIX is an artifact (`madoe-icons-vsix`).

Each action is pinned to a commit SHA. All jobs use the Node version in `.node-version`.
Dependabot (`.github/dependabot.yml`) updates the actions and the npm packages each week.

## Install: Orca

The plugin has content only. Orca loads it without an approval. Orca 1.4.246 or later is necessary.

1. Install the folder, or load it as a development plugin:

   ```sh
   orca plugin install ~/projects/madoe-icons/orca
   orca plugin dev load ~/projects/madoe-icons/orca
   ```

2. Open the settings of Orca.
3. Select **Madoe Icons Night** or **Madoe Icons Day** as the file icon theme.

Orca has one icon theme setting. It does not change the icon theme with the light and the dark app
theme. Select the icon theme that agrees with your app theme.

## Install: Zed

1. Open the command palette and run `zed: install dev extension`.
2. Select the `zed/` directory of this repository.
3. Set the icon theme in `settings.json`:

   ```json
   "icon_theme": {
     "mode": "system",
     "light": "Madoe Icons Day",
     "dark": "Madoe Icons Night"
   }
   ```

Zed changes between the two icon themes with the light and the dark mode.

## Install: VS Code

1. Package the extension. Bun is necessary for this step only.

   ```sh
   npm run package:vscode
   ```

   This runs the build, then runs `bunx @vscode/vsce package` in `vscode/`. The result is
   `dist/madoe-icons-<version>.vsix`. Nothing is published.

2. Install the package:

   ```sh
   code --install-extension dist/madoe-icons-0.1.0.vsix
   ```

3. Run `Preferences: File Icon Theme` and select **Madoe Icons**.

VS Code has one icon theme setting, so the extension has one icon theme. It shows the Night icons
with a dark color theme and the Day icons with a light color theme. The theme has no
`highContrast` section.

## How each platform matches a name

| Subject                  | Orca                                                   | Zed                               | VS Code                               |
| ------------------------ | ------------------------------------------------------ | --------------------------------- | ------------------------------------- |
| Table                    | `associations.orca.json`                               | `associations.json`               | `associations.json`                   |
| Limit                    | 512 mappings                                           | None                              | None                                  |
| Letter case              | Ignored                                                | Exact                             | Ignored                               |
| Language IDs             | Not available                                          | Not available                     | Available                             |
| Key with a parent folder | Not available                                          | Not available                     | Available (`workflows/yml`)           |
| Longest extension first  | Yes: `Button.test.tsx` matches `test.tsx` before `tsx` | Yes                               | Yes                                   |
| Night and Day            | Two icon themes, one setting                           | Two icon themes, selected by mode | One icon theme with a `light` section |

### Orca

- An icon theme can have 512 mappings. The full table has approximately 1,950.
  `associations.orca.json` uses all 512: 3 generic icons, 110 file names, 197 file extensions, and
  101 folder names. Each folder name uses two mappings, one for the closed folder and one for the
  open folder. To add a mapping, remove a different mapping first. The build stops at 513.
- A file that starts with a dot matches as an extension: `.gitignore` matches `gitignore`. Thus
  some names of the full table are extensions in the Orca table. An extension of the full table
  that is a full file name, such as `jest.config.ts`, is a name in the Orca table.
- A test makes sure that each Orca mapping has the icon that the full table gives.
- Orca removes SVG elements and attributes that are not in its allowlist, and gives no error. A
  test makes sure that the icons use only markup that Orca keeps.

### Zed

- Zed compares a name with exact case, and the tables are lowercase. The Zed port gives each name
  in three forms: `readme.md`, `Readme.md`, and `README.md`. Folder names get the same forms:
  `controllers`, `Controllers`, and `CONTROLLERS`. A name with a different mix of cases, such as
  `CMakeLists.txt`, does not match.
- A name that does not start with a letter has one form.

### VS Code

- The theme has the language IDs of the full table. A file with no name or extension match gets
  the icon of its language.
- The workspace root folder shows the source folder icon, as in Charmed Icons.

## Differences from the upstream mapping

Each mapping of the full table is in the upstream tables, with these exceptions:

| Mapping                                          | Icon       | Reason                                                                               |
| ------------------------------------------------ | ---------- | ------------------------------------------------------------------------------------ |
| `.oxlintrc.json`, `.oxfmtrc.json`                | config     | Added. Madoe and this repository use Oxlint and Oxfmt.                               |
| `notice`                                         | license    | Added. A `NOTICE` file is a license document.                                        |
| `action.yml`, `action.yaml`, `ci.yml`, `ci.yaml` | workflow   | Added. Orca and Zed cannot match the `workflows/` path that upstream uses.           |
| folder `obj`, folder `target`                    | dist       | Added. Build output of .NET and of Rust.                                             |
| folder `.changeset`                              | changesets | Added. Upstream has only `.changesets`. The Changesets tool writes `.changeset`.     |
| folder `asset`, folder `assets`                  | assets     | Upstream gives them the image folder icon and does not use the assets icon.          |
| folder `node_modules`                            | node       | Upstream gives `node_modules` the module folder icon and does not use the node icon. |
| `claude.md`, `gemini.md`, `meta-inf`, and others | unchanged  | Lowercase. Upstream has capital letters in five keys, which never match in VS Code.  |

Upstream has one empty file name, which is not in the table. One upstream icon, `css3.svg`, has
no mapping upstream and is not in a port.

The NestJS icons match by extension, as upstream. Thus `user.service.ts` gets the NestJS service
icon in a project that does not use NestJS.

## Orca plugin images

`orca/images/cover.png` is the picture on the plugin card and the plugin page in Orca.
`orca/images/icon.png` is the small tile adjacent to the plugin name. The build writes their SVG
sources to `art/`, with the colors of `palette.json` and the generated Orca icons. The build does
not render the PNG files, and `npm run check` does not check them.

After a change to the palette or the icons, render the pictures with Chrome:

```sh
google-chrome --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=1600,1000 --screenshot=orca/images/cover.png "file://$PWD/art/orca-cover.svg"
google-chrome --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=512,512 --screenshot=orca/images/icon.png "file://$PWD/art/orca-icon.svg"
```

The text uses the Ubuntu Sans font. With a different font, the pictures are different.

## Update the upstream icons

1. Read `upstream/README.md` for the pinned commit.
2. Replace the files in `upstream/charmed-icons/` with the files of the new commit. Do not edit them.
3. Run `npm run build`. Give a role to each new color in `scripts/recolor.ts`.
4. Add the new icons and the new upstream mappings to `associations.json`, in lowercase.
5. Add the most common new mappings to `associations.orca.json`, in the 512 limit.
6. Update the commit and the counts in `upstream/README.md` and `NOTICE`.
7. Run the checks, then render the Orca plugin images.

## License

Madoe Icons is licensed under the [Apache License, Version 2.0](LICENSE). The icon shapes are
adapted from MIT-licensed projects. [NOTICE](NOTICE) has their copyright notices and license texts.
