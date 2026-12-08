import assert from "node:assert/strict";
import { test } from "node:test";
import type { Associations } from "./associations.ts";
import { iconPaths, iconTheme, maxMappings } from "./orca.ts";

const associations: Associations = {
  files: {
    typescript: { extensions: ["ts"] },
    "typescript-def": { extensions: ["d.ts"] },
    node: { names: ["package.json", ".nvmrc"] },
  },
  folders: { source: ["src"], test: ["tests", "__tests__"] },
};

test("iconTheme maps each key to the icon path of the variant", () => {
  assert.deepEqual(iconTheme(associations, "icons/night"), {
    schemaVersion: 1,
    icons: {
      file: "icons/night/_file.svg",
      folder: "icons/night/_folder.svg",
      "folder-open": "icons/night/_folder_open.svg",
    },
    fileNames: {
      ".nvmrc": "icons/night/node.svg",
      "package.json": "icons/night/node.svg",
    },
    fileExtensions: {
      "d.ts": "icons/night/typescript-def.svg",
      ts: "icons/night/typescript.svg",
    },
    folderNames: {
      __tests__: "icons/night/folder_test.svg",
      src: "icons/night/folder_source.svg",
      tests: "icons/night/folder_test.svg",
    },
    folderNamesExpanded: {
      __tests__: "icons/night/folder_test_open.svg",
      src: "icons/night/folder_source_open.svg",
      tests: "icons/night/folder_test_open.svg",
    },
  });
});

test("iconPaths has one entry for each mapping", () => {
  assert.equal(iconPaths(iconTheme(associations, "icons/day")).length, 3 + 2 + 2 + 3 + 3);
});

test("iconTheme refuses the keys that Orca refuses", () => {
  const files = (entry: Associations["files"][string]): Associations => ({
    files: { a: entry },
    folders: {},
  });
  assert.throws(
    () => iconTheme(files({ names: ["README.md"] }), "i"),
    /"README.md" is not lowercase/,
  );
  assert.throws(
    () => iconTheme(files({ names: ["src/a.ts"] }), "i"),
    /does not accept the file name/,
  );
  assert.throws(() => iconTheme(files({ names: [""] }), "i"), /does not accept the file name/);
  assert.throws(
    () => iconTheme(files({ extensions: [".ts"] }), "i"),
    /does not accept the file extension "\.ts"/,
  );
  assert.throws(
    () => iconTheme({ files: {}, folders: { a: ["a/b"] } }, "i"),
    /does not accept the folder name/,
  );
});

test("iconTheme refuses a key that occurs two times", () => {
  assert.throws(
    () =>
      iconTheme(
        { files: { a: { extensions: ["ts"] }, b: { extensions: ["ts"] } }, folders: {} },
        "i",
      ),
    /Duplicate file extension "ts"/,
  );
  assert.throws(
    () => iconTheme({ files: {}, folders: { a: ["src"], b: ["src"] } }, "i"),
    /Duplicate folder name "src"/,
  );
});

test("iconTheme refuses more mappings than Orca accepts", () => {
  const extensions = Array.from({ length: maxMappings - 3 }, (_, index) => `e${index}`);
  assert.equal(
    iconPaths(iconTheme({ files: { a: { extensions } }, folders: {} }, "i")).length,
    512,
  );
  assert.throws(
    () => iconTheme({ files: { a: { extensions: [...extensions, "more"] } }, folders: {} }, "i"),
    /has 513 mappings\. Orca accepts 512\./,
  );
});
