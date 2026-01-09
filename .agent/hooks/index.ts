/**
 * Hooks Barrel Export
 *
 * Re-exports all hook configurations for easy importing.
 * Usage: import { securityHooks, designHooks } from './hooks';
 */

// Hook configurations
export { securityHooks } from "./security.hooks";
export { designHooks } from "./design.hooks";
export { contextHooks } from "./context.hooks";
export { mockValidationHooks } from "./mock-validation.hooks";
export { uiuxValidationHooks } from "./uiux-validation.hooks";
export { styleTokenHooks } from "./style-token-validation.hooks";
export { lintPreventionHooks } from "./lint-prevention.hooks";

// Utilities
export {
  extractToolInput,
  findFirstMatch,
  findAllMatches,
  type ExtractedToolInput,
  type ExtractToolInputOptions,
} from "./utils";

import { HookCallback, PreToolUseHookInput } from "@anthropic-ai/claude-agent-sdk";

// Audit logger - logs all tool usage
export const auditLogger: HookCallback = async (input, toolUseId, { signal }) => {
  if (input.hook_event_name === "PreToolUse") {
    const preInput = input as PreToolUseHookInput;
    console.log(`[AUDIT] ${new Date().toISOString()} - ${preInput.tool_name}`);
  }
  return {};
};

// Block dangerous bash commands
export const blockDangerousCommands: HookCallback = async (input, toolUseId, { signal }) => {
  if (input.hook_event_name === "PreToolUse") {
    const preInput = input as PreToolUseHookInput;
    if (preInput.tool_name === "Bash") {
      const command = (preInput.tool_input as any).command || "";
      if (command.includes("rm -rf") || command.includes("sudo")) {
        return {
          hookSpecificOutput: {
            hookEventName: "PreToolUse",
            permissionDecision: "deny",
            permissionDecisionReason: "Dangerous command blocked",
          },
        };
      }
    }
  }
  return {};
};
