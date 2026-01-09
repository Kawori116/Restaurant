/**
 * Mock Data Validation Hooks for Claude Agent SDK
 *
 * Provides:
 * - PreToolUse: Validates mock JSON files against schemas before Write
 *
 * Blocks writes to src/data/mocks/ if JSON doesn't match expected schema.
 */

import type { HookCallback, PreToolUseHookInput } from "@anthropic-ai/claude-agent-sdk";
import { readFileSync, existsSync } from "fs";
import { join, basename } from "path";

// ============================================================
// CONFIGURATION
// ============================================================

/**
 * Target directory for mock data validation
 */
const MOCK_DATA_PATH = "src/data/mocks/";

/**
 * Schema templates directory (relative to project root)
 */
const SCHEMA_TEMPLATES_PATH = ".agent/templates/mocks/";

/**
 * Filename patterns mapped to schema types
 * Order matters - more specific patterns should come first
 */
const FILENAME_PATTERNS: Array<{
  pattern: RegExp;
  schemaType: string;
  schemaFile: string;
}> = [
  // Charts - specific chart types first
  {
    pattern: /-line-chart\.json$/i,
    schemaType: "LineChartData",
    schemaFile: "charts/_schema.json",
  },
  {
    pattern: /-bar-chart\.json$/i,
    schemaType: "BarChartData",
    schemaFile: "charts/_schema.json",
  },
  {
    pattern: /-pie-chart\.json$/i,
    schemaType: "PieChartData",
    schemaFile: "charts/_schema.json",
  },
  {
    pattern: /-area-chart\.json$/i,
    schemaType: "AreaChartData",
    schemaFile: "charts/_schema.json",
  },
  // Charts - generic (must come after specific)
  {
    pattern: /-chart\.json$/i,
    schemaType: "LineChartData",
    schemaFile: "charts/_schema.json",
  },
  // Tables
  {
    pattern: /-table\.json$/i,
    schemaType: "TableData",
    schemaFile: "tables/_schema.json",
  },
  {
    pattern: /-users\.json$/i,
    schemaType: "TableData",
    schemaFile: "tables/_schema.json",
  },
  {
    pattern: /-products\.json$/i,
    schemaType: "TableData",
    schemaFile: "tables/_schema.json",
  },
  // Dates/Calendar
  {
    pattern: /-events\.json$/i,
    schemaType: "EventsData",
    schemaFile: "dates/_schema.json",
  },
  {
    pattern: /-calendar\.json$/i,
    schemaType: "EventsData",
    schemaFile: "dates/_schema.json",
  },
  // Editors
  {
    pattern: /-post\.json$/i,
    schemaType: "BlogPost",
    schemaFile: "editors/_schema.json",
  },
  {
    pattern: /-blog\.json$/i,
    schemaType: "BlogPost",
    schemaFile: "editors/_schema.json",
  },
  {
    pattern: /-editor\.json$/i,
    schemaType: "BlogPost",
    schemaFile: "editors/_schema.json",
  },
];

// ============================================================
// SCHEMA VALIDATION UTILITIES
// ============================================================

interface ValidationResult {
  valid: boolean;
  errors: string[];
}

interface SchemaDefinition {
  type?: string;
  properties?: Record<string, SchemaDefinition>;
  required?: string[];
  items?: SchemaDefinition;
  enum?: unknown[];
  format?: string;
  $ref?: string;
  description?: string;
}

interface SchemaFile {
  definitions: Record<string, SchemaDefinition>;
}

/**
 * Load and cache schemas
 */
const schemaCache = new Map<string, SchemaFile>();

function loadSchema(schemaPath: string, cwd: string): SchemaFile | null {
  const cacheKey = schemaPath;
  if (schemaCache.has(cacheKey)) {
    return schemaCache.get(cacheKey)!;
  }

  const fullPath = join(cwd, schemaPath);
  if (!existsSync(fullPath)) {
    return null;
  }

  try {
    const content = readFileSync(fullPath, "utf-8");
    const schema = JSON.parse(content) as SchemaFile;
    schemaCache.set(cacheKey, schema);
    return schema;
  } catch {
    return null;
  }
}

/**
 * Validate data against a schema definition
 * Simple native JSON validation without external dependencies
 */
function validateAgainstSchema(
  data: unknown,
  schemaType: string,
  schemaFile: SchemaFile
): ValidationResult {
  const errors: string[] = [];
  const definition = schemaFile.definitions[schemaType];

  if (!definition) {
    return {
      valid: false,
      errors: [`Schema type "${schemaType}" not found in definitions`],
    };
  }

  validateValue(data, definition, schemaFile, "", errors);

  return { valid: errors.length === 0, errors };
}

