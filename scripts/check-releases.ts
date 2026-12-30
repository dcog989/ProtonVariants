import { parseEnvVars } from "../src/lib/parse";
import { fetchReadme } from "../src/lib/readme";
import { fetchVariantRelease } from "../src/lib/releases";
import { VARIANTS } from "../src/lib/variants";
import { compareRelease, loadPreviousData, optionsDiffer } from "./changes";

const DATA_FILE = "src/data/proton.json";

async function main() {
  const previous = loadPreviousData(DATA_FILE);
  const prevById = new Map(previous.map((v) => [v.id, v]));
  const updated: string[] = [];

  for (const ref of VARIANTS) {
    const stored = prevById.get(ref.id);
    // A README edit without a release still changes the scraped data, so check
    // both the release tag and the README's conditional-fetch validators.
    const [release, readme] = await Promise.all([fetchVariantRelease(ref), fetchReadme(ref.readmeUrl, stored)]);
    const options = readme.changed ? parseEnvVars(readme.markdown) : (stored?.options ?? []);

    const { tagChanged, dateChanged } = compareRelease(release, stored);
    const readmeChanged = readme.changed && optionsDiffer(options, stored);

    if (release && tagChanged) {
      updated.push(ref.id);
      console.log(`[new] ${ref.id}: ${stored?.release ?? "(none)"} -> ${release.tag}`);
    } else if (release && dateChanged) {
      updated.push(ref.id);
      console.log(`[date] ${ref.id}: ${release.tag} (${release.publishedAt})`);
    } else if (readmeChanged) {
      updated.push(ref.id);
      console.log(`[readme] ${ref.id}: README content changed`);
    } else {
      console.log(`[ok] ${ref.id}: ${release?.tag ?? "none"}`);
    }
  }

  if (updated.length > 0) {
    console.log(`UPDATE ${updated.join(",")}`);
  } else {
    console.log("NO_CHANGE");
  }
}

main().catch((err) => {
  console.error("Release check failed:", err);
  process.exit(1);
});
