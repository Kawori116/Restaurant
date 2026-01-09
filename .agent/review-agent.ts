/**
 * Unified Code Review Agent
 *
 * Usage:
 *   npm run agent:review [directory] [--format plain|json|full]
 *
 * Formats:
 *   --format plain  (default) Text output, no structured data
 *   --format json   Structured JSON schema output
 *   --format full   Full analysis with subagents, hooks, cost tracking
 */

import { query } from "@anthropic-ai/claude-agent-sdk";
import { reviewSchema, ReviewResult } from "./schemas/review-schema";
import { securityReviewer, testAnalyzer } from "./subagents";
import { auditLogger, blockDangerousCommands } from "./hooks";
import { logCost, getToolSummary } from "./utils/cost-tracker";

type ReviewFormat = "plain" | "json" | "full";

interface ReviewOptions {
  directory: string;
  format: ReviewFormat;
}

function parseArgs(): ReviewOptions {
  const args = process.argv.slice(2);
  let directory = ".";
  let format: ReviewFormat = "plain";

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--format" && args[i + 1]) {
      const f = args[i + 1].toLowerCase();
      if (f === "plain" || f === "json" || f === "full") {
        format = f;
      }
      i++;
    } else if (!args[i].startsWith("--")) {
      directory = args[i];
    }
  }

  return { directory, format };
}

async function reviewPlain(directory: string) {
  console.log(`\n🔍 Code Review (Plain) for: ${directory}\n`);

  for await (const message of query({
    prompt: `Review the code in ${directory} for:
1. Bugs and potential crashes
2. Security vulnerabilities
3. Performance issues
4. Code quality improvements
Be specific about file names and line numbers.`,
    options: {
      model: "opus",
      allowedTools: ["Read", "Glob", "Grep"],
      permissionMode: "bypassPermissions",
      maxTurns: 250,
    },
  })) {
    if (message.type === "assistant") {
      for (const block of message.message.content) {
        if ("text" in block) {
          console.log(block.text);
        } else if ("name" in block) {
          console.log(`\n📁 Using ${block.name}...`);
        }
      }
    }
    if (message.type === "result") {
      if (message.subtype === "success") {
        console.log(`\n✅ Review complete! Cost: $${message.total_cost_usd.toFixed(4)}`);
      } else {
        console.log(`\n❌ Review failed: ${message.subtype}`);
      }
    }
  }
}

async function reviewJson(directory: string) {
  console.log(`\n🔍 Code Review (JSON) for: ${directory}\n`);

  for await (const message of query({
    prompt: `Review the code in ${directory}. Identify all issues.`,
    options: {
      model: "opus",
      allowedTools: ["Read", "Glob", "Grep"],
      permissionMode: "bypassPermissions",
      maxTurns: 250,
      outputFormat: {
        type: "json_schema",
        schema: reviewSchema,
      },
    },
  })) {
    if (message.type === "result" && message.subtype === "success") {
      const review = message.structured_output as ReviewResult;
      printStructuredResults(review);
    }
  }
}

async function reviewFull(directory: string): Promise<ReviewResult | null> {
  console.log(`\n${"=".repeat(50)}`);
  console.log(`🔍 Code Review (Full) - with subagents & hooks`);
  console.log(`📁 Directory: ${directory}`);
  console.log(`${"=".repeat(50)}\n`);

  let result: ReviewResult | null = null;

  for await (const message of query({
    prompt: `Perform a thorough code review of ${directory}.
Analyze all source files for:
1. Bugs and potential runtime errors
2. Security vulnerabilities
3. Performance issues
4. Code quality and maintainability
Be specific with file paths and line numbers where possible.`,
    options: {
      model: "opus",
      allowedTools: ["Read", "Glob", "Grep", "Task"],
      permissionMode: "bypassPermissions",
      maxTurns: 250,
      outputFormat: {
        type: "json_schema",
        schema: reviewSchema,
      },
      agents: {
        "security-scanner": securityReviewer,
        "test-analyzer": testAnalyzer,
      },
      hooks: {
        PreToolUse: [
          { hooks: [auditLogger] },
          { matcher: "Bash", hooks: [blockDangerousCommands] },
        ],
      },
    },
  })) {
    if (message.type === "assistant") {
      for (const block of message.message.content) {
        if ("name" in block) {
          if (block.name === "Task") {
            console.log(`🤖 Delegating to: ${(block.input as any).subagent_type}`);
          } else {
            console.log(`📂 ${block.name}: ${getToolSummary(block)}`);
          }
        }
      }
    }

    if (message.type === "result") {
      if (message.subtype === "success" && message.structured_output) {
        result = message.structured_output as ReviewResult;
        logCost(message);
      } else {
        console.log(`\n❌ Review failed: ${message.subtype}`);
      }
    }
  }

  return result;
}

function printStructuredResults(result: ReviewResult) {
  console.log(`\n${"=".repeat(50)}`);
  console.log(`📊 REVIEW RESULTS`);
  console.log(`${"=".repeat(50)}\n`);

  console.log(`Score: ${result.overallScore}/100`);
  console.log(`Issues Found: ${result.issues.length}\n`);
  console.log(`Summary: ${result.summary}\n`);

  const byCategory = {
    critical: result.issues.filter((i) => i.severity === "critical"),
    high: result.issues.filter((i) => i.severity === "high"),
    medium: result.issues.filter((i) => i.severity === "medium"),
    low: result.issues.filter((i) => i.severity === "low"),
  };

  for (const [severity, issues] of Object.entries(byCategory)) {
    if (issues.length === 0) continue;

    const icon =
      severity === "critical"
        ? "🔴"
        : severity === "high"
          ? "🟠"
          : severity === "medium"
            ? "🟡"
            : "🟢";

    console.log(`\n${icon} ${severity.toUpperCase()} (${issues.length})`);
    console.log("-".repeat(30));

    for (const issue of issues) {
      const location = issue.line ? `${issue.file}:${issue.line}` : issue.file;
      console.log(`\n[${issue.category}] ${location}`);
      console.log(`   ${issue.description}`);
      if (issue.suggestion) {
        console.log(`   💡 ${issue.suggestion}`);
      }
    }
  }
}

async function main() {
  const { directory, format } = parseArgs();

  console.log(`Format: ${format}`);

  switch (format) {
    case "plain":
      await reviewPlain(directory);
      break;
    case "json":
      await reviewJson(directory);
      break;
    case "full":
      const result = await reviewFull(directory);
      if (result) {
        printStructuredResults(result);
      }
      break;
  }
}

main().catch(console.error);
