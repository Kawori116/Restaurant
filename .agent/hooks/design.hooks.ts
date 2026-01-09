/**
 * Design Pipeline Hooks for Claude Agent SDK
 *
 * Provides:
 * - PostToolUse: Validates generated code uses design tokens
 * - PreToolUse: Validates design files are in allowed locations
 */

import type { HookCallback, PostToolUseHookInput } from "@anthropic-ai/claude-agent-sdk";
import { extractToolInput } from "./utils";

// ============================================================
// CONFIGURATION
// ============================================================

/**
 * Allowed locations for design files
 *
 * - source/: All design source files (wireframes, mockups, Figma exports)
 * - screenshots/: AI-ready exports with strict naming for /implement-section
 */
const ALLOWED_DESIGN_PATHS = ["docs/designs/screenshots/", "docs/designs/source/"] as const;

/**
 * Features folder pattern for component files
 */
const FEATURE_COMPONENT_PATTERN = /src\/features\/[^/]+\/components\/.*\.tsx$/;

/**
 * Image file pattern for design assets
 */
const IMAGE_FILE_PATTERN = /\.(png|jpg|jpeg|webp|gif)$/i;

// ============================================================
// PRETOOLUSE HOOKS
// ============================================================

/**
 * Validate design files are in allowed locations
 *
 * This is informational - warns but doesn't block reads from other locations
 */
export const validateDesignPaths: HookCallback = async (input, _toolUseId, { signal: _signal }) => {
  // Use extractToolInput for basic validation
  const extracted = extractToolInput(input, {
    eventName: "PreToolUse",
    allowedTools: ["Read"],
  });

  if (!extracted) return {};

  const { filePath } = extracted;

  // Check if this is an image file
  if (IMAGE_FILE_PATTERN.test(filePath)) {
    const isAllowedPath = ALLOWED_DESIGN_PATHS.some((p) => filePath.includes(p));

    if (!isAllowedPath) {
      return {
        systemMessage: `Note: Design screenshots should be in docs/designs/screenshots/ for proper organization.
Current path: ${filePath}

Recommended structure:
docs/designs/screenshots/[page-name]/
├── _manifest.json
├── section-name.png
└── section-name-mobile.png`,
      };
    }
  }

  return {};
};

// ============================================================
// POSTTOOLUSE HOOKS
// ============================================================

/**
 * Remind about design tokens when writing component files
 *
 * Provides a system message reminder to use tokens when writing to feature components
 */
export const remindDesignTokens: HookCallback = async (input, _toolUseId, { signal: _signal }) => {
  const extracted = extractToolInput(input, {
    eventName: "PostToolUse",
    allowedTools: ["Write", "Edit"],
    filePattern: FEATURE_COMPONENT_PATTERN,
  });

  if (!extracted) return {};

  // Provide reminder about design tokens
  return {
    hookSpecificOutput: {
      hookEventName: "PostToolUse" as const,
      additionalContext: `Component file created/updated. Ensure design tokens are used:
- Typography: text-display-lg, text-h1, text-body (not text-[16px])
- Spacing: gap-4, p-6, py-section-md (not gap-[24px])
- Colors: bg-background, text-foreground (not bg-[#fff])
Reference: src/styles/tokens/`,
    },
  };
};

/**
 * Log design-related file operations for tracking
 */
export const logDesignOperations: HookCallback = async (input, _toolUseId, { signal: _signal }) => {
  if (input.hook_event_name !== "PostToolUse") return {};

  const postInput = input as PostToolUseHookInput;
  const toolInput = postInput.tool_input as { file_path?: string };
  const filePath = toolInput.file_path || "";

  // Log reads of design files
  if (postInput.tool_name === "Read") {
    if (filePath.includes("docs/designs/screenshots/")) {
      console.log(`[DESIGN] Read screenshot: ${filePath}`);
    }
  }

  // Log component creation in features
  if (["Write", "Edit"].includes(postInput.tool_name)) {
    if (FEATURE_COMPONENT_PATTERN.test(filePath)) {
      console.log(`[DESIGN] Generated component: ${filePath}`);
    }
  }

  return {};
};

// ============================================================
// COMBINED HOOKS CONFIGURATION
// ============================================================

/**
 * Design hooks configuration
 *
 * Usage: Import and merge with security hooks in .agent/index.ts
 */
export const designHooks = {
  PreToolUse: [{ matcher: "Read", hooks: [validateDesignPaths], timeout: 60 }],
  PostToolUse: [{ hooks: [remindDesignTokens, logDesignOperations] }],
};

export default designHooks;
