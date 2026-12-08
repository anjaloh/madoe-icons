export interface Associations {
  /** Icon name to the VS Code language IDs, the file names, and the file extensions that show it. */
  files: Record<string, { languages?: string[]; names?: string[]; extensions?: string[] }>;
  /** Folder icon name, without the `folder_` prefix, to the folder names that show it. */
  folders: Record<string, string[]>;
}

/** The generic icons. Each platform shows them for a file or a folder that has no association. */
export const generic = { file: "_file", folder: "_folder", folderOpen: "_folder_open" } as const;

export const folderIcon = (icon: string): string => `folder_${icon}`;
export const folderOpenIcon = (icon: string): string => `folder_${icon}_open`;

/** The name of each icon that a table uses, generic icons included. */
export function iconNames(associations: Associations): string[] {
  return [
    ...Object.values(generic),
    ...Object.keys(associations.files),
    ...Object.keys(associations.folders).flatMap((icon) => [
      folderIcon(icon),
      folderOpenIcon(icon),
    ]),
  ];
}
