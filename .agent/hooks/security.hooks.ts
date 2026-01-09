/**
 * Security Hooks for Claude Agent SDK
 *
 * Uses official SDK types and follows documentation patterns.
 * Provides:
 * - PreToolUse: Block dangerous operations, protect security files
 * - PostToolUse: Audit logging for compliance
 * - SessionStart/SessionEnd: Session lifecycle management
 */

import type {
  HookCallback,
  PreToolUseHookInput,
  PostToolUseHookInput,
  SessionStartHookInput,
  SessionEndHookInput,
} from "@anthropic-ai/claude-agent-sdk";

// ============================================================
// CONFIGURATION
// ============================================================

/**
 * Patterns for dangerous Bash commands that should always be blocked
 */
const BLOCKED_BASH_PATTERNS: RegExp[] = [
  /rm\s+-rf\s+[\/~]/, // rm -rf / or ~
  /rm\s+-rf\s+\*/, // rm -rf *
  /sudo\s+/, // sudo commands
  /chmod\s+777/, // chmod 777
  /curl.*\|.*(?:sh|bash)/, // curl | sh/bash (remote code execution)
  /wget.*\|.*(?:sh|bash)/, // wget | sh/bash
  />\s*\/dev\/sd/, // writing to disk devices
  /mkfs\./, // formatting filesystems
  /dd\s+if=.*of=\/dev/, // dd to devices
  /:[(][)]\s*[{]\s*:/, // fork bomb pattern
];

/**
 * Files/directories that require human approval before modification
 */
const PROTECTED_PATHS = [
  "src/core/security/",
  "src/core/auth/",
  ".env",
  ".agent/config/hooks/security",
  "package.json",
  "tsconfig.json",
] as const;

/**
 * Files that should NEVER be modified by AI (hard block)
 */
const FORBIDDEN_PATHS = [".env.production", "src/core/security/constantTimeCompare.ts"] as const;

/**
 * Sensitive environment variables that should never be exposed
 */
const SENSITIVE_ENV_VARS = [
  "ANTHROPIC_API_KEY",
  "API_SECRET",
  "DATABASE_PASSWORD",
  "JWT_SECRET",
  "PRIVATE_KEY",
] as const;

// ============================================================
// PRETOOLUSE HOOKS
// ============================================================

/**
 * Block dangerous Bash commands
 */
export const blockDangerousBash: HookCallback = async (input, toolUseId, { signal }) => {
  if (input.hook_event_name !== "PreToolUse") return {};

  const preInput = input as PreToolUseHookInput;
  if (preInput.tool_name !== "Bash") return {};

  const toolInput = preInput.tool_input as { command: string };
  const command = toolInput.command;

  for (const pattern of BLOCKED_BASH_PATTERNS) {
    if (pattern.test(command)) {
      return {
        // Inject guidance for Claude
        systemMessage: "This command pattern is blocked for security. Use safer alternatives.",
        hookSpecificOutput: {
          hookEventName: input.hook_event_name,
          permissionDecision: "deny",
          permissionDecisionReason: `Blocked dangerous pattern: ${pattern.toString()}`,
        },
      };
    }
  }

  return {};
};

/**
 * Block access to sensitive environment variables in Bash
 */
export const blockEnvAccess: HookCallback = async (input, toolUseId, { signal }) => {
  if (input.hook_event_name !== "PreToolUse") return {};

  const preInput = input as PreToolUseHookInput;
  if (preInput.tool_name !== "Bash") return {};

  const toolInput = preInput.tool_input as { command: string };
  const command = toolInput.command;

  for (const envVar of SENSITIVE_ENV_VARS) {
    if (command.includes(`$${envVar}`) || command.includes(`\${${envVar}}`)) {
      return {
        hookSpecificOutput: {
          hookEventName: input.hook_event_name,
          permissionDecision: "deny",
          permissionDecisionReason: `Access to ${envVar} blocked`,
        },
      };
    }
  }

  return {};
};

/**
 * Protect security-critical files - require approval or block entirely
 */
export const protectSecurityFiles: HookCallback = async (input, toolUseId, { signal }) => {
  if (input.hook_event_name !== "PreToolUse") return {};

  const preInput = input as PreToolUseHookInput;
  if (!["Write", "Edit"].includes(preInput.tool_name)) return {};

  const toolInput = preInput.tool_input as { file_path: string };
  const filePath = toolInput.file_path;

  // Hard block forbidden files
  for (const forbidden of FORBIDDEN_PATHS) {
    if (filePath.includes(forbidden)) {
      return {
        systemMessage: "This file is critical to security and cannot be modified.",
        hookSpecificOutput: {
          hookEventName: input.hook_event_name,
          permissionDecision: "deny",
          permissionDecisionReason: `Protected file: ${filePath}`,
        },
      };
    }
  }

  // Require approval for protected paths
  for (const protectedPath of PROTECTED_PATHS) {
    if (filePath.includes(protectedPath)) {
      return {
        hookSpecificOutput: {
          hookEventName: input.hook_event_name,
          permissionDecision: "ask",
          permissionDecisionReason: `Security file requires approval: ${filePath}`,
        },
      };
    }
  }

  return {};
};

// ============================================================
// POSTTOOLUSE HOOKS (Audit Logging)
// ============================================================

/**
 * Log tool results for audit trail (OWASP A09)
 */
export const auditToolResult: HookCallback = async (input, toolUseId, { signal }) => {
  if (input.hook_event_name !== "PostToolUse") return {};

  const postInput = input as PostToolUseHookInput;

  // Log to console (could be extended to external service)
  console.log(`[AUDIT] Tool: ${postInput.tool_name}, Session: ${input.session_id}`);

  // Inject context for Claude about successful operations
  if (["Write", "Edit"].includes(postInput.tool_name)) {
    return {
      hookSpecificOutput: {
        hookEventName: input.hook_event_name,
        additionalContext: "File operation logged to audit trail.",
      },
    };
  }

  return {};
};

// ============================================================
// SESSION LIFECYCLE HOOKS (TypeScript only)
// ============================================================

/**
 * Initialize audit session on start
 */
export const initAuditSession: HookCallback = async (input, toolUseId, { signal }) => {
  if (input.hook_event_name !== "SessionStart") return {};

  const sessionInput = input as SessionStartHookInput;
  console.log(`[SESSION] Started: ${input.session_id}, Source: ${sessionInput.source}`);

  return {
    hookSpecificOutput: {
      hookEventName: input.hook_event_name,
      additionalContext: "Session initialized with security hooks active.",
    },
  };
};

/**
 * Finalize audit log on session end
 */
export const finalizeAuditSession: HookCallback = async (input, toolUseId, { signal }) => {
  if (input.hook_event_name !== "SessionEnd") return {};

  const sessionInput = input as SessionEndHookInput;
  console.log(`[SESSION] Ended: ${input.session_id}, Reason: ${sessionInput.reason}`);

  return {};
};

// ============================================================
// COMBINED HOOKS CONFIGURATION
// ============================================================

/**
 * Security hooks configuration with proper timeout settings
 */
export const securityHooks = {
  PreToolUse: [
    { matcher: "Bash", hooks: [blockDangerousBash, blockEnvAccess], timeout: 60 },
    { matcher: "Write|Edit", hooks: [protectSecurityFiles], timeout: 60 },
  ],
  PostToolUse: [{ hooks: [auditToolResult] }],
  SessionStart: [{ hooks: [initAuditSession] }],
  SessionEnd: [{ hooks: [finalizeAuditSession] }],
};

export default securityHooks;
