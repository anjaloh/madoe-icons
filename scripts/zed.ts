import { type Associations, folderIcon, folderOpenIcon, generic } from "./associations.ts";
import type { Variant } from "./palette.ts";

interface DirectoryIcons {
  collapsed: string;
  expanded: string;
}

export interface ZedIconTheme {
  name: string;
  appearance: "dark" | "light";
  directory_icons: DirectoryIcons;
  named_directory_icons: Record<string, DirectoryIcons>;
  file_stems: Record<string, string>;
  file_suffixes: Record<string, string>;
  file_icons: Record<string, { path: string }>;
}

/**
 * Zed compares a name with exact case, and the association tables are lowercase.
 * Give a name in lowercase, with a capital first letter, and with a capital stem: `readme.md`, `Readme.md`, `README.md`.
 */
export function caseVariants(name: string): string[] {
  if (!/^[a-z]/.test(name)) return [name];
  const dot = name.indexOf(".");
  const stem = dot === -1 ? name : name.slice(0, dot);
  return [
    ...new Set([
      name,
      name[0]!.toUpperCase() + name.slice(1),
      stem.toUpperCase() + name.slice(stem.length),
    ]),
  ];
}

// Zed has no key with a parent folder. Such a key of VS Code can not match in Zed.
const usable = (key: string): boolean => !key.includes("/");

/** Export one variant as a Zed icon theme. Zed resolves an icon path from the extension root. */
export function zedIconTheme(associations: Associations, variant: Variant): ZedIconTheme {
  const path = (name: string): string => `./icons/${variant.id}/${name}.svg`;
  const theme: ZedIconTheme = {
    name: variant.title,
    appearance: variant.appearance,
    directory_icons: { collapsed: path(generic.folder), expanded: path(generic.folderOpen) },
    named_directory_icons: {},
    file_stems: {},
    file_suffixes: {},
    // Zed shows the `default` icon for a file that has no association.
    file_icons: { default: { path: path(generic.file) } },
  };
  for (const [icon, { names = [], extensions = [] }] of Object.entries(associations.files)) {
    theme.file_icons[icon] = { path: path(icon) };
    for (const name of names.filter(usable).flatMap(caseVariants)) theme.file_stems[name] = icon;
    for (const extension of extensions.filter(usable)) theme.file_suffixes[extension] = icon;
  }
  for (const [icon, names] of Object.entries(associations.folders)) {
    const icons = { collapsed: path(folderIcon(icon)), expanded: path(folderOpenIcon(icon)) };
    for (const name of names.filter(usable).flatMap(caseVariants))
      theme.named_directory_icons[name] = icons;
  }
  return theme;
}
