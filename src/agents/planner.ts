import { askLLM } from "../utils/openai";

export async function plannerAgent(task: string) {
  const prompt = `
你是一个高级软件架构师。

请将以下需求拆解为开发任务：

${task}

输出：
1. 技术方案
2. 文件结构
3. 开发步骤
4. 风险点
`;

  return await askLLM(prompt);
}
