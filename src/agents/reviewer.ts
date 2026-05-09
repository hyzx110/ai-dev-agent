import { askLLM } from "../utils/openai";

export async function reviewerAgent(code: string) {
  const prompt = `
请审查以下代码：

${code}

检查：
1. Bug
2. 安全问题
3. 性能问题
4. 可维护性
`;

  return await askLLM(prompt);
}
