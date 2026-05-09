import { askLLM } from "../utils/openai";

export async function qaAgent(code: string) {
  const prompt = `
为以下代码生成测试：

${code}

要求：
- 使用 Jest
- 覆盖主要逻辑
- 包含边界情况
`;

  return await askLLM(prompt);
}
