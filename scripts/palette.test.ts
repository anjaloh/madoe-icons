import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { color, contrast, type Hue, mix, paint, type Variant } from "./palette.ts";

const palette: { variants: Variant[] } = JSON.parse(
  await readFile(new URL("../palette.json", import.meta.url), "utf8"),
);
const hues: Hue[] = [
  "blue",
  "purple",
  "red",
  "magenta",
  "orange",
  "yellow",
  "green",
  "seafoam",
  "teal",
];
const night: Variant = {
  id: "night",
  title: "Night",
  appearance: "dark",
  colors: {
    editorBackground: "#000000",
    text: "#ffffff",
    editorForeground: "#cccccc",
    textMuted: "#888888",
    textAccent: "#0000ff",
    syntaxKeyword: "#8800ff",
    error: "#ff0000",
  },
};
const day: Variant = {
  ...night,
  appearance: "light",
  colors: { ...night.colors, editorBackground: "#ffffff", text: "#000000" },
};

test("mix gives the share of the second color", () => {
  assert.equal(mix("#000000", "#ffffff", 0), "#000000");
  assert.equal(mix("#000000", "#ffffff", 1), "#ffffff");
  assert.equal(mix("#102030", "#30a0f0", 0.5), "#206090");
});

test("contrast is the WCAG ratio", () => {
  assert.equal(contrast("#000000", "#ffffff"), 21);
  assert.equal(contrast("#ffffff", "#000000"), 21);
  assert.equal(contrast("#777777", "#777777"), 1);
});

test("an unknown token stops the build", () => {
  assert.throws(() => color(night, "missing"), /Unknown color token "missing" in Night/);
  assert.throws(() => paint(night, ["green", "base"]), /Unknown color token "success"/);
});

test("a role resolves to a Madoe color or to a mix of two Madoe colors", () => {
  assert.equal(paint(night, "text"), "#ffffff");
  assert.equal(paint(night, "foreground"), "#cccccc");
  assert.equal(paint(night, "generic"), "#aaaaaa");
  assert.equal(paint(night, ["blue", "base"]), "#0000ff");
  assert.equal(paint(night, ["magenta", "base"]), "#c40080");
});

test("a tint goes to the text color, a pale shade to light, and a deep shade to dark", () => {
  assert.equal(paint(night, ["blue", "tint"]), "#6666ff");
  assert.equal(paint(day, ["blue", "tint"]), "#000099");
  assert.equal(paint(night, ["blue", "pale"]), "#9999ff");
  assert.equal(paint(day, ["blue", "pale"]), "#9999ff");
  assert.equal(paint(night, ["blue", "deep"]), "#000066");
  assert.equal(paint(day, ["blue", "deep"]), "#000066");
});

for (const variant of palette.variants) {
  const sidebar = color(variant, "panelBackground");

  test(`${variant.title}: each accent and each tint has 3:1 on the sidebar`, () => {
    for (const hue of hues)
      for (const shade of ["base", "tint"] as const) {
        const ratio = contrast(paint(variant, [hue, shade]), sidebar);
        assert.ok(ratio >= 3, `${hue} ${shade} is ${ratio.toFixed(2)}:1`);
      }
  });

  test(`${variant.title}: the generic icons have 3:1 on the sidebar at 70% opacity`, () => {
    const painted = mix(sidebar, paint(variant, "generic"), 0.7);
    assert.ok(contrast(painted, sidebar) >= 3);
  });
}
