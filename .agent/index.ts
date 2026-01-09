/**
 * Claude Agent SDK Entry Point
 *
 * Correctly implements:
 * - Session resume (continue same session)
 * - Session fork (branch to new session)
 *
 * Key insight: forkSession is a boolean used WITH resume.
 * When forking, the SDK returns a NEW session ID.
 */

import { query } from "@anthropic-ai/claude-agent-sdk";
import {
  securityHooks,
  designHooks,
  contextHooks,
  mockValidationHooks,
  uiuxValidationHooks,
  styleTokenHooks,
  lintPreventionHooks,
} from "./hooks";
import { getSessionManager, type AgentSession } from "./sessions/session-manager";

// Re-export hooks
export {
  securityHooks,
  designHooks,
  contextHooks,
  mockValidationHooks,
  uiuxValidationHooks,
  styleTokenHooks,
  lintPreventionHooks,
} from "./hooks";
export { SessionManager, getSessionManager, type AgentSession } from "./sessions/session-manager";
export { runSetup, type SetupRunnerOptions } from "./setup-runner";

/**
 * Merge multiple hook configurations
 * Combines PreToolUse, PostToolUse, SessionStart, SessionEnd hooks
 */
function mergeHooks(...hookConfigs: Array<Record<string, unknown[]>>) {
  const merged: Record<string, unknown[]> = {};

  for (const config of hookConfigs) {
    for (const [key, hooks] of Object.entries(config)) {
      if (!merged[key]) {
        merged[key] = [];
      }
      merged[key].push(...hooks);
    }
  }

  return merged;
}

/**
 * Combined hooks: security + design + context + mock validation + UI/UX validation + style tokens + lint prevention
 */
const combinedHooks = mergeHooks(
  securityHooks,
  designHooks,
  contextHooks,
  mockValidationHooks,
  uiuxValidationHooks,
  styleTokenHooks,
  lintPreventionHooks
);

/**
 * Agent configuration options
 */
export interface AgentConfig {
  /** The prompt to send to the agent */
  prompt: string;
  /** Feature name for session tracking */
  feature?: string;
  /** Resume an existing session (continues same session ID) */
  resumeSessionId?: string;
  /** Fork from resumed session (creates NEW session ID) - requires resumeSessionId */
  fork?: boolean;
  /** Maximum number of turns before stopping */
  maxTurns?: number;
  /** Allowed tools (defaults to safe set) */
  allowedTools?: string[];
  /** Enable cost tracking */
  trackCost?: boolean;
  /** Model to use */
  model?: "claude-sonnet-4-5" | "claude-opus-4-5";
}

/**
 * Default allowed tools - safe set for development
 * Includes "Skill" to enable .claude/skills/ invocation
 */
const DEFAULT_ALLOWED_TOOLS = [
  "Read",
  "Write",
  "Edit",
  "Glob",
  "Grep",
  "Bash",
  "LSP",
  "Skill", // Enable .claude/skills/ discovery and invocation
];

/**
 * Run the Claude agent with security hooks and session management
 */
export async function runAgent(config: AgentConfig) {
  const sessionManager = getSessionManager();
  let currentSessionId: string | undefined;
  let totalTokens = 0;

  // CRITICAL: forkSession is a boolean used WITH resume
  // When true AND resuming, SDK returns a NEW session ID
  const options = {
    resume: config.resumeSessionId,
    forkSession: config.resumeSessionId ? (config.fork ?? false) : false,
    systemPrompt: {
      type: "preset" as const,
      preset: "claude_code" as const,
    },
    // Load skills from both project (.claude/skills/) and user (~/.claude/skills/)
    settingSources: ["project", "user"] as ("project" | "user")[],
    // Enable file checkpointing for safe experimentation with rewindFiles()
    enableFileCheckpointing: true,
    hooks: combinedHooks,
    allowedTools: config.allowedTools || DEFAULT_ALLOWED_TOOLS,
    maxTurns: config.maxTurns || 20,
    cwd: process.cwd(),
    model: config.model,
  };

  console.log("\n--- Claude Agent ---");
  console.log(`Feature: ${config.feature || "general"}`);
  if (config.resumeSessionId) {
    console.log(`Resuming session: ${config.resumeSessionId}`);
    if (config.fork) {
      console.log("Mode: Fork (creating new branch)");
    }
  }
  console.log("---\n");

  try {
    for await (const message of query({ prompt: config.prompt, options })) {
      // Type assertion for SDK messages
      const msg = message as Record<string, unknown>;

      // Capture session ID on init
      if (msg.type === "system" && msg.subtype === "init") {
        currentSessionId = msg.session_id as string;

        // Use handleInitMessage for proper fork detection
        // This compares newSessionId with resumedFromId to detect forks
        if (config.feature) {
          const session = sessionManager.handleInitMessage(
            currentSessionId,
            config.resumeSessionId,
            config.feature
          );

          if (session.isForked) {
            console.log(`Forked to new session: ${currentSessionId}`);
          }
        }
      }

      // Track token usage
      if (config.trackCost && msg.usage) {
        const usage = msg.usage as { input_tokens?: number; output_tokens?: number };
        const inputTokens = usage.input_tokens || 0;
        const outputTokens = usage.output_tokens || 0;
        totalTokens += inputTokens + outputTokens;
      }

      // Output assistant messages
      if (msg.type === "assistant" && msg.content) {
        const content = msg.content as Array<{ type: string; text?: string }>;
        for (const block of content) {
          if (block.type === "text" && block.text) {
            process.stdout.write(block.text);
          }
        }
      }

      // Handle tool usage notifications
      if (msg.type === "tool_use") {
        console.log(`\n[Tool: ${msg.name}]`);
      }

      // Handle results
      if (msg.type === "result") {
        console.log("\n\n--- Agent Complete ---");
        if (msg.result) {
          console.log("Result:", msg.result);
        }
      }
    }

    // Update session with final stats
    if (currentSessionId && config.feature) {
      sessionManager.updateActivity(currentSessionId, totalTokens);
    }

    if (config.trackCost) {
      // Rough cost estimate (Claude Sonnet pricing)
      const estimatedCost = totalTokens * 0.00003;
      console.log(`\nTokens used: ${totalTokens}`);
      console.log(`Estimated cost: $${estimatedCost.toFixed(4)}`);
    }

    return { sessionId: currentSessionId, totalTokens };
  } catch (error) {
    console.error("\n--- Agent Error ---");
    console.error(error instanceof Error ? error.message : error);
    throw error;
  }
}

