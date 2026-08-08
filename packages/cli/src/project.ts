import { access, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

export interface WebStyleConfig {
  destination: string;
  registries: string[];
  schemaVersion: 1;
}

export async function initProject(projectRoot: string): Promise<string> {
  const path = join(projectRoot, "webstyle.config.json");
  try {
    await access(path);
    throw new Error("webstyle.config.json already exists; it was not overwritten");
  } catch (error) {
    if (error instanceof Error && error.message.includes("not overwritten")) throw error;
  }
  const config: WebStyleConfig = {
    schemaVersion: 1,
    destination: "src/library",
    registries: ["official"],
  };
  await writeFile(path, `${JSON.stringify(config, null, 2)}\n`);
  return path;
}

export async function readConfig(projectRoot: string): Promise<WebStyleConfig | null> {
  try {
    const value: unknown = JSON.parse(
      await readFile(join(projectRoot, "webstyle.config.json"), "utf8"),
    );
    if (!value || typeof value !== "object") return null;
    const config = value as Partial<WebStyleConfig>;
    if (
      config.schemaVersion !== 1 ||
      typeof config.destination !== "string" ||
      !Array.isArray(config.registries)
    )
      return null;
    return config as WebStyleConfig;
  } catch {
    return null;
  }
}
