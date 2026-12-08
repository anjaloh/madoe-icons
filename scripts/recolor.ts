import { paint, type Role, type Variant } from "./palette.ts";

/** The role of each color in the upstream icons. A color that is not here stops the build. */
export const roles: Record<string, Role> = {
  // Charmed Icons base palette (scripts/palettes.ts in the upstream repository).
  "#5d80ff": ["blue", "base"],
  "#4d72f7": ["blue", "base"],
  "#94baff": ["blue", "tint"],
  "#ab7aff": ["purple", "base"],
  "#9b61ff": ["purple", "base"],
  "#bda1ff": ["purple", "tint"],
  "#ff5b78": ["red", "base"],
  "#ff4466": ["red", "base"],
  "#ff8197": ["red", "tint"],
  "#f269a4": ["magenta", "base"],
  "#ff519c": ["magenta", "base"],
  "#ff8cc7": ["magenta", "tint"],
  "#ff845b": ["orange", "base"],
  "#fd7334": ["orange", "base"],
  "#ffa366": ["orange", "tint"],
  "#ffad4c": ["yellow", "base"],
  "#ff9b20": ["yellow", "base"],
  "#ffc076": ["yellow", "tint"],
  "#84d877": ["green", "base"],
  "#7cd379": ["green", "base"],
  "#41c09c": ["seafoam", "base"],
  "#0cb081": ["seafoam", "base"],
  "#7fd2bb": ["seafoam", "tint"],
  "#5cbafd": ["teal", "base"],
  "#30a6f9": ["teal", "base"],
  "#83c2fe": ["teal", "tint"],
  "#eea8e3": ["magenta", "base"],
  "#ffddc8": ["orange", "pale"],
  "#762f35": ["red", "deep"],
  "#354763": ["blue", "deep"],
  "#9595ac": "generic",
  "#7e7e92": "generic",
  "#bebed1": "foreground",
  // Colors outside the base palette, in the upstream Wally icons.
  "#f2c57e": ["yellow", "pale"],
  "#ae3b3b": ["red", "base"],
  "#b46138": ["orange", "base"],
  "#372118": ["orange", "deep"],
  // Colors of the icons that the upstream fork took from Material Icon Theme.
  "#fafafa": "text",
  "#e0e0e0": "text",
  "#448aff": ["blue", "base"],
  "#ff7043": ["orange", "base"],
  "#ff1744": ["red", "base"],
  "#dc2626": ["red", "base"],
  "#f97316": ["orange", "base"],
  "#fbbf24": ["yellow", "base"],
  "#16a34a": ["green", "base"],
  "#4d7c0f": ["green", "tint"],
  "#0d9488": ["seafoam", "base"],
  "#0369a1": ["teal", "base"],
  "#818cf8": ["blue", "base"],
  "#a78bfa": ["purple", "base"],
  "#f472b6": ["magenta", "base"],
};

/** Paint one upstream icon with the colors of a Madoe variant. */
export function recolor(svg: string, variant: Variant, name: string): string {
  // Some upstream icons have a namespace prefix on each element. Orca accepts only a plain <svg> root.
  const plain = svg.replaceAll(/(<\/?)ns0:/g, "$1").replaceAll("xmlns:ns0=", "xmlns=");
  const painted = plain.replaceAll(/#[0-9a-f]{6}\b/gi, (hex) => {
    const role = roles[hex.toLowerCase()];
    if (role === undefined) throw new Error(`Unknown color ${hex} in ${name}`);
    return paint(variant, role);
  });
  return `${painted.trimEnd()}\n`;
}
