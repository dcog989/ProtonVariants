import type { OptionType, RuntimeOption } from "./types";

const BOOL_NAME =
  /^(?:PROTON_|WINE_|WAYLANDDRV_)?(?:NO_|USE_|ENABLE_|DISABLE_|HIDE_|SET_|FORCE_|PREFER_|EMULATE_|ALLOW_|REQUIRE_|DO_NOT_|DUMP_|WAIT_)/;
const BOOL_VALUE = /^(?:0|1|true|false|on|off|set|unset)(?:\s*(?:,|or|\/|\|)\s*(?:0|1|true|false|on|off|set|unset))*$/i;
const PATH_VALUE = /\b(?:path|paths|directory|directories|folder|file path|path to)\b/i;
const INT_VALUE =
  /^(?:integer|int|number|positive integer|positive channel count(?: or 0)?|channel count(?: or 0)?|count|fps)\b/i;
const INT_RANGE = /^\s*\d+\s*(?:-|–|to)\s*\d+\s*$/i;
const ENUM_GENERIC = /\b(?:such as|items?|comma[- ]separated|ordered|list|string|flags?|topology|optionally)\b/i;
const PATH_TEXT = /\b(?:directory|directories|file path|absolute path|path to|path fragment)\b/i;
const STRING_TEXT =
  /\b(?:set to a string|string of|separated string|separated|identifier|locale|filename|widthxheight|app id|name of|monitor name)\b|can be specified by supplying/i;
const ENUM_TEXT =
  /\bpossible values?\b|\baccepted values?\b|\bone of\b|\beither\b.*\bor\b|\bsupported values?\b|\ballowed values?\b/i;
