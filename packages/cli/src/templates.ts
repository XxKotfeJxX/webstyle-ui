import { access, copyFile, mkdir, readdir, readFile } from "node:fs/promises";
import { dirname, isAbsolute, join, relative, resolve } from "node:path";

import { parseTemplateMetadata, type TemplateMetadata } from "@webstyle/registry";

export interface TemplateRecord {
  directory: string;
  metadata: TemplateMetadata;
}

export interface InstallTemplateOptions {
  destination?: string;
  force?: boolean;
  id: string;
  projectRoot: string;
  templateRoot: string;
}

export function assertProjectPath(projectRoot: string, candidate: string): string {
  const root = resolve(projectRoot);
  const target = resolve(root, candidate);
  const pathFromRoot = relative(root, target);
  if (!pathFromRoot || pathFromRoot.startsWith("..") || isAbsolute(pathFromRoot)) {
    throw new Error(`Refusing unsafe destination outside the project: ${candidate}`);
  }
  return target;
}

export async function listTemplates(templateRoot: string): Promise<TemplateRecord[]> {
  const records: TemplateRecord[] = [];
  for (const category of await readdir(templateRoot, { withFileTypes: true })) {
    if (!category.isDirectory()) continue;
    const categoryRoot = join(templateRoot, category.name);
    for (const variant of await readdir(categoryRoot, { withFileTypes: true })) {
      if (!variant.isDirectory()) continue;
      const directory = join(categoryRoot, variant.name);
      const metadata = parseTemplateMetadata(
        JSON.parse(await readFile(join(directory, "meta.json"), "utf8")),
      );
      records.push({ directory, metadata });
    }
  }
  return records.sort((left, right) => left.metadata.id.localeCompare(right.metadata.id));
}

export async function installTemplate(options: InstallTemplateOptions): Promise<string[]> {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(options.id))
    throw new Error("Template ID must use kebab-case");
  const templates = await listTemplates(options.templateRoot);
  const record = templates.find(({ metadata }) => metadata.id === options.id);
  if (!record) throw new Error(`Unknown template: ${options.id}`);
  const destinationRoot = assertProjectPath(
    options.projectRoot,
    options.destination ?? `src/library/${record.metadata.id}`,
  );
  try {
    await access(destinationRoot);
    if (!options.force)
      throw new Error(
        `Destination already exists: ${relative(options.projectRoot, destinationRoot)}`,
      );
  } catch (error) {
    if (error instanceof Error && error.message.startsWith("Destination already exists"))
      throw error;
  }

  const created: string[] = [];
  for (const file of record.metadata.files) {
    const source = resolve(record.directory, file);
    if (relative(record.directory, source).startsWith(".."))
      throw new Error(`Registry entry contains unsafe path: ${file}`);
    const target = assertProjectPath(
      options.projectRoot,
      relative(options.projectRoot, join(destinationRoot, file)),
    );
    await mkdir(dirname(target), { recursive: true });
    await copyFile(source, target);
    created.push(relative(options.projectRoot, target).replaceAll("\\", "/"));
  }
  return created;
}
