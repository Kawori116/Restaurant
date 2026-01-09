// Utility for tracking and displaying costs

export function logCost(message: any) {
  if (message.type === "result" && message.subtype === "success") {
    console.log(`\\n💰 Cost Summary:`);
    console.log(`   Total: $${message.total_cost_usd.toFixed(4)}`);
    console.log(`   Tokens:`, message.usage);

    // Per-model breakdown (useful with subagents)
    if (message.modelUsage) {
      console.log(`\\n   By Model:`);
      for (const [model, usage] of Object.entries(message.modelUsage)) {
        const u = usage as { costUSD: number };
        console.log(`   - ${model}: $${u.costUSD.toFixed(4)}`);
      }
    }
  }
}

export function getToolSummary(block: any): string {
  const input = block.input || {};
  switch (block.name) {
    case "Read":
      return input.file_path || "file";
    case "Glob":
      return input.pattern || "pattern";
    case "Grep":
      return `"${input.pattern}" in ${input.path || "."}`;
    default:
      return "";
  }
}