const INT_TEXT = /\binteger value\b|\bnumber of\b|\bpositive channel count\b|\bchannel count\b|\bfps\b|\bframe rate\b/i;
const BOOL_TEXT =
  /\b(?:do not|don't|enable|enables|enabled|disable|disables|disabled|toggle|toggles|on\/off|set to `?(?:0|1|true|false)`?|when set|if set|if enabled|enabled by default|disabled by default|on by default|off by default)\b|^(?:use|set|delay|wait|write)\b|\buse [^.]* instead of\b/i;

interface ParsedVariable {
  name: string;
  assigned?: string;
}

interface TableColumns {
  name: number;
  description: number;
  values?: number;
}

export function parseEnvVars(markdown: string): RuntimeOption[] {
  const lines = markdown.split(/\r?\n/);
  const fenced = fenceMask(lines);
  const options = new Map<string, RuntimeOption>();

  // Tables are authoritative definitions, so read them before prose.
  for (let i = 0; i < lines.length; i++) {
    if (fenced[i] || !isTableRow(lines[i]) || i + 1 >= lines.length || !isTableSeparator(lines[i + 1])) continue;
    const columns = tableColumns(splitTableRow(lines[i]));
    let j = i + 2;
    while (j < lines.length && !fenced[j] && isTableRow(lines[j])) {
      if (!isTableSeparator(lines[j]) && columns) {
        addTableRow(options, splitTableRow(lines[j]), columns);
      }
      j++;
    }
    i = j - 1;
  }

  // Prose only counts as a definition when it is a list item naming a variable
  // token, such as "- `PROTON_FOO=1`: description".
  for (let i = 0; i < lines.length; i++) {
    if (fenced[i] || isHeading(lines[i]) || isTableRow(lines[i])) continue;
    const match = lines[i].match(/^\s*(?:[-*+]|\d+\.)\s+(.+)$/);
    if (!match) continue;
    const firstLine = match[1].trim();
    const variables = extractVariables(firstLine);
    if (variables.length === 0) continue;

    const parts = [firstLine];
    let j = i + 1;
    while (j < lines.length && /^\s+\S/.test(lines[j])) {
      if (fenced[j] || isHeading(lines[j]) || isTableRow(lines[j]) || isTableSeparator(lines[j])) break;
      if (/^\s*(?:[-*+]|\d+\.)\s+/.test(lines[j])) break;
      parts.push(lines[j].trim());
      j++;
    }
    const description = cleanProseDescription(parts.join(" "));
    for (const { name, assigned } of variables) {
      addOption(options, name, description, "", assigned);
    }
  }

  return [...options.values()].sort((a, b) => a.name.localeCompare(b.name));
}

function addTableRow(options: Map<string, RuntimeOption>, cells: string[], columns: TableColumns): void {
  const variables = extractVariables(cells[columns.name] ?? "");
  if (variables.length === 0) return;
  const description = stripMarkdown(cells[columns.description] ?? "");
  const values = columns.values === undefined ? "" : stripMarkdown(cells[columns.values] ?? "");
  for (const { name, assigned } of variables) {
    addOption(options, name, description, values, assigned);
  }
}

function addOption(
  options: Map<string, RuntimeOption>,
  name: string,
  description: string,
  values: string,
  assigned?: string,
): void {
  if (options.has(name)) return;
  const type = inferType(name, description, values, assigned);
  const withValues = values && !description.toLowerCase().includes(values.toLowerCase());
  const fullDescription = withValues ? [description, `Values: ${values}`].filter(Boolean).join(" ") : description;
  options.set(name, { name, description: fullDescription, type });
}

function inferType(name: string, description: string, values: string, assigned?: string): OptionType {
  if (assigned === "" && !values) return "string";
  const valueText = [values, assigned].filter(Boolean).join(", ");
  if (valueText) return inferFromValues(valueText);

  const text = description.toLowerCase();
  if (STRING_TEXT.test(text)) return "string";
  if (INT_TEXT.test(text)) return "int";
  if (PATH_TEXT.test(text)) return "path";
  if (BOOL_TEXT.test(text)) return "bool";
  if (ENUM_TEXT.test(text)) return "enum";
  if (BOOL_NAME.test(name)) return "bool";
  return "unknown";
}

function inferFromValues(values: string): OptionType {
  const normalized = values.toLowerCase().trim();
  if (BOOL_VALUE.test(normalized)) return "bool";
  if (PATH_VALUE.test(normalized)) return "path";
  if (INT_VALUE.test(normalized) || INT_RANGE.test(normalized)) return "int";
  if (/\bto\b/.test(normalized) && /\d/.test(normalized)) return "string";
  if (!ENUM_GENERIC.test(normalized) && /,|\bor\b|\|/.test(normalized)) return "enum";
  return "string";
}

function tableColumns(header: string[]): TableColumns | undefined {
  const clean = header.map((cell) => stripMarkdown(cell).toLowerCase());
  const name = clean.findIndex((cell) => /\bvariables?\b/.test(cell));
  if (name === -1) return undefined;
  const description = clean.findIndex((cell) => /\bdescription\b|\bwhat it does\b/.test(cell));
  const values = clean.findIndex((cell) => /^values?$/.test(cell));
  return {
    name,
    description: description === -1 ? header.length - 1 : description,
    ...(values === -1 ? {} : { values }),
  };
}

function extractVariables(text: string): ParsedVariable[] {
  const result: ParsedVariable[] = [];
  for (const content of formattedSpans(text)) {
    const match = content.trim().match(/^([A-Z][A-Z0-9_]{2,})(?:=(.*))?$/);
    if (!match) continue;
    result.push({ name: match[1], ...(match[2] !== undefined ? { assigned: match[2] } : {}) });
  }
  return result;
}

function formattedSpans(text: string): string[] {
  const spans: string[] = [];
  const pattern = /`([^`]+)`|\*\*([^*]+)\*\*|<tt>([^<]+)<\/tt>/gi;
  for (const match of text.matchAll(pattern)) {
    spans.push(match[1] ?? match[2] ?? match[3]);
  }
  return spans;
}

function cleanProseDescription(text: string): string {
  return stripMarkdown(text)
    .replace(/^[A-Z][A-Z0-9_]{2,}(?:=[^\s:]+)?\s*[:\-–—]\s*/, "")
    .replace(/\s+/g, " ")
    .trim();
}

function stripMarkdown(text: string): string {
  return text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/<tt>([^<]+)<\/tt>/gi, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/\\([|*_`])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function fenceMask(lines: string[]): boolean[] {
  const mask = new Array<boolean>(lines.length).fill(false);
  let fence: string | undefined;
  for (let i = 0; i < lines.length; i++) {
    const match = lines[i].match(/^\s*(`{3,}|~{3,})/);
    if (match) {
      const marker = match[1];
      if (!fence) {
        fence = marker;
        mask[i] = true;
        continue;
      }
      if (marker[0] === fence[0] && marker.length >= fence.length) {
        fence = undefined;
        mask[i] = true;
        continue;
      }
    }
    mask[i] = fence !== undefined;
  }
  return mask;
}

function isHeading(line: string): boolean {
  return /^\s{0,3}#{1,6}\s/.test(line);
}

function isTableSeparator(line: string): boolean {
  return /^\s*\|?[\s:|-]+\|?\s*$/.test(line) && line.includes("-");
}

function isTableRow(line: string): boolean {
  const trimmed = line.trim();
  return trimmed.startsWith("|") && trimmed.split("|").length > 2;
}

function splitTableRow(line: string): string[] {
  const cells: string[] = [];
  let current = "";
  let inCode = false;
  const trimmed = line.trim();
  for (let i = 0; i < trimmed.length; i++) {
    const char = trimmed[i];
    if (char === "`") {
      inCode = !inCode;
      current += char;
      continue;
    }
    if (char === "|" && !inCode && trimmed[i - 1] !== "\\") {
      cells.push(current.trim());
      current = "";
      continue;
    }
    current += char;
  }
  cells.push(current.trim());
  if (cells[0] === "") cells.shift();
  if (cells[cells.length - 1] === "") cells.pop();
  return cells;
}
