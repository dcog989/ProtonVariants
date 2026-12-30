export type OptionType = "bool" | "string" | "int" | "enum" | "path" | "unknown";

export interface RuntimeOption {
  name: string;
  description: string;
  type: OptionType;
}

export interface RuntimeOptionView extends RuntimeOption {
  unique: boolean;
}

export interface Variant {
  id: string;
  options: RuntimeOption[];
  scrapedAt: string;
  etag?: string;
  lastModified?: string;
  release?: string;
  releaseDate?: string;
}

interface VariantRefBase {
  id: string;
  displayName: string;
  description: string;
  repoUrl: string;
  readmeUrl: string;
}

/** A variant reads its release from a release feed or from git tags, never both. */
export type VariantRef = VariantRefBase & ({ feedUrl: string; tagsUrl?: never } | { tagsUrl: string; feedUrl?: never });
