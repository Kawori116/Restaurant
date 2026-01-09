import { AgentDefinition } from "@anthropic-ai/claude-agent-sdk";

export const testAnalyzer: AgentDefinition = {
  description: "Test coverage and quality analyzer",
  prompt: `You are a testing expert. Analyze:
- Test coverage gaps
- Missing edge cases
- Test quality and reliability
- Suggestions for additional tests`,
  tools: ["Read", "Grep", "Glob"],
  model: "haiku",
};
