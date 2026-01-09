/**
 * Claude Agent SDK - Quickstart Example
 *
 * A minimal working example to verify the SDK is configured correctly.
 * Run with: npx tsx .agent/quickstart.ts
 */

import { query } from "@anthropic-ai/claude-agent-sdk";

async function main() {
  console.log("Claude Agent SDK - Quickstart\n");
  console.log("Testing connection and basic functionality...\n");

  try {
    for await (const message of query({
      prompt:
        "List the TypeScript files in the src/core/security/ folder and briefly describe what each one does.",
      options: {
        // Only allow read operations for this test
        allowedTools: ["Glob", "Read"],
        cwd: process.cwd(),
        // Use Claude Code preset to load CLAUDE.md
        systemPrompt: {
          type: "preset",
          preset: "claude_code",
        },
        // Load project settings from CLAUDE.md
        settingSources: ["project"] as ["project"],
        // Limit turns for quick test
        maxTurns: 5,
      },
    })) {
      // Type assertion for SDK messages
      const msg = message as Record<string, unknown>;

      // Handle different message types
      if (msg.type === "system" && msg.subtype === "init") {
        console.log(`Session ID: ${msg.session_id}\n`);
      }

      if (msg.type === "assistant" && msg.content) {
        const content = msg.content as Array<{ type: string; text?: string }>;
        for (const block of content) {
          if (block.type === "text" && block.text) {
            process.stdout.write(block.text);
          }
        }
      }

      if (msg.type === "tool_use") {
        console.log(`\n[Using tool: ${msg.name}]\n`);
      }

      if (msg.type === "result") {
        console.log("\n\n--- Quickstart Complete ---");
        console.log("SDK is configured and working correctly!");
      }
    }
  } catch (error) {
    console.error("\n--- Error ---");

    if (error instanceof Error) {
      if (error.message.includes("API key")) {
        console.error("API Key Error: Make sure ANTHROPIC_API_KEY is set.");
        console.error("Set it in .env.local or export it in your shell:");
        console.error("  export ANTHROPIC_API_KEY=your_key_here");
      } else {
        console.error(error.message);
      }
    } else {
      console.error(error);
    }

    process.exit(1);
  }
}

main();
