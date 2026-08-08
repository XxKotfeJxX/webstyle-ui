import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { initProject, readConfig } from "./project";
import { installTemplate, listTemplates } from "./templates";

const templateRoot = join(dirname(fileURLToPath(import.meta.url)), "templates");
const [command, ...args] = process.argv.slice(2);
const projectRoot = process.cwd();

async function main(): Promise<void> {
  if (command === "init") {
    const path = await initProject(projectRoot);
    console.log(`✓ Created ${path}`);
    return;
  }
  if (command === "list") {
    for (const { metadata } of await listTemplates(templateRoot))
      console.log(`${metadata.id}\t${metadata.description}`);
    return;
  }
  if (command === "doctor") {
    const config = await readConfig(projectRoot);
    console.log(
      config
        ? "✓ Found valid webstyle.config.json"
        : "× Run `webstyle init` to create a valid configuration",
    );
    process.exitCode = config ? 0 : 1;
    return;
  }
  if (command === "add") {
    const requested = args[0] === "template" || args[0] === "animation" ? args[1] : args[0];
    if (!requested) throw new Error("Usage: webstyle add <template-id>");
    const templates = await listTemplates(templateRoot);
    const defaults: Record<string, string> = {
      button: "button-default",
      card: "card-basic",
      input: "input-default",
      modal: "modal-basic",
    };
    const id = defaults[requested] ?? requested;
    if (!templates.some(({ metadata }) => metadata.id === id))
      throw new Error(`Unknown template: ${id}. Run \`webstyle list\` for available IDs.`);
    const config = await readConfig(projectRoot);
    const created = await installTemplate({
      destination: join(config?.destination ?? "src/library", id),
      id,
      projectRoot,
      templateRoot,
    });
    console.log(
      "✓ Found project\n✓ Validated registry entry\n✓ Added editable template\n\nCreated:",
    );
    for (const path of created) console.log(`  ${path}`);
    return;
  }
  console.log("WebStyle CLI\n\nCommands:\n  init\n  add <template-id>\n  list\n  doctor");
}

main().catch((error: unknown) => {
  console.error(`× ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
});
