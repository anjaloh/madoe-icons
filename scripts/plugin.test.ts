import assert from "node:assert/strict";
import { readdir, readFile, stat } from "node:fs/promises";
import { test } from "node:test";
import { iconPaths, type OrcaIconTheme } from "./theme.ts";

// The limits of Orca for an icon theme (docs/reference/plugin-themes.md in stablyai/orca).
const root = new URL("../", import.meta.url);
const manifest: { contributes: { iconThemes: Array<{ title: string; path: string }> } } =
  JSON.parse(await readFile(new URL("orca-plugin.json", root), "utf8"));

// Orca removes each element and each attribute that is not in these lists, and gives no error
// (src/renderer/src/lib/plugin-icons/plugin-icon-svg.ts in stablyai/orca). The lists here have only
// the names that the icons use. Orca also removes `xml:space`, which has no effect on an icon.
const elements = new Set(["svg", "g", "path", "circle", "rect", "defs", "clipPath", "mask"]);
const attributes = new Set(
  "xmlns xml:space id viewBox width height d x y cx cy r rx fill fill-rule fill-opacity stroke stroke-width stroke-linecap stroke-linejoin opacity clip-path clip-rule mask maskUnits style".split(
    " ",
  ),
);

for (const { title, path } of manifest.contributes.iconThemes) {
  const text = await readFile(new URL(path, root), "utf8");
  const theme: OrcaIconTheme = JSON.parse(text);
  const svgs = [...new Set(iconPaths(theme))];

  test(`${title}: the theme file is in the limits of Orca`, () => {
    assert.ok(Buffer.byteLength(text) <= 64 * 1024);
    assert.ok(iconPaths(theme).length <= 512);
    assert.ok(svgs.length <= 512);
  });

  test(`${title}: each icon is a plain SVG file in the limits of Orca`, async () => {
    let total = 0;
    for (const svg of svgs) {
      const source = await readFile(new URL(svg, root), "utf8");
      assert.match(source, /^<svg[\s>]/, svg);
      assert.ok(Buffer.byteLength(source) <= 64 * 1024, svg);
      total += Buffer.byteLength(source);
    }
    assert.ok(total <= 4 * 1024 * 1024);
  });

  test(`${title}: each icon has only markup that Orca keeps`, async () => {
    for (const svg of svgs) {
      const source = await readFile(new URL(svg, root), "utf8");
      for (const [, name, rest] of source.matchAll(/<([A-Za-z][\w:.-]*)((?:\s[^<>]*)?)>/g)) {
        assert.ok(elements.has(name!), `${svg}: <${name}>`);
        for (const [, attribute, value] of rest!.matchAll(/\s([\w:.-]+)="([^"]*)"/g)) {
          assert.ok(attributes.has(attribute!), `${svg}: ${attribute}`);
          // Orca keeps a url() only when it refers to a part of the same icon.
          if (value!.includes("url(")) assert.match(value!, /^url\(#[\w.-]+\)$/, svg);
        }
      }
    }
  });

  test(`${title}: each named folder has an icon for the open folder`, () => {
    assert.deepEqual(Object.keys(theme.folderNamesExpanded), Object.keys(theme.folderNames));
  });
}

test("the plugin is in the file limits of Orca", async () => {
  let count = 0;
  let bytes = 0;
  for (const entry of await readdir(root, { recursive: true, withFileTypes: true })) {
    const path = `${entry.parentPath}/${entry.name}`;
    if (!entry.isFile() || /\/(node_modules|\.git|\.orca)\//.test(path)) continue;
    count += 1;
    bytes += (await stat(path)).size;
  }
  assert.ok(count <= 2000, `${count} files`);
  assert.ok(bytes <= 50 * 1024 * 1024, `${bytes} bytes`);
});
