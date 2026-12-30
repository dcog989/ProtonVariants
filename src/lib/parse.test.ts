import { strict as assert } from "node:assert";
import { test } from "node:test";
import { parseEnvVars } from "./parse";

const markdown = [
  "# Example",
  "",
  "See `PROTON_IGNORED` in the notes.",
  "## `PROTON_HEADING`",
  "",
  "- `PROTON_LIST_BOOL=1`: enables the test mode",
  "- `PROTON_LIST_STRING=<name.dll>`: selects a DLL",
  "",
  "| Variable | Values | Default | What it does |",
  "| --- | --- | --- | --- |",
  "| `PROTON_BOOL` | `0` or `1` | Off | Enables **bold** mode. |",
  "| `PROTON_HUD` | `0` or `1` to `5` | Off | Shows a preset. |",
  "| `PROTON_MODE` | `ultra`, `quality` or `performance` | None | Picks a mode. |",
  "| `PROTON_SCALE` | `0.25` to `8.0` | `1.0` | Scales cursors. |",
  "| `PROTON_DIR` | Absolute Linux directory | Unset | Stores caches. |",
  "| `PROTON_COUNT` | Integer | `2` | Sets sharpening. |",
  "| `PROTON_EMPTY` | | Unset | |",
  "",
  "| Old Environment Variable | New Environment Variable | Description |",
  "| --- | --- | --- |",
  "| `PROTON_RETIRED` | `PROTON_REPLACEMENT` | |",
  "",
  "```sh",
  "PROTON_FENCED=1 %command%",
  "```",
].join("\n");

test("parses table and list definitions without prose false positives", () => {
  const options = parseEnvVars(markdown);
  const byName = new Map(options.map((option) => [option.name, option]));

  assert.deepEqual(
    [...byName.keys()],
    [...byName.keys()].sort((a, b) => a.localeCompare(b)),
  );
  for (const fake of ["PROTON_IGNORED", "PROTON_HEADING", "PROTON_FENCED", "PROTON_REPLACEMENT"]) {
    assert.equal(byName.has(fake), false, fake);
  }

  assert.deepEqual(byName.get("PROTON_LIST_BOOL"), {
    name: "PROTON_LIST_BOOL",
    description: "enables the test mode",
    type: "bool",
  });
  assert.equal(byName.get("PROTON_LIST_STRING")?.type, "string");
  assert.deepEqual(byName.get("PROTON_BOOL"), {
    name: "PROTON_BOOL",
    description: "Enables bold mode. Values: 0 or 1",
    type: "bool",
  });
  assert.deepEqual(byName.get("PROTON_HUD"), {
    name: "PROTON_HUD",
    description: "Shows a preset. Values: 0 or 1 to 5",
    type: "string",
  });
  assert.equal(byName.get("PROTON_MODE")?.type, "enum");
  assert.match(byName.get("PROTON_MODE")?.description ?? "", /Values: ultra, quality or performance/);
  assert.equal(byName.get("PROTON_SCALE")?.type, "string");
  assert.equal(byName.get("PROTON_DIR")?.type, "path");
  assert.equal(byName.get("PROTON_COUNT")?.type, "int");
  assert.equal(byName.get("PROTON_EMPTY")?.description, "");
  assert.equal(byName.get("PROTON_RETIRED")?.description, "");

  const again = parseEnvVars(markdown);
  assert.equal(JSON.stringify(options), JSON.stringify(again));
});
