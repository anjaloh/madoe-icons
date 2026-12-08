import assert from "node:assert/strict";
import { test } from "node:test";
import type { Variant } from "./palette.ts";
import { recolor } from "./recolor.ts";

const variant: Variant = {
  id: "night",
  title: "Night",
  appearance: "dark",
  colors: {
    editorBackground: "#000000",
    text: "#ffffff",
    editorForeground: "#cccccc",
    textMuted: "#888888",
    textAccent: "#0000ff",
  },
};

test("recolor paints each upstream color, in each letter case", () => {
  const svg = '<svg><path fill="#5D80FF"/><path stroke="#94baff"/><path fill="#BEBED1"/></svg>';
  assert.equal(
    recolor(svg, variant, "a.svg"),
    '<svg><path fill="#0000ff"/><path stroke="#6666ff"/><path fill="#cccccc"/></svg>\n',
  );
});

test("recolor keeps color keywords and the remaining markup", () => {
  const svg = '<svg viewBox="0 0 16 16" fill="none">\n<circle r="1" fill="black"/>\n</svg>\n\n';
  assert.equal(recolor(svg, variant, "a.svg"), `${svg.trimEnd()}\n`);
});

test("recolor removes the namespace prefix that Orca does not accept", () => {
  const svg =
    '<ns0:svg xmlns:ns0="http://www.w3.org/2000/svg"><ns0:path fill="#448aff" d="M0 0"/></ns0:svg>';
  assert.equal(
    recolor(svg, variant, "a.svg"),
    '<svg xmlns="http://www.w3.org/2000/svg"><path fill="#0000ff" d="M0 0"/></svg>\n',
  );
});

test("an unknown color stops the build", () => {
  assert.throws(
    () => recolor('<svg><path fill="#123456"/></svg>', variant, "odd.svg"),
    /Unknown color #123456 in odd\.svg/,
  );
});
