import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { test } from "node:test";
import { type Associations, iconNames } from "./associations.ts";

const root = new URL("../", import.meta.url);
const load = async (file: string): Promise<Associations> =>
  JSON.parse(await readFile(new URL(file, root), "utf8"));
const full = await load("associations.json");
const orca = await load("associations.orca.json");
const upstream = new Set(await readdir(new URL("upstream/charmed-icons/icons", root)));

/** Key to icon for one kind of key. A key that occurs two times fails the test. */
function index(
  table: Associations,
  kind: "languages" | "names" | "extensions",
): Map<string, string> {
  const map = new Map<string, string>();
  for (const [icon, entry] of Object.entries(table.files))
    for (const key of entry[kind] ?? []) {
      assert.ok(!map.has(key), `${kind} "${key}" occurs two times`);
      map.set(key, icon);
    }
  return map;
}

function folderIndex(table: Associations): Map<string, string> {
  const map = new Map<string, string>();
  for (const [icon, names] of Object.entries(table.folders))
    for (const name of names) {
      assert.ok(!map.has(name), `folder "${name}" occurs two times`);
      map.set(name, icon);
    }
  return map;
}

const names = index(full, "names");
const extensions = index(full, "extensions");
const folders = folderIndex(full);

test("each key of the full table occurs one time", () => {
  index(full, "languages");
});

// VS Code and Orca ignore case, and the Zed port adds the case variants. A key with a capital letter never matches in VS Code.
test("each name of the full table is lowercase and not empty", () => {
  for (const key of [...names.keys(), ...extensions.keys(), ...folders.keys()]) {
    assert.notEqual(key, "");
    assert.equal(key, key.toLowerCase());
  }
});

test("each icon of the full table is an upstream icon", () => {
  for (const name of iconNames(full)) assert.ok(upstream.has(`${name}.svg`), name);
});

test("each upstream icon is in the full table, except the icon that has no upstream association", () => {
  const used = new Set(iconNames(full).map((name) => `${name}.svg`));
  assert.deepEqual(
    [...upstream].filter((file) => !used.has(file)),
    ["css3.svg"],
  );
});

// In Orca, a name that starts with a dot can be an extension key, and an extension of VS Code can be a name.
test("each Orca mapping has the icon that the full table gives", () => {
  for (const [icon, entry] of Object.entries(orca.files)) {
    for (const name of entry.names ?? [])
      assert.equal(names.get(name) ?? extensions.get(name), icon, `file name ${name}`);
    for (const extension of entry.extensions ?? [])
      assert.equal(
        extensions.get(extension) ?? names.get(`.${extension}`),
        icon,
        `file extension ${extension}`,
      );
  }
  for (const [icon, list] of Object.entries(orca.folders))
    for (const name of list) assert.equal(folders.get(name), icon, `folder ${name}`);
});
