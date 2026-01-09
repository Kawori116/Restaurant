/**
 * Style Token Validation Hooks for Claude Agent SDK
 *
 * Enforces design token usage and prevents CSS var() errors in JavaScript contexts.
 *
 * Provides:
 * - PreToolUse: Block var() in JS string contexts (causes runtime errors)
 * - PreToolUse: Warn about hardcoded CSS values (informational)
 *
 * Complements design.hooks.ts remindDesignTokens (PostToolUse)
 */

import type { HookCallback } from "@anthropic-ai/claude-agent-sdk";
import { extractToolInput, findFirstMatch, findAllMatches } from "./utils";

// ============================================================
// CONFIGURATION
// ============================================================

/**
 * Component file pattern - matches actual component files only
 * Excludes test files, config files, and non-component code
 *
 * Matches:
 * - src/features/users/components/UserCard.tsx
 * - src/components/Button.tsx
 *
 * Does NOT match:
 * - src/features/users/components/UserCard.test.tsx
 * - src/App.tsx
 * - vite.config.ts
 */
const COMPONENT_FILE_PATTERN = /src\/(features\/[^/]+\/components|components)\/[^/]+\.tsx$/;

/**
 * Patterns that indicate var() usage in JavaScript string contexts
 * These will FAIL at runtime - CSS variables don't work in JS strings
 *
 * Matches:
 * - style={{ width: 'var(--sidebar-width)' }}
 * - style={{ width: "var(--sidebar-width)" }}
 * - className="w-[var(--sidebar-width)]"
 * - className={`w-[var(--sidebar-width)]`}
 */
