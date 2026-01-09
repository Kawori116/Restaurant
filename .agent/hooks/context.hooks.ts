/**
 * Context Injection Hooks for Claude Agent SDK
 *
 * Provides:
 * - UserPromptSubmit: Inject project context before processing prompts
 *
 * These hooks enhance Claude's understanding of the project structure
 * by automatically providing relevant context.
 */

import type { HookCallback, UserPromptSubmitHookInput } from "@anthropic-ai/claude-agent-sdk";

// ============================================================
// PROJECT CONTEXT CONFIGURATION
// ============================================================

/**
 * Core project files that provide important context
 * These will be suggested for reading when relevant
 */
const PROJECT_CONTEXT_FILES = [
  "CLAUDE.md", // Main AI instructions
  "docs/designs/TOKEN-REFERENCE.md", // Design token reference
  "src/styles/tokens/_index.css", // Token imports
] as const;

/**
 * Keywords that trigger design-related context injection
 */
const DESIGN_KEYWORDS = [
  "design",
  "style",
  "component",
  "ui",
  "layout",
  "color",
  "spacing",
  "typography",
  "theme",
  "screenshot",
  "mockup",
  "wireframe",
];

/**
 * Keywords that trigger security-related context injection
 */
const SECURITY_KEYWORDS = [
  "auth",
  "login",
  "password",
  "token",
  "jwt",
  "session",
  "permission",
  "security",
  "validate",
  "sanitize",
];

// ============================================================
// USERPROMPTSUBMIT HOOKS
// ============================================================

/**
 * Inject project context based on prompt content
 *
 * Returns a systemMessage that helps Claude understand:
 * - Project structure and conventions
 * - Relevant documentation to consult
 * - Domain-specific guidance
 */
export const injectProjectContext: HookCallback = async (input, _toolUseId, { signal }) => {
  if (input.hook_event_name !== "UserPromptSubmit") return {};

  const promptInput = input as UserPromptSubmitHookInput;
  const prompt = promptInput.prompt.toLowerCase();

  const contextParts: string[] = [];

  // Check for design-related prompts
  const isDesignRelated = DESIGN_KEYWORDS.some((keyword) => prompt.includes(keyword));
  if (isDesignRelated) {
    contextParts.push(
      "Design Context: This project uses a design token system. " +
        "Consult docs/designs/TOKEN-REFERENCE.md for typography, spacing, and color tokens. " +
        "Use Tailwind classes like text-h1, py-section-md, bg-background."
    );
  }

  // Check for security-related prompts
  const isSecurityRelated = SECURITY_KEYWORDS.some((keyword) => prompt.includes(keyword));
  if (isSecurityRelated) {
    contextParts.push(
      "Security Context: This project follows OWASP Top 10 guidelines. " +
        "Use URL whitelists from src/core/security/urlWhitelist.ts for API paths. " +
        "Use constantTimeCompare for password comparisons. " +
        "Never expose raw errors to users - use formatApiError."
    );
  }

  // Check for feature creation prompts
  const isFeatureCreation =
    prompt.includes("create") ||
    prompt.includes("add") ||
    prompt.includes("implement") ||
    prompt.includes("build");

  if (isFeatureCreation && (prompt.includes("feature") || prompt.includes("page"))) {
    contextParts.push(
      "Feature Architecture: Use feature-based structure in src/features/[name]/. " +
        "Include: components/, hooks/, services/ (with URL whitelist), types/, and index.ts barrel."
    );
  }

  // Return empty if no context to add
  if (contextParts.length === 0) {
    return {};
  }

  return {
    hookSpecificOutput: {
      systemMessage: contextParts.join("\n\n"),
    },
  };
};

/**
 * Log prompts for debugging (development only)
 */
export const logPrompts: HookCallback = async (input, _toolUseId, { signal }) => {
  if (input.hook_event_name !== "UserPromptSubmit") return {};

  const promptInput = input as UserPromptSubmitHookInput;

  // Only log in development
  if (process.env.NODE_ENV === "development" || process.env.DEBUG_AGENT) {
    console.log(`\n[Context Hook] Processing prompt: "${promptInput.prompt.substring(0, 100)}..."`);
  }

  return {};
};

// ============================================================
// EXPORTED HOOK CONFIGURATION
// ============================================================

/**
 * Context hooks configuration for merging with other hooks
 *
 * Usage in .agent/index.ts:
 * ```typescript
 * import { contextHooks } from './config/hooks/context.hooks';
 * const combinedHooks = mergeHooks(securityHooks, designHooks, contextHooks);
 * ```
 */
export const contextHooks = {
  UserPromptSubmit: [
    {
      hooks: [injectProjectContext, logPrompts],
    },
  ],
};
