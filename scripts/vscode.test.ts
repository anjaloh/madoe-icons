import assert from "node:assert/strict";
import { test } from "node:test";
import type { Associations } from "./associations.ts";
import type { Variant } from "./palette.ts";
import { vscodeIconTheme } from "./vscode.ts";

const variant = (id: string, appearance: Variant["appearance"]): Variant => ({
  id,
  title: id,
  appearance,
  colors: {},
});
const associations: Associations = {
  files: {
    typescript: { languages: ["typescript"], extensions: ["ts"] },
    node: { names: ["package.json"] },
    workflow: { extensions: ["workflows/yml"] },
  },
  folders: { source: ["src"] },
};
const theme = vscodeIconTheme(associations, variant("night", "dark"), variant("day", "light"));

test("each icon has a definition for the dark and for the light variant", () => {
  assert.deepEqual(theme.iconDefinitions["typescript"], {
    iconPath: "../icons/night/typescript.svg",
  });
  assert.deepEqual(theme.iconDefinitions["typescript_light"], {
    iconPath: "../icons/day/typescript.svg",
  });
  assert.deepEqual(Object.keys(theme.iconDefinitions).sort(), [
    "_file",
    "_file_light",
    "_folder",
    "_folder_light",
    "_folder_open",
    "_folder_open_light",
    "folder_source",
    "folder_source_light",
    "folder_source_open",
    "folder_source_open_light",
    "node",
    "node_light",
    "typescript",
    "typescript_light",
    "workflow",
    "workflow_light",
  ]);
});

test("the dark maps refer to the dark definitions", () => {
  const { iconDefinitions: _, light: __, ...dark } = theme;
  assert.deepEqual(dark, {
    file: "_file",
    folder: "_folder",
    folderExpanded: "_folder_open",
    rootFolder: "folder_source",
    rootFolderExpanded: "folder_source_open",
    languageIds: { typescript: "typescript" },
    fileExtensions: { ts: "typescript", "workflows/yml": "workflow" },
    fileNames: { "package.json": "node" },
    folderNames: { src: "folder_source" },
    folderNamesExpanded: { src: "folder_source_open" },
  });
});

test("the light section has each map with the light definitions", () => {
  assert.deepEqual(theme.light, {
    file: "_file_light",
    folder: "_folder_light",
    folderExpanded: "_folder_open_light",
    rootFolder: "folder_source_light",
    rootFolderExpanded: "folder_source_open_light",
    languageIds: { typescript: "typescript_light" },
    fileExtensions: { ts: "typescript_light", "workflows/yml": "workflow_light" },
    fileNames: { "package.json": "node_light" },
    folderNames: { src: "folder_source_light" },
    folderNamesExpanded: { src: "folder_source_open_light" },
  });
});
