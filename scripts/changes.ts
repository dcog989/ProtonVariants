import { readFileSync } from "node:fs";
import type { ReleaseInfo } from "../src/lib/releases";
import type { RuntimeOption, Variant } from "../src/lib/types";

export interface ReleaseChanges {
  tagChanged: boolean;
  dateChanged: boolean;
}

export function loadPreviousData(file: string): Variant[] {
  try {
    return JSON.parse(readFileSync(file, "utf8")) as Variant[];
  } catch {
    return [];
  }
}

export function compareRelease(release: ReleaseInfo | undefined, stored?: Variant): ReleaseChanges {
  return {
    tagChanged: release !== undefined && release.tag !== stored?.release,
    dateChanged: release?.publishedAt !== undefined && release.publishedAt !== stored?.releaseDate,
  };
}

export function optionsDiffer(options: RuntimeOption[], stored?: Variant): boolean {
  return JSON.stringify(options) !== JSON.stringify(stored?.options);
}
