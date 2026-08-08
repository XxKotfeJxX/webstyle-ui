import { isRecord } from "@webstyle/shared";

export const templateCategories = [
  "button",
  "card",
  "input",
  "navigation",
  "modal",
  "hero",
  "motion",
] as const;
export type TemplateCategory = (typeof templateCategories)[number];
export type TemplateFramework = "html" | "react";

export interface TemplateMetadata {
  category: TemplateCategory;
  dependencies: string[];
  description: string;
  documentation: string;
  files: string[];
  frameworks: TemplateFramework[];
  id: string;
  name: string;
  preview: string;
  requiredPackages: Record<string, string>;
  requiresMotion: boolean;
  schemaVersion: 1;
  tags: string[];
  version: string;
}

export interface RegistryIndex {
  entries: TemplateMetadata[];
  generatedAt: string;
  name: string;
  schemaVersion: 1;
}

const safeRelativePath = /^(?![./\\])(?!.*(?:^|[\\/])\.\.(?:[\\/]|$))[a-zA-Z0-9_.\-/]+$/;
const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const semverPattern = /^\d+\.\d+\.\d+$/;

function stringArray(value: unknown, field: string): string[] {
  if (!Array.isArray(value) || !value.every((item) => typeof item === "string")) {
    throw new TypeError(`${field} must be an array of strings`);
  }
  return [...new Set(value)];
}

export function parseTemplateMetadata(value: unknown): TemplateMetadata {
  if (!isRecord(value)) throw new TypeError("Template metadata must be an object");
  const string = (field: string): string => {
    const result = value[field];
    if (typeof result !== "string" || !result)
      throw new TypeError(`${field} must be a non-empty string`);
    return result;
  };
  if (value.schemaVersion !== 1) throw new TypeError("Unsupported template schemaVersion");
  const id = string("id");
  const category = string("category");
  const version = string("version");
  const files = stringArray(value.files, "files");
  if (!idPattern.test(id)) throw new TypeError("id must use lowercase kebab-case");
  if (!templateCategories.includes(category as TemplateCategory))
    throw new TypeError("Unknown template category");
  if (!semverPattern.test(version)) throw new TypeError("version must be valid SemVer");
  if (!files.every((file) => safeRelativePath.test(file)))
    throw new TypeError("files contains an unsafe path");
  if (!isRecord(value.requiredPackages)) throw new TypeError("requiredPackages must be an object");
  if (typeof value.requiresMotion !== "boolean")
    throw new TypeError("requiresMotion must be boolean");
  const frameworks = stringArray(value.frameworks, "frameworks");
  if (!frameworks.every((item) => item === "html" || item === "react"))
    throw new TypeError("Unknown framework");

  return {
    category: category as TemplateCategory,
    dependencies: stringArray(value.dependencies, "dependencies"),
    description: string("description"),
    documentation: string("documentation"),
    files,
    frameworks,
    id,
    name: string("name"),
    preview: string("preview"),
    requiredPackages: Object.fromEntries(
      Object.entries(value.requiredPackages).map(([name, range]) => {
        if (typeof range !== "string")
          throw new TypeError(`Package range for ${name} must be a string`);
        return [name, range];
      }),
    ),
    requiresMotion: value.requiresMotion,
    schemaVersion: 1,
    tags: stringArray(value.tags, "tags"),
    version,
  };
}

export async function loadRegistry(
  url: URL | string,
  fetcher: typeof fetch = fetch,
): Promise<RegistryIndex> {
  const response = await fetcher(url);
  if (!response.ok) throw new Error(`Registry request failed with ${String(response.status)}`);
  const value: unknown = await response.json();
  if (
    !isRecord(value) ||
    value.schemaVersion !== 1 ||
    typeof value.name !== "string" ||
    !Array.isArray(value.entries)
  ) {
    throw new TypeError("Invalid registry index");
  }
  return {
    entries: value.entries.map(parseTemplateMetadata),
    generatedAt: typeof value.generatedAt === "string" ? value.generatedAt : "unknown",
    name: value.name,
    schemaVersion: 1,
  };
}
