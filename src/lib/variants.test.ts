import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { VARIANTS } from "./variants";

test("README lists every variant repository", () => {
  const readme = readFileSync(new URL("../../README.md", import.meta.url), "utf8");
  for (const ref of VARIANTS) {
    assert.ok(readme.includes(`<${ref.repoUrl}>`), `README is missing <${ref.repoUrl}> for ${ref.id}`);
  }
});
