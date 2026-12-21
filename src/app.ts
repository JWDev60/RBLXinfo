#!/usr/bin/env tsx

import { CliArgsSchema } from "./types/cli";
import { getGroup } from "./modules/group";

async function main() {
  const args = parseCliArgs();

  try {
    switch (args.type) {
      case "group":
        await handleGroup(args.id);
        break;

      // Future modules go here
      // case 'user': ...
      
      default:
        console.error(`Unknown resource type: ${args.type}`);
        process.exit(1);
    }
  } catch (err) {
    console.error("Fatal error:", (err as Error).message);
    process.exit(1);
  }
}

function parseCliArgs(): CliArgsSchema {
  const argv = process.argv.slice(2);

  let type: string | undefined;
  let id: string | undefined;

  for (const arg of argv) {
    if (arg.startsWith("--type=")) {
      type = arg.split("=")[1];
    } else if (arg.startsWith("--id=")) {
      id = arg.split("=")[1];
    }
  }

  if (!type || !id) {
    console.error("Usage: app.ts --type=<resource> --id=<identifier>");
    process.exit(1);
  }

  return { type, id };
}

async function handleGroup(id: string) {
  const result = await getGroup(id);
  if (result) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.error("No data found for group ID:", id);
    process.exit(1);
  }
}

main();