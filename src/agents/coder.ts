import { askLLM } from "../utils/openai";

export async function coderAgent(plan: string) {
  const prompt = `
你是高级 TypeScript 工程师。

根据以下开发计划生成代码：

${plan}

要求：
- 输出完整代码
- 使用最佳实践
- 包含错误处理
`;

  return await askLLM(prompt);
}
