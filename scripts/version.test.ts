import assert from "node:assert/strict";
import { dirname } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { manifestVersions, sameVersion, tomlVersion } from "./version.ts";

test("tomlVersion reads the top-level version", () => {
  assert.equal(tomlVersion('id = "a"\nversion = "1.2.3"\nschema_version = 1\n'), "1.2.3");
  assert.throws(() => tomlVersion('schema_version = 1\n[x]\n  version = "1.0.0"\n'), /No version/);
});

test("sameVersion gives the shared version and refuses different versions", () => {
  assert.equal(sameVersion({ a: "1.0.0", b: "1.0.0" }), "1.0.0");
  assert.throws(
    () => sameVersion({ a: "1.0.0", b: "1.1.0" }),
    /Versions differ: a 1\.0\.0, b 1\.1\.0/,
  );
});

test("each manifest of the repository has the same version", async () => {
  const versions = await manifestVersions(dirname(dirname(fileURLToPath(import.meta.url))));
  assert.deepEqual(Object.keys(versions), [
    "package.json",
    "vscode/package.json",
    "orca/orca-plugin.json",
    "zed/extension.toml",
  ]);
  sameVersion(versions);
});