function validateValue(
  value: unknown,
  schema: SchemaDefinition,
  schemaFile: SchemaFile,
  path: string,
  errors: string[]
): void {
  // Handle $ref - resolve reference to definition
  if (schema.$ref) {
    const refType = schema.$ref.replace("#/definitions/", "");
    const refSchema = schemaFile.definitions[refType];
    if (refSchema) {
      validateValue(value, refSchema, schemaFile, path, errors);
    } else {
      errors.push(`${path || "root"}: unknown reference "${schema.$ref}"`);
    }
    return;
  }

  // Null check
  if (value === null || value === undefined) {
    errors.push(`${path || "root"}: value is null or undefined`);
    return;
  }

  // Type checking
  if (schema.type) {
    const actualType = Array.isArray(value) ? "array" : typeof value;

    if (schema.type === "object" && actualType !== "object") {
      errors.push(`${path || "root"}: expected object, got ${actualType}`);
      return;
    }
    if (schema.type === "array" && !Array.isArray(value)) {
      errors.push(`${path || "root"}: expected array, got ${actualType}`);
      return;
    }
    if (schema.type === "string" && actualType !== "string") {
      errors.push(`${path || "root"}: expected string, got ${actualType}`);
      return;
    }
    if (schema.type === "number" && actualType !== "number") {
      errors.push(`${path || "root"}: expected number, got ${actualType}`);
      return;
    }
    if (schema.type === "boolean" && actualType !== "boolean") {
      errors.push(`${path || "root"}: expected boolean, got ${actualType}`);
      return;
    }
  }

  // Enum validation
  if (schema.enum && !schema.enum.includes(value)) {
    errors.push(
      `${path || "root"}: value must be one of [${schema.enum.join(", ")}], got "${value}"`
    );
  }

  // Object properties and required fields
  if (schema.type === "object" && typeof value === "object" && value !== null) {
    const obj = value as Record<string, unknown>;

    // Check required fields
    if (schema.required) {
      for (const requiredKey of schema.required) {
        if (!(requiredKey in obj)) {
          errors.push(`${path || "root"}: missing required field "${requiredKey}"`);
        }
      }
    }

    // Validate properties
    if (schema.properties) {
      for (const [key, propSchema] of Object.entries(schema.properties)) {
        if (key in obj) {
          const newPath = path ? `${path}.${key}` : key;
          validateValue(obj[key], propSchema, schemaFile, newPath, errors);
        }
      }
    }
  }

  // Array items
  if (schema.type === "array" && Array.isArray(value) && schema.items) {
    value.forEach((item, index) => {
      const newPath = `${path}[${index}]`;
      validateValue(item, schema.items!, schemaFile, newPath, errors);
    });
  }
}

// ============================================================
// PRETOOLUSE HOOK
// ============================================================

/**
 * Detect mock data type from filename
 */
function detectMockType(filename: string): { schemaType: string; schemaFile: string } | null {
  for (const { pattern, schemaType, schemaFile } of FILENAME_PATTERNS) {
    if (pattern.test(filename)) {
      return { schemaType, schemaFile };
    }
  }
  return null;
}

/**
 * Validate mock data before Write operations
 *
 * Blocks writes to src/data/mocks/ if JSON doesn't match schema
 */
export const validateMockData: HookCallback = async (input, _toolUseId, { signal: _signal }) => {
  if (input.hook_event_name !== "PreToolUse") return {};

  const preInput = input as PreToolUseHookInput;
  if (preInput.tool_name !== "Write") return {};

  const toolInput = preInput.tool_input as { file_path: string; content: string };
  const filePath = toolInput.file_path;
  const content = toolInput.content;

  // Only validate mock data files
  if (!filePath.includes(MOCK_DATA_PATH) || !filePath.endsWith(".json")) {
    return {};
  }

  const filename = basename(filePath);
  const mockType = detectMockType(filename);

  // If no matching pattern, allow but warn
  if (!mockType) {
    return {
      systemMessage: `Note: Mock file "${filename}" doesn't match any known pattern.
Supported patterns:
- *-chart.json, *-line-chart.json, *-bar-chart.json, *-pie-chart.json, *-area-chart.json
- *-table.json, *-users.json, *-products.json
- *-events.json, *-calendar.json
- *-post.json, *-blog.json, *-editor.json

Proceeding without schema validation.`,
    };
  }

  // Parse JSON content
  let parsedData: unknown;
  try {
    parsedData = JSON.parse(content);
  } catch (parseError) {
    const errorMessage = parseError instanceof Error ? parseError.message : "Unknown parse error";
    return {
      systemMessage: "Mock data validation failed: Invalid JSON",
      hookSpecificOutput: {
        hookEventName: input.hook_event_name,
        permissionDecision: "deny",
        permissionDecisionReason: `Invalid JSON in mock file: ${errorMessage}`,
      },
    };
  }

  // Load schema
  const schemaFullPath = join(SCHEMA_TEMPLATES_PATH, mockType.schemaFile);
  const schema = loadSchema(schemaFullPath, input.cwd);

  if (!schema) {
    return {
      systemMessage: `Warning: Schema file not found at ${schemaFullPath}. Proceeding without validation.`,
    };
  }

  // Validate against schema
  const result = validateAgainstSchema(parsedData, mockType.schemaType, schema);

  if (!result.valid) {
    const errorList = result.errors.slice(0, 5).join("\n  - ");
    const moreErrors =
      result.errors.length > 5 ? `\n  ... and ${result.errors.length - 5} more errors` : "";

    return {
      systemMessage: `Mock data validation failed for ${filename}.

Schema: ${mockType.schemaType} (from ${mockType.schemaFile})

Errors:
  - ${errorList}${moreErrors}

Expected structure (see .agent/templates/mocks/${mockType.schemaFile.replace("_schema.json", "")} for examples)`,
      hookSpecificOutput: {
        hookEventName: input.hook_event_name,
        permissionDecision: "deny",
        permissionDecisionReason: `Mock data doesn't match ${mockType.schemaType} schema: ${result.errors[0]}`,
      },
    };
  }

  // Validation passed - allow with confirmation
  return {
    hookSpecificOutput: {
      hookEventName: input.hook_event_name,
      additionalContext: `Mock data validated against ${mockType.schemaType} schema.`,
    },
  };
};

// ============================================================
// EXPORTED HOOK CONFIGURATION
// ============================================================

/**
 * Mock validation hooks configuration
 *
 * Usage: Import and merge with other hooks in .agent/index.ts
 */
export const mockValidationHooks = {
  PreToolUse: [{ matcher: "Write", hooks: [validateMockData], timeout: 60 }],
};

export default mockValidationHooks;
