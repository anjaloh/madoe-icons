export interface Associations {
  files: Record<string, { names?: string[]; extensions?: string[] }>;
  folders: Record<string, string[]>;
}

export interface OrcaIconTheme {
  schemaVersion: 1;
  icons: { file: string; folder: string; "folder-open": string };
  fileNames: Record<string, string>;
  fileExtensions: Record<string, string>;
  folderNames: Record<string, string>;
  folderNamesExpanded: Record<string, string>;
}

/** Orca refuses an icon theme with more mappings than this. */
export const maxMappings = 512;

const extensionKey = /^[a-z0-9][a-z0-9+._-]{0,31}$/;
// Orca refuses a name with a path separator or a control character.
// oxlint-disable-next-line no-control-regex
const unsafeName = /[\\/\u0000-\u001f]/;

function sorted(entries: Map<string, string>): Record<string, string> {
  return Object.fromEntries([...entries].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));
}

/** Add one key of one map. Orca ignores case, so each key must be lowercase and each key must occur one time. */
function add(map: Map<string, string>, kind: string, key: string, path: string): void {
  if (key !== key.toLowerCase()) throw new Error(`The ${kind} "${key}" is not lowercase`);
  if (key.length === 0 || key.length > 128 || unsafeName.test(key))
    throw new Error(`Orca does not accept the ${kind} "${key}"`);
  if (kind === "file extension" && !extensionKey.test(key))
    throw new Error(`Orca does not accept the file extension "${key}"`);
  if (map.has(key)) throw new Error(`Duplicate ${kind} "${key}"`);
  map.set(key, path);
}

/** Write the Orca icon theme of one variant. `dir` is the icon directory from the plugin root. */
export function iconTheme(associations: Associations, dir: string): OrcaIconTheme {
  const path = (name: string): string => `${dir}/${name}.svg`;
  const fileNames = new Map<string, string>();
  const fileExtensions = new Map<string, string>();
  const folderNames = new Map<string, string>();
  const folderNamesExpanded = new Map<string, string>();
  for (const [icon, { names = [], extensions = [] }] of Object.entries(associations.files)) {
    for (const name of names) add(fileNames, "file name", name, path(icon));
    for (const extension of extensions)
      add(fileExtensions, "file extension", extension, path(icon));
  }
  for (const [icon, names] of Object.entries(associations.folders)) {
    for (const name of names) {
      add(folderNames, "folder name", name, path(`folder_${icon}`));
      // An open folder without an expanded icon shows the generic open folder.
      folderNamesExpanded.set(name, path(`folder_${icon}_open`));
    }
  }
  const theme: OrcaIconTheme = {
    schemaVersion: 1,
    icons: { file: path("_file"), folder: path("_folder"), "folder-open": path("_folder_open") },
    fileNames: sorted(fileNames),
    fileExtensions: sorted(fileExtensions),
    folderNames: sorted(folderNames),
    folderNamesExpanded: sorted(folderNamesExpanded),
  };
  const mappings = iconPaths(theme).length;
  if (mappings > maxMappings)
    throw new Error(`The icon theme has ${mappings} mappings. Orca accepts ${maxMappings}.`);
  return theme;
}

/** Each icon path of a theme, one entry for each mapping. */
export function iconPaths(theme: OrcaIconTheme): string[] {
  return [
    ...Object.values(theme.icons),
    ...Object.values(theme.fileNames),
    ...Object.values(theme.fileExtensions),
    ...Object.values(theme.folderNames),
    ...Object.values(theme.folderNamesExpanded),
  ];
}
