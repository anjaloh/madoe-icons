import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { test } from "node:test";
import type { VscodeIconTheme } from "./vscode.ts";
import type { ZedIconTheme } from "./zed.ts";

const root = new URL("../", import.meta.url);

test("each icon path of the Zed icon themes is a file in the extension", async () => {
  const family: { themes: ZedIconTheme[] } = JSON.parse(
    await readFile(new URL("zed/icon_themes/madoe-icons.json", root), "utf8"),
  );
  assert.deepEqual(
    family.themes.map((theme) => theme.appearance),
    ["dark", "light"],
  );
  for (const theme of family.themes) {
    const paths = [
      ...Object.values(theme.directory_icons),
      ...Object.values(theme.named_directory_icons).flatMap((icons) => Object.values(icons)),
      ...Object.values(theme.file_icons).map((definition) => definition.path),
    ];
    for (const path of new Set(paths)) await access(new URL(`zed/${path}`, root));
    // Each icon type of a name or a suffix must have a definition.
    for (const type of [...Object.values(theme.file_stems), ...Object.values(theme.file_suffixes)])
      assert.ok(type in theme.file_icons, type);
  }
});

test("each icon of the VS Code icon theme has a definition and a file in the extension", async () => {
  const theme: VscodeIconTheme = JSON.parse(
    await readFile(new URL("vscode/themes/madoe-icons-icon-theme.json", root), "utf8"),
  );
  for (const { iconPath } of Object.values(theme.iconDefinitions))
    await access(new URL(`vscode/themes/${iconPath}`, root));
  for (const maps of [theme, theme.light]) {
    const ids = [
      maps.file,
      maps.folder,
      maps.folderExpanded,
      maps.rootFolder,
      maps.rootFolderExpanded,
      ...Object.values(maps.languageIds),
      ...Object.values(maps.fileExtensions),
      ...Object.values(maps.fileNames),
      ...Object.values(maps.folderNames),
      ...Object.values(maps.folderNamesExpanded),
    ];
    for (const id of new Set(ids)) assert.ok(id in theme.iconDefinitions, id);
  }
});
