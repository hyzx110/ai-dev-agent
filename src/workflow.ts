import chalk from "chalk";

import { plannerAgent } from "./agents/planner";
import { coderAgent } from "./agents/coder";
import { reviewerAgent } from "./agents/reviewer";
import { qaAgent } from "./agents/qa";
import { executorAgent } from "./agents/executor";

export async function runWorkflow(task: string) {
  console.log(chalk.blue("[1] Planner Agent"));

  const plan = await plannerAgent(task);

  console.log(chalk.green("[2] Coding Agent"));

  const code = await coderAgent(plan || "");

  console.log(chalk.yellow("[3] Reviewer Agent"));

  const review = await reviewerAgent(code || "");

  console.log(chalk.magenta("[4] QA Agent"));

  const tests = await qaAgent(code || "");

  console.log(chalk.cyan("[5] Execute"));

  const result = await executorAgent();

  return {
    plan,
    code,
    review,
    tests,
    result,
  };
}
