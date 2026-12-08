import {
  type Associations,
  folderIcon,
  folderOpenIcon,
  generic,
  iconNames,
} from "./associations.ts";
import type { Variant } from "./palette.ts";

interface IconMaps {
  file: string;
  folder: string;
  folderExpanded: string;
  rootFolder: string;
  rootFolderExpanded: string;
  languageIds: Record<string, string>;
  fileExtensions: Record<string, string>;
  fileNames: Record<string, string>;
  folderNames: Record<string, string>;
  folderNamesExpanded: Record<string, string>;
}

export interface VscodeIconTheme extends IconMaps {
  iconDefinitions: Record<string, { iconPath: string }>;
  light: IconMaps;
}

// VS Code has one icon theme setting. The `light` section gives a light color theme the icons of the light variant.
const lightSuffix = "_light";

function maps(associations: Associations, suffix: string): IconMaps {
  const id = (icon: string): string => `${icon}${suffix}`;
  const result: IconMaps = {
    file: id(generic.file),
    folder: id(generic.folder),
    folderExpanded: id(generic.folderOpen),
    // The workspace root shows the source folder icon, as in Charmed Icons.
    rootFolder: id(folderIcon("source")),
    rootFolderExpanded: id(folderOpenIcon("source")),
    languageIds: {},
    fileExtensions: {},
    fileNames: {},
    folderNames: {},
    folderNamesExpanded: {},
  };
  for (const [icon, { languages = [], names = [], extensions = [] }] of Object.entries(
    associations.files,
  )) {
    for (const language of languages) result.languageIds[language] = id(icon);
    for (const name of names) result.fileNames[name] = id(icon);
    for (const extension of extensions) result.fileExtensions[extension] = id(icon);
  }
  for (const [icon, names] of Object.entries(associations.folders)) {
    for (const name of names) {
      result.folderNames[name] = id(folderIcon(icon));
      result.folderNamesExpanded[name] = id(folderOpenIcon(icon));
    }
  }
  return result;
}

/** Export one VS Code file icon theme: the dark variant, and the light variant for light color themes. */
export function vscodeIconTheme(
  associations: Associations,
  dark: Variant,
  light: Variant,
): VscodeIconTheme {
  const iconDefinitions: VscodeIconTheme["iconDefinitions"] = {};
  // VS Code resolves an icon path from the directory of the theme file.
  for (const name of iconNames(associations)) {
    iconDefinitions[name] = { iconPath: `../icons/${dark.id}/${name}.svg` };
    iconDefinitions[`${name}${lightSuffix}`] = { iconPath: `../icons/${light.id}/${name}.svg` };
  }
  return {
    iconDefinitions,
    ...maps(associations, ""),
    light: maps(associations, lightSuffix),
  };
}
