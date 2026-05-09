import { runCommand } from "../utils/shell";

export async function executorAgent() {
  return await runCommand("echo Running tests...");
}
