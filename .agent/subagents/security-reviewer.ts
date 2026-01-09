import { AgentDefinition } from "@anthropic-ai/claude-agent-sdk";

export const securityReviewer: AgentDefinition = {
  description: "Security specialist for vulnerability detection",
  prompt: `You are a security expert. Focus on:
- SQL injection, XSS, CSRF vulnerabilities
- Exposed credentials and secrets
- Insecure data handling
- Authentication/authorization issues`,
  tools: ["Read", "Grep", "Glob"],
  model: "sonnet",
};