/**
 * Interactive CLI for running the agent
 */
async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log(`
Claude Agent SDK - Development Assistant

Usage:
  npm run agent "your prompt here"
  npm run agent -- --resume <session-id> "prompt"
  npm run agent -- --resume <session-id> --fork "branch prompt"
  npm run agent -- --feature "name" "prompt"

Options:
  --feature <name>     Tag session with feature name
  --resume <id>        Resume existing session (continues it)
  --fork               Fork from resumed session (creates branch)
  --list               List recent sessions
  --max-turns <n>      Maximum turns (default: 20)
  --track-cost         Show token usage and cost estimate
  --model <name>       Model: claude-sonnet-4-5 or claude-opus-4-5

Examples:
  npm run agent "Add logout button"
  npm run agent -- --feature users "Create profile page"
  npm run agent -- --resume abc123 "Continue implementation"
  npm run agent -- --resume abc123 --fork "Try GraphQL instead"
  npm run agent -- --list
`);
    return;
  }

  // Handle --list flag
  if (args.includes("--list")) {
    const sessions = getSessionManager().listRecent(10);

    if (sessions.length === 0) {
      console.log("No recent sessions found.");
    } else {
      console.log("\nRecent Sessions:");
      console.log("-".repeat(70));
      for (const session of sessions) {
        const date = new Date(session.lastActivity).toLocaleDateString();
        const forkIndicator = session.isForked ? " [forked]" : "";
        console.log(
          `  ${session.id.substring(0, 12)}...  ${session.feature.padEnd(20)}  ${date}  (${session.turnCount} turns)${forkIndicator}`
        );
      }
      console.log("-".repeat(70));
    }
    return;
  }

  // Parse arguments
  let feature: string | undefined;
  let resumeSessionId: string | undefined;
  let fork = false;
  let maxTurns = 20;
  let trackCost = false;
  let model: "claude-sonnet-4-5" | "claude-opus-4-5" | undefined;
  const promptParts: string[] = [];

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    if (arg === "--feature" && args[i + 1]) {
      feature = args[++i];
    } else if (arg === "--resume" && args[i + 1]) {
      resumeSessionId = args[++i];
    } else if (arg === "--fork") {
      fork = true;
    } else if (arg === "--max-turns" && args[i + 1]) {
      maxTurns = parseInt(args[++i], 10);
    } else if (arg === "--track-cost") {
      trackCost = true;
    } else if (arg === "--model" && args[i + 1]) {
      model = args[++i] as "claude-sonnet-4-5" | "claude-opus-4-5";
    } else if (!arg.startsWith("--")) {
      promptParts.push(arg);
    }
  }

  const prompt = promptParts.join(" ");

  if (!prompt) {
    console.error("Error: No prompt provided");
    process.exit(1);
  }

  // Validate --fork requires --resume
  if (fork && !resumeSessionId) {
    console.error("Error: --fork requires --resume <session-id>");
    process.exit(1);
  }

  await runAgent({
    prompt,
    feature,
    resumeSessionId,
    fork,
    maxTurns,
    trackCost,
    model,
  });
}

// Run if executed directly
main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
