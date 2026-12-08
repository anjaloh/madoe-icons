# Madoe Icons

File and folder icons for [Orca](https://github.com/stablyai/orca) in the colors of the Madoe
theme. The plugin has two icon themes: **Madoe Icons Night** and **Madoe Icons Day**.

The icon shapes come from [Charmed Icons](https://github.com/littensy/charmed-icons) by Littensy.
The build paints each icon with the Madoe palette. See [NOTICE](NOTICE) for the origin and the
license of each part. No trademark, sponsorship, or endorsement of a credited project is implied.

Local-only for now: the repository has no remote, and the plugin is not in a catalog.

![A file tree with Madoe Icons Night on the left and Madoe Icons Day on the right](images/cover.png)

## Use the plugin in Orca

The plugin has content only. Orca loads it without an approval.

1. Load the folder as a development plugin:

   ```sh
   orca plugin dev load ~/projects/madoe-icons
   ```

2. Open the settings of Orca.
3. Select **Madoe Icons Night** or **Madoe Icons Day** as the file icon theme.

Orca has one icon theme setting. It does not change the icon theme with the light and the dark app
theme. Select the icon theme that agrees with your app theme.

To install the folder (`orca plugin install <folder>`), use a copy that has no `node_modules`
directory. An install does not accept the symbolic links that npm puts in `node_modules`. A
development load ignores that directory.

Orca 1.4.246 or later is necessary.

## Where the icons come from

| Part                    | Source                                                                                                                                                                  |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Icon shapes             | [aaa-lt/charmed-icons](https://github.com/aaa-lt/charmed-icons) at commit `477e32c`, MIT. This fork has all 249 icons of Charmed Icons and 16 more.                     |
| The 16 added icons      | [Material Icon Theme](https://github.com/material-extensions/vscode-material-icon-theme), MIT. The fork does not say this. `NOTICE` records the comparison.             |
| Colors                  | Madoe 0.1.0 (`../madoe/palette.json`), Apache-2.0. `palette.json` in this repository has a copy of 14 tokens for each variant.                                          |
| File and folder mapping | The association tables of the fork, reduced to the 512 mappings that Orca accepts. See [Differences from the upstream mapping](#differences-from-the-upstream-mapping). |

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

## Repository layout

| Path                                 | Role                                                                                              |
| ------------------------------------ | ------------------------------------------------------------------------------------------------- |
| `orca-plugin.json`                   | The plugin manifest. Hand-written.                                                                |
| `palette.json`                       | The Madoe colors of each variant. Hand-edited copy of Madoe tokens.                               |
| `associations.json`                  | The file names, file extensions, and folder names of each icon. Hand-edited.                      |
| `upstream/charmed-icons/`            | The 265 upstream icons and their license, unchanged. See `upstream/README.md`.                    |
| `build.ts`                           | Reads the three sources above and writes each generated file.                                     |
| `scripts/palette.ts`                 | Resolves a role to a Madoe color. Mixes colors and calculates contrast.                           |
| `scripts/recolor.ts`                 | The role of each upstream color. Paints one icon.                                                 |
| `scripts/theme.ts`                   | Writes the Orca icon theme file of one variant and applies the limits of Orca.                    |
| `scripts/art.ts`                     | Writes the SVG sources of the plugin cover and the plugin icon.                                   |
| `scripts/*.test.ts`                  | Unit tests, and tests of the generated plugin against the limits of Orca. Run with `node --test`. |
| `icons/night.json`, `icons/day.json` | Generated. The two Orca icon theme files.                                                         |
| `icons/night/`, `icons/day/`         | Generated. 264 painted icons for each variant.                                                    |
| `art/`                               | Generated. SVG sources of the cover and the icon.                                                 |
| `images/`                            | The rendered cover and icon. See [Plugin images](#plugin-images).                                 |
| `LICENSE`, `NOTICE`                  | The license of the project, and the origin and licenses of the adapted material.                  |

The generated files are in Git on purpose. Orca can then load the folder, or install the
repository, without a build step.

## Build, check, and test

Node.js 26 or later is necessary. Node runs the TypeScript files directly, so the build and the
tests need no `npm install`.

```sh
npm run build   # write the generated files
npm run check   # fail if a generated file does not agree with the sources
npm test        # run the tests
orca plugin validate .
```

For development, run `npm install` to get TypeScript, Oxlint, and Oxfmt:

```sh
npm run typecheck
npm run lint
npm run fmt:check
```

Run `npm run build` after each change to `palette.json`, `associations.json`, `scripts/`, or
`upstream/`.

## Limits of Orca that shape the plugin

- An icon theme can have 512 mappings. Charmed Icons has approximately 1,940. `associations.json`
  uses all 512: 3 generic icons, 110 file names, 197 file extensions, and 101 folder names. Each
  folder name uses two mappings, one for the closed folder and one for the open folder.
- Orca has no language IDs and no keys with a parent folder. Thus `.github/workflows/*.yml` cannot
  get the workflow icon by its path.
- Orca tries the longest extension first. `Button.test.tsx` matches `test.tsx` before `tsx`. A file
  that starts with a dot matches as an extension: `.gitignore` matches `gitignore`.
- Orca removes SVG elements and attributes that are not in its allowlist, and gives no error. A
  test makes sure that the icons use only markup that Orca keeps.

To add a mapping, remove a different mapping first. The build stops at 513.

## Differences from the upstream mapping

Each mapping is in the upstream tables, with these exceptions:

| Mapping                                        | Icon       | Reason                                                                               |
| ---------------------------------------------- | ---------- | ------------------------------------------------------------------------------------ |
| `.oxlintrc.json`, `.oxfmtrc.json`              | config     | Added. Madoe and this repository use Oxlint and Oxfmt.                               |
| `notice`                                       | license    | Added. A `NOTICE` file is a license document.                                        |
| `action.yml`, `ci.yml`                         | workflow   | Added. Orca cannot match the `workflows/` path that upstream uses.                   |
| folder `obj`, folder `target`                  | dist       | Added. Build output of .NET and of Rust.                                             |
| folder `.changeset`                            | changesets | Upstream has `.changesets`. The Changesets tool writes `.changeset`.                 |
| folder `assets`                                | assets     | Upstream gives `assets` the image folder icon and does not use the assets icon.      |
| folder `node_modules`                          | node       | Upstream gives `node_modules` the module folder icon and does not use the node icon. |
| `jest.config.ts`, `jest.config.js`             | test       | Upstream has them as extensions. In Orca, a name is necessary.                       |
| `editorconfig`, `prettierrc`, `prettierignore` | config     | Upstream has them as names. As extensions, they match the same files.                |

One upstream icon, `css3.svg`, has no mapping upstream and is not in the plugin.

The NestJS icons match by extension, as upstream. Thus `user.service.ts` gets the NestJS service
icon in a project that does not use NestJS.

## Plugin images

`images/cover.png` is the picture on the plugin card and the plugin page in Orca.
`images/icon.png` is the small tile adjacent to the plugin name. The build writes their SVG
sources to `art/`, with the colors of `palette.json` and the generated icons. The build does not
render the PNG files, and `npm run check` does not check them.

After a change to the palette or the icons, render the pictures with Chrome:

```sh
google-chrome --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=1600,1000 --screenshot=images/cover.png "file://$PWD/art/cover.svg"
google-chrome --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=512,512 --screenshot=images/icon.png "file://$PWD/art/icon.svg"
```

The text uses the Ubuntu Sans font. With a different font, the pictures are different.

## Update the upstream icons

1. Read `upstream/README.md` for the pinned commit.
2. Replace the files in `upstream/charmed-icons/` with the files of the new commit. Do not edit them.
3. Run `npm run build`. Give a role to each new color in `scripts/recolor.ts`.
4. Add the new icons to `associations.json`, in the 512 limit.
5. Update the commit and the counts in `upstream/README.md` and `NOTICE`.
6. Run the checks, then render the plugin images.

## License

Madoe Icons is licensed under the [Apache License, Version 2.0](LICENSE). The icon shapes are
adapted from MIT-licensed projects. [NOTICE](NOTICE) has their copyright notices and license texts.
