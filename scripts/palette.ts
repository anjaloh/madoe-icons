export interface Variant {
  id: string;
  title: string;
  appearance: "dark" | "light";
  colors: Record<string, string>;
}

export type Hue =
  | "blue"
  | "purple"
  | "red"
  | "magenta"
  | "orange"
  | "yellow"
  | "green"
  | "seafoam"
  | "teal";

/** base: the accent. tint: nearer to the text color. pale: nearer to the lightest neutral. deep: nearer to the darkest neutral. */
export type Shade = "base" | "tint" | "pale" | "deep";

export type Role = "generic" | "foreground" | "text" | readonly [Hue, Shade];

// Madoe has no magenta token. Magenta is an equal mix of the red and the purple of Madoe.
const accents: Record<Exclude<Hue, "magenta">, string> = {
  blue: "textAccent",
  purple: "syntaxKeyword",
  red: "error",
  orange: "syntaxConstant",
  yellow: "warning",
  green: "success",
  seafoam: "syntaxLinkText",
  teal: "syntaxLabel",
};

/** Resolve a color token, so that a role that refers to a missing token fails the build. */
export function color(variant: Variant, token: string): string {
  const value = variant.colors[token];
  if (value === undefined) throw new Error(`Unknown color token "${token}" in ${variant.title}`);
  return value;
}

const channels = (hex: string): number[] =>
  [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16));

/** Mix two six-digit colors. `share` is the part of `to` in the result. */
export function mix(from: string, to: string, share: number): string {
  const target = channels(to);
  return `#${channels(from)
    .map((channel, index) =>
      Math.round(channel + (target[index]! - channel) * share)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
}

function accent(variant: Variant, hue: Hue): string {
  if (hue === "magenta") return mix(accent(variant, "red"), accent(variant, "purple"), 0.5);
  return color(variant, accents[hue]);
}

/** Resolve a role to one color of a Madoe variant. Each result is a Madoe color or a mix of two Madoe colors. */
export function paint(variant: Variant, role: Role): string {
  // The generic file and folder icons are 70% opaque. The muted text color alone is then below 3:1 on the sidebar.
  if (role === "generic")
    return mix(color(variant, "textMuted"), color(variant, "editorForeground"), 0.5);
  if (role === "foreground") return color(variant, "editorForeground");
  if (role === "text") return color(variant, "text");
  const [hue, shade] = role;
  const base = accent(variant, hue);
  const dark = variant.appearance === "dark";
  if (shade === "tint") return mix(base, color(variant, "text"), 0.4);
  if (shade === "pale") return mix(base, color(variant, dark ? "text" : "editorBackground"), 0.6);
  if (shade === "deep") return mix(base, color(variant, dark ? "editorBackground" : "text"), 0.6);
  return base;
}

function luminance(hex: string): number {
  const [r, g, b] = channels(hex).map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

/** WCAG contrast ratio of two six-digit colors. */
export function contrast(a: string, b: string): number {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (high! + 0.05) / (low! + 0.05);
}