const JS_VAR_PATTERNS: RegExp[] = [
  // Inline style objects: style={{ prop: 'var(--x)' }} or style={{ prop: "var(--x)" }}
  /style=\{\{[^}]*['"]var\(--[^)]+\)['"]/,
  // Inline style with template literal: style={{ prop: `var(--x)` }}
  /style=\{\{[^}]*`var\(--[^)]+\)`/,
  // Tailwind arbitrary values in string className: className="w-[var(--x)]"
  /className=["'][^"']*\[var\(--[^\]]+\)/,
  // Tailwind arbitrary values in template literal className: className={`w-[var(--x)]`}
  /className=\{`[^`]*\[var\(--[^\]]+\)/,
];

/**
 * Patterns for hardcoded CSS values that should use design tokens
 * These patterns require className context to avoid false positives in comments/strings
 *
 * Matches (in className context):
 * - text-[16px], text-[1.5rem]
 * - gap-[24px], p-[16px], m-[8px]
 * - bg-[#fff], bg-[#ffffff], text-[#000]
 * - w-[200px], h-[100px]
 */
const HARDCODED_VALUE_PATTERNS: RegExp[] = [
  // Arbitrary font sizes in className: text-[16px], text-[1.5rem]
  /className=["'][^"']*\btext-\[\d+(\.\d+)?(px|rem|em)\]/,
  /className=\{`[^`]*\btext-\[\d+(\.\d+)?(px|rem|em)\]/,

  // Arbitrary spacing in className: gap-[24px], p-[16px], m-[8px], etc.
  /className=["'][^"']*\b(gap|p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr)-\[\d+(\.\d+)?(px|rem|em)\]/,
  /className=\{`[^`]*\b(gap|p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr)-\[\d+(\.\d+)?(px|rem|em)\]/,

  // Arbitrary colors in className: bg-[#fff], text-[#000], border-[#ccc]
  /className=["'][^"']*\b(bg|text|border|fill|stroke)-\[#[0-9a-fA-F]{3,8}\]/,
  /className=\{`[^`]*\b(bg|text|border|fill|stroke)-\[#[0-9a-fA-F]{3,8}\]/,

  // Arbitrary dimensions in className: w-[200px], h-[100px]
  /className=["'][^"']*\b(w|h|min-w|min-h|max-w|max-h)-\[\d+(\.\d+)?(px|rem|em|%|vh|vw)\]/,
  /className=\{`[^`]*\b(w|h|min-w|min-h|max-w|max-h)-\[\d+(\.\d+)?(px|rem|em|%|vh|vw)\]/,
];

/**
 * Simpler patterns for extracting the actual hardcoded value from matched content
 * Used for displaying found values in warning messages
 */
const HARDCODED_EXTRACT_PATTERNS: RegExp[] = [
  /\btext-\[\d+(\.\d+)?(px|rem|em)\]/g,
  /\b(gap|p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr)-\[\d+(\.\d+)?(px|rem|em)\]/g,
  /\b(bg|text|border|fill|stroke)-\[#[0-9a-fA-F]{3,8}\]/g,
  /\b(w|h|min-w|min-h|max-w|max-h)-\[\d+(\.\d+)?(px|rem|em|%|vh|vw)\]/g,
];

// ============================================================
// PRETOOLUSE HOOKS
// ============================================================

/**
 * Block code that uses var() in JavaScript string contexts
 *
 * CSS variables don't work in JS strings - they need to be in actual CSS.
 * This prevents the sidebar layout break and similar issues.
 *
 * ❌ BLOCKED:
 *   style={{ width: 'var(--sidebar-width)' }}
 *   className="w-[var(--sidebar-width)]"
 *   className={`w-[var(--sidebar-width)]`}
 *
 * ✅ CORRECT:
 *   className="w-sidebar" (Tailwind token)
 *   CSS file: width: var(--sidebar-width);
 */
export const validateNoJsVarUsage: HookCallback = async (
  input,
  _toolUseId,
  { signal: _signal }
) => {
  const extracted = extractToolInput(input, {
    eventName: "PreToolUse",
    allowedTools: ["Write", "Edit"],
    filePattern: COMPONENT_FILE_PATTERN,
  });

  if (!extracted) return {};

  const { content } = extracted;
  const match = findFirstMatch(content, JS_VAR_PATTERNS);

  if (match) {
    return {
      systemMessage: `CSS var() cannot be used in JavaScript string contexts - it will fail at runtime.

Found: ${match[0]}

CSS variables only work in actual CSS, not in JS strings.

✅ CORRECT approaches:
  1. Tailwind token: className="w-sidebar" (defined in tailwind.config.js)
  2. CSS file: .sidebar { width: var(--sidebar-width); }
  3. CSS-in-JS with proper interpolation (not string literals)

❌ INCORRECT (will break):
  style={{ width: 'var(--sidebar-width)' }}
  className="w-[var(--sidebar-width)]"
  className={\`w-[var(--sidebar-width)]\`}

See: .claude/standards/frontend/CSS.md`,
      hookSpecificOutput: {
        hookEventName: "PreToolUse" as const,
        permissionDecision: "deny",
        permissionDecisionReason: `Blocked: var() in JS string context will fail at runtime. Found: ${match[0]}`,
      },
    };
  }

  return {};
};

/**
 * Warn about hardcoded CSS values that should use design tokens
 *
 * This is informational only - does not block the operation.
 * Reminds developers to use semantic tokens for consistency.
 *
 * Only warns about values found in className attributes to avoid
 * false positives in comments, strings, or documentation.
 *
 * ⚠️ WARNED:
 *   className="text-[16px]" → use text-base or text-body
 *   className="gap-[24px]" → use gap-6
 *   className="bg-[#fff]" → use bg-background
 */
export const warnHardcodedValues: HookCallback = async (input, _toolUseId, { signal: _signal }) => {
  const extracted = extractToolInput(input, {
    eventName: "PreToolUse",
    allowedTools: ["Write", "Edit"],
    filePattern: COMPONENT_FILE_PATTERN,
  });

  if (!extracted) return {};

  const { content } = extracted;

  // First check if any className contains hardcoded values
  const hasHardcodedInClassName = findFirstMatch(content, HARDCODED_VALUE_PATTERNS);
  if (!hasHardcodedInClassName) return {};

  // Extract the actual values for the warning message
  const matches = findAllMatches(content, HARDCODED_EXTRACT_PATTERNS);

  if (matches.length > 0) {
    // Limit to first 5 matches to avoid overwhelming message
    const displayMatches = matches.slice(0, 5);
    const moreCount = matches.length - 5;

    return {
      systemMessage: `⚠️ Hardcoded CSS values detected in className. Consider using design tokens for consistency:

Found: ${displayMatches.join(", ")}${moreCount > 0 ? ` (+${moreCount} more)` : ""}

Suggested replacements:
  text-[16px] → text-base, text-body, text-sm
  gap-[24px] → gap-6, gap-4, gap-section
  bg-[#fff] → bg-background, bg-card, bg-muted
  w-[200px] → w-48, w-52, w-sidebar

Reference: src/styles/tokens/ and tailwind.config.js

Note: This is a reminder only - operation will proceed.`,
    };
  }

  return {};
};

// ============================================================
// COMBINED HOOKS CONFIGURATION
// ============================================================

/**
 * Style token validation hooks configuration
 *
 * Usage: Import and merge with other hooks in .agent/index.ts
 */
export const styleTokenHooks = {
  PreToolUse: [
    {
      matcher: "Write|Edit",
      hooks: [validateNoJsVarUsage, warnHardcodedValues],
      timeout: 60,
    },
  ],
};

export default styleTokenHooks;
