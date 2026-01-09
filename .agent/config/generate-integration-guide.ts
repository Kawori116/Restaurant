/**
 * Integration Guide Generator
 *
 * Generates docs/INTEGRATIONS-GUIDE.md with installation
 * commands, configuration examples, and usage patterns.
 */

import { CollectedSuggestions } from "./collect-suggestions";
import { IntegrationSuggestion } from "./integration-suggestions";

/**
 * Generate the complete INTEGRATIONS-GUIDE.md content
 */
export function generateIntegrationGuide(
  suggestions: CollectedSuggestions,
  projectName: string
): string {
  const lines: string[] = [];

  // Header
  lines.push(`# Integrations Guide for ${projectName}`);
  lines.push("");
  lines.push(
    "This guide contains recommended MCP servers, plugins, and skills based on your project configuration."
  );
  lines.push("");
  lines.push("---");
  lines.push("");

  // Table of Contents
  lines.push("## Table of Contents");
  lines.push("");
  if (suggestions.byType.mcp_server.length > 0) {
    lines.push("- [MCP Servers](#mcp-servers)");
  }
  if (suggestions.byType.plugin.length > 0) {
    lines.push("- [Claude Code Plugins](#claude-code-plugins)");
  }
  if (suggestions.byType.skill.length > 0) {
    lines.push("- [Recommended Skills](#recommended-skills)");
  }
  lines.push("- [Quick Install](#quick-install)");
  lines.push("");
  lines.push("---");
  lines.push("");

  // MCP Servers Section
  if (suggestions.byType.mcp_server.length > 0) {
    lines.push("## MCP Servers");
    lines.push("");
    lines.push(
      "Add these to your `.claude/settings.json` (project) or `~/.claude/settings.json` (user):"
    );
    lines.push("");

    suggestions.byType.mcp_server.forEach((s) => {
      lines.push(`### ${s.name}`);
      lines.push("");
      lines.push(`> ${s.description}`);
      lines.push("");

      if (s.priority === "recommended") {
        lines.push("**Priority:** Recommended");
        lines.push("");
      }

      if (s.configExample) {
        lines.push("**Configuration:**");
        lines.push("");
        lines.push("```json");
        lines.push(s.configExample.trim());
        lines.push("```");
        lines.push("");
      }

      if (s.usageExample) {
        lines.push("**Usage:**");
        lines.push("");
        lines.push("```typescript");
        lines.push(s.usageExample.trim());
        lines.push("```");
        lines.push("");
      }

      if (s.documentation) {
        lines.push(`**Documentation:** [${s.documentation}](${s.documentation})`);
        lines.push("");
      }

      lines.push("---");
      lines.push("");
    });
  }

  // Plugins Section
  if (suggestions.byType.plugin.length > 0) {
    lines.push("## Claude Code Plugins");
    lines.push("");
    lines.push("Install via Claude Code CLI:");
    lines.push("");

    suggestions.byType.plugin.forEach((s) => {
      lines.push(`### ${s.name}`);
      lines.push("");
      lines.push(`> ${s.description}`);
      lines.push("");

      if (s.priority === "recommended") {
        lines.push("**Priority:** Recommended");
        lines.push("");
      }

      if (s.installCmd) {
        lines.push("**Install:**");
        lines.push("");
        lines.push("```bash");
        lines.push(s.installCmd);
        lines.push("```");
        lines.push("");
      }

      if (s.claudeCodeCmd) {
        lines.push("**Available Commands:**");
        lines.push("");
        lines.push(`\`${s.claudeCodeCmd}\``);
        lines.push("");
      }

      if (s.documentation) {
        lines.push(`**Documentation:** [${s.documentation}](${s.documentation})`);
        lines.push("");
      }

      lines.push("---");
      lines.push("");
    });
  }

  // Skills Section
  if (suggestions.byType.skill.length > 0) {
    lines.push("## Recommended Skills");
    lines.push("");
    lines.push("Skills provide specialized context for Claude. They are loaded from:");
    lines.push("- `.claude/skills/` (project-specific)");
    lines.push("- `~/.claude/skills/` (user-wide)");
    lines.push("");

    suggestions.byType.skill.forEach((s) => {
      lines.push(`### ${s.name}`);
      lines.push("");
      lines.push(`> ${s.description}`);
      lines.push("");

      if (s.priority === "recommended") {
        lines.push("**Priority:** Recommended");
      } else {
        lines.push("**Priority:** Optional");
      }
      lines.push("");

      lines.push("**Setup:**");
      lines.push("");
      lines.push(`Create \`.claude/skills/${s.name}/SKILL.md\` with the skill definition.`);
      lines.push("");
      lines.push("---");
      lines.push("");
    });
  }

  // Quick Install Section
  lines.push("## Quick Install");
  lines.push("");

  // All Plugins
  const pluginCmds = suggestions.byType.plugin
    .filter((s) => s.installCmd)
    .map((s) => s.installCmd!);

  if (pluginCmds.length > 0) {
    lines.push("### Install All Recommended Plugins");
    lines.push("");
    lines.push("Run these commands in your terminal:");
    lines.push("");
    lines.push("```bash");
    pluginCmds.forEach((cmd) => lines.push(cmd));
    lines.push("```");
    lines.push("");
  }

  // Combined MCP Config
  const mcpServers = suggestions.byType.mcp_server.filter((s) => s.configExample);
  if (mcpServers.length > 0) {
    lines.push("### Combined MCP Configuration");
    lines.push("");
    lines.push("Add this to `.claude/settings.json`:");
    lines.push("");
    lines.push("```json");

    const combinedConfig: Record<string, unknown> = {};

    mcpServers.forEach((s) => {
      if (s.configExample) {
        try {
          const parsed = JSON.parse(s.configExample);
          if (parsed.mcpServers) {
            Object.assign(combinedConfig, parsed.mcpServers);
          }
        } catch {
          // Skip invalid JSON
        }
      }
    });

    lines.push(JSON.stringify({ mcpServers: combinedConfig }, null, 2));
    lines.push("```");
    lines.push("");
  }

  // Claude Code CLI Alternative
  lines.push("### Using Claude Code CLI");
  lines.push("");
  lines.push("Alternatively, use Claude Code CLI to add MCP servers:");
  lines.push("");
  lines.push("```bash");
  lines.push("# Add shadcn MCP server");
  lines.push('claude mcp add shadcn -- npx -y "@anthropic-ai/shadcn-mcp"');
  lines.push("");
  lines.push("# List configured servers");
  lines.push("claude mcp list");
  lines.push("```");
  lines.push("");

  // Footer
  lines.push("---");
  lines.push("");
  lines.push("_Generated by setup-runner based on your SETUP.md configuration._");
  lines.push("");
  lines.push("For more information:");
  lines.push("- [Claude Code Documentation](https://docs.anthropic.com/claude-code)");
  lines.push("- [MCP Servers](https://github.com/anthropics)");
  lines.push("- [shadcn/ui](https://ui.shadcn.com)");

  return lines.join("\n");
}

/**
 * Get the output file path for the guide
 */
export function getGuideOutputPath(projectRoot: string): string {
  return `${projectRoot}/docs/INTEGRATIONS-GUIDE.md`;
}
