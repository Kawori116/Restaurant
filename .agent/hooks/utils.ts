/**
 * Hook Utilities for Claude Agent SDK
 *
 * Shared utilities to reduce boilerplate across hooks.
 * Extracted from common patterns in security, design, and validation hooks.
 */

import type {
  HookInput,
  PreToolUseHookInput,
  PostToolUseHookInput,
} from "@anthropic-ai/claude-agent-sdk";

// ============================================================
// TYPE DEFINITIONS
// ============================================================

/**
 * Extracted tool input for file operations
 */
export interface ExtractedToolInput {
  /** The file path being operated on */
  filePath: string;
  /** The content being written (Write) or the new string (Edit) */
  content: string;
  /** The original tool input object */
  toolInput: Record<string, unknown>;
}

/**
 * Options for extracting tool input
 */
export interface ExtractToolInputOptions {
  /** Hook event type to match */
  eventName: "PreToolUse" | "PostToolUse";
  /** Tool names to match (e.g., ["Write", "Edit"]) */
  allowedTools: string[];
  /** Optional file pattern to filter by */
  filePattern?: RegExp;
}

// ============================================================
// UTILITY FUNCTIONS
// ============================================================

/**
 * Extract and validate tool input from hook input
 *
 * Reduces boilerplate by handling common checks:
 * - Hook event name validation
 * - Tool name filtering
 * - File path pattern matching
 * - Content extraction (handles both Write and Edit tools)
 *
 * @param input - The raw hook input
 * @param options - Extraction options
 * @returns Extracted input or null if checks fail
 *
 * @example
 * ```typescript
 * const extracted = extractToolInput(input, {
 *   eventName: "PreToolUse",
 *   allowedTools: ["Write", "Edit"],
 *   filePattern: /\.tsx$/
 * });
 * if (!extracted) return {};
 *
 * const { filePath, content } = extracted;
 * // ... validation logic
 * ```
 */
export function extractToolInput(
  input: HookInput,
  options: ExtractToolInputOptions
): ExtractedToolInput | null {
  const { eventName, allowedTools, filePattern } = options;

  // Check hook event type
  if (input.hook_event_name !== eventName) {
    return null;
  }

  // Cast to appropriate type based on event
  const hookInput = input as PreToolUseHookInput | PostToolUseHookInput;

  // Check tool name
  if (!allowedTools.includes(hookInput.tool_name)) {
    return null;
  }

  // Extract tool input
  const toolInput = hookInput.tool_input as {
    file_path?: string;
    content?: string;
    new_string?: string;
  };

  const filePath = toolInput.file_path || "";

  // Check file pattern if provided
  if (filePattern && !filePattern.test(filePath)) {
    return null;
  }

  // Get content - Write uses 'content', Edit uses 'new_string'
  const content = toolInput.content || toolInput.new_string || "";

  return {
    filePath,
    content,
    toolInput: toolInput as Record<string, unknown>,
  };
}

/**
 * Check if content matches any pattern from a list
 *
 * @param content - The content to check
 * @param patterns - Array of regex patterns to match against
 * @returns The first match found, or null if no match
 *
 * @example
 * ```typescript
 * const match = findFirstMatch(content, [/pattern1/, /pattern2/]);
 * if (match) {
 *   console.log(`Found: ${match[0]}`);
 * }
 * ```
 */
export function findFirstMatch(content: string, patterns: RegExp[]): RegExpMatchArray | null {
  for (const pattern of patterns) {
    const match = content.match(pattern);
    if (match) {
      return match;
    }
  }
  return null;
}

/**
 * Find all matches from multiple patterns
 *
 * @param content - The content to check
 * @param patterns - Array of regex patterns to match against
 * @returns Array of all matched strings (deduplicated)
 *
 * @example
 * ```typescript
 * const matches = findAllMatches(content, [/text-\[\d+px\]/g, /gap-\[\d+px\]/g]);
 * console.log(`Found ${matches.length} hardcoded values`);
 * ```
 */
export function findAllMatches(content: string, patterns: RegExp[]): string[] {
  const allMatches: string[] = [];

  for (const pattern of patterns) {
    // Ensure global flag for findAll
    const globalPattern = new RegExp(pattern.source, "g");
    const found = content.match(globalPattern);
    if (found) {
      allMatches.push(...found);
    }
  }

  // Deduplicate
  return Array.from(new Set(allMatches));
}
