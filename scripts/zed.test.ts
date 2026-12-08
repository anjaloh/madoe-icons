import assert from "node:assert/strict";
import { test } from "node:test";
import type { Associations } from "./associations.ts";
import { caseVariants, zedIconTheme } from "./zed.ts";

const associations: Associations = {
  files: {
    typescript: { languages: ["typescript"], extensions: ["ts"] },
    readme: { names: ["readme.md"] },
    git: { names: [".gitignore"] },
    workflow: { names: ["ci.yml"], extensions: ["workflows/yml"] },
  },
  folders: { source: ["src"], test: ["__tests__"] },
};

test("caseVariants gives the cases that file names have", () => {
  assert.deepEqual(caseVariants("readme.md"), ["readme.md", "Readme.md", "README.md"]);
  assert.deepEqual(caseVariants("license"), ["license", "License", "LICENSE"]);
  assert.deepEqual(caseVariants("docker-compose.override.yml"), [
    "docker-compose.override.yml",
    "Docker-compose.override.yml",
    "DOCKER-COMPOSE.override.yml",
  ]);
  assert.deepEqual(caseVariants("a"), ["a", "A"]);
});

test("caseVariants keeps a name that does not start with a letter", () => {
  assert.deepEqual(caseVariants(".gitignore"), [".gitignore"]);
  assert.deepEqual(caseVariants("__tests__"), ["__tests__"]);
  assert.deepEqual(caseVariants("@types"), ["@types"]);
});

test("zedIconTheme maps names, suffixes, and folders to the icons of the variant", () => {
  const theme = zedIconTheme(associations, {
    id: "day",
    title: "Madoe Icons Day",
    appearance: "light",
    colors: {},
  });
  const source = {
    collapsed: "./icons/day/folder_source.svg",
    expanded: "./icons/day/folder_source_open.svg",
  };
  assert.deepEqual(theme, {
    name: "Madoe Icons Day",
    appearance: "light",
    directory_icons: {
      collapsed: "./icons/day/_folder.svg",
      expanded: "./icons/day/_folder_open.svg",
    },
    named_directory_icons: {
      src: source,
      Src: source,
      SRC: source,
      __tests__: {
        collapsed: "./icons/day/folder_test.svg",
        expanded: "./icons/day/folder_test_open.svg",
      },
    },
    file_stems: {
      "readme.md": "readme",
      "Readme.md": "readme",
      "README.md": "readme",
      ".gitignore": "git",
      "ci.yml": "workflow",
      "Ci.yml": "workflow",
      "CI.yml": "workflow",
    },
    // A key with a parent folder is not in the theme.
    file_suffixes: { ts: "typescript" },
    file_icons: {
      default: { path: "./icons/day/_file.svg" },
      typescript: { path: "./icons/day/typescript.svg" },
      readme: { path: "./icons/day/readme.svg" },
      git: { path: "./icons/day/git.svg" },
      workflow: { path: "./icons/day/workflow.svg" },
    },
  });
});
